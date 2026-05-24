import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  X,
  Calendar,
  Clock,
  Loader2,
  Check,
  PartyPopper,
  Play,
  Star,
} from "lucide-react";
import axios from "axios";
import { host, webhost } from "utils/constant";
import useScreenWidth from "components/hooks/useScreenWidth";
import { cashfree } from "components/cashfree/utils";
import { useDispatch, useSelector } from "react-redux";
import { authSelector } from "redux/slices/authSlice";
import toast from "react-hot-toast";
import QuickLogin from "components/QuickLogin";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";
import Image from "next/image";

const SessionVideo = ({ src, isPlaying, onEnded }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.muted = false;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            videoRef.current.muted = true;
            videoRef.current.play();
          });
        }
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted={!isPlaying}
      playsInline
      controls={isPlaying}
      onEnded={onEnded}
      className={`w-full h-full object-cover transition-opacity duration-500 ${
        isPlaying ? "opacity-100" : "opacity-60"
      }`}
    />
  );
};

const LiveSessions = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEdu, setSelectedEdu] = useState(null);
  const [slotsData, setSlotsData] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [activeDateIndex, setActiveDateIndex] = useState(0);
  const [selectedSlotIds, setSelectedSlotIds] = useState([]);
  const [isBooking, setIsBooking] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [loginPopUp, setLoginPopUp] = useState(false);
  const [bookedSessionDetails, setBookedSessionDetails] = useState(null);

  const { isAuthenticated } = useSelector(authSelector);
  const [playingVideoId, setPlayingVideoId] = useState(null);
  const [lockedVideoIds, setLockedVideoIds] = useState([]);

  const teaserVideos = [
    // "https://cdn.ostello.co.in/50a86d5d-f29a-4131-b111-aa822a63b140.mp4",
    "https://cdn.ostello.co.in/b697a349-2e44-41ba-9637-2cd1cfe1e60c.mp4",
    "https://cdn.ostello.co.in/6677ce11-3a7f-4d05-94db-bcbc0baaf720.mp4",
    "https://cdn.ostello.co.in/812eea69-8c94-4790-9b9c-bd3c2f80a8c9.mp4",
    "https://cdn.ostello.co.in/4a78eec8-d588-46a9-a361-2d73e29bb344.mp4",
  ];

  const thumbnails = [
    "https://cdn.ostello.co.in/970d1ff2-4e23-4305-81ef-af936b2269b7.png",
    "https://cdn.ostello.co.in/dff5a0db-26d0-46bb-bd00-d2813a518134.png",
    "https://cdn.ostello.co.in/ad24b5be-0007-4496-8cc5-1601aa043162.png",
    "https://cdn.ostello.co.in/0a923de1-fb90-4584-8933-e979ba5b2f1f.png",
  ];

  // --- GENERATE DYNAMIC CONTENT ---
  useEffect(() => {
    const generateRandomSessions = () => {
      setLoading(true);
      const randomData = Array.from({ length: 4 }).map((_, i) => ({
        id: `random-edu-${i}-${Math.random().toString(36).substr(2, 9)}`,
        name: "", // Removed name as per request
        rating: (4.5 + Math.random() * 0.5).toFixed(1),
        watching: Math.floor(Math.random() * 80) + 20,
        thumbnail: thumbnails[i % thumbnails.length],
        price: "99",
      }));
      setSessions(randomData);
      setLoading(false);
    };

    generateRandomSessions();
  }, []);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      // If it's already on the window, don't inject it again
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const checkBalanceAndRecharge = async (token) => {
    try {
      const authHeader = { headers: { Authorization: `Bearer ${token}` } };

      // 1. Fetch current wallet balance configuration
      const { data: walletData } = await axios.get(
        `${host}/wallet`,
        authHeader,
      );
      const balance = parseFloat(walletData?.message?.balance) || 0;

      if (balance < 99) {
        // 2. Fetch User Location Logs to route domestic vs international transaction tunnels
        let countryCode = "IN";
        try {
          const { data: countryLog } = await axios.get(
            "https://api2.ostello.co.in/logs/country_code",
          );
          countryCode =
            countryLog?.country_code ||
            countryLog?.message ||
            countryLog ||
            "IN";
        } catch (err) {
          console.error("Country detection failed, defaulting to IN:", err);
        }

        // 3. Extract Google Analytics Client ID safely upfront
        const clientId = await new Promise((resolve) => {
          gtag("get", "G-XWFRJTQR3Z", "client_id", (id) => resolve(id));
        });

        const referrer =
          typeof document !== "undefined" ? document.referrer : "";
        const referrerDomain = referrer ? new URL(referrer).hostname : "Direct";

        // ================= Flow A: DOMESTIC USERS (INDIA) =================
        if (countryCode === "IN") {
          const { data: orderData } = await axios.post(
            `${host}/payments/order/studentWalletRecharge/cashfree`,
            { amount: 99, client_id: clientId, referrer_link: referrerDomain },
            authHeader,
          );
          const sessionId = orderData?.payment_details?.payment_session_id;
          const orderId = orderData?.payment_details?.order_id;

          if (sessionId) {
            await cashfree.checkout({
              paymentSessionId: sessionId,
              redirectTarget: "_self",
              returnUrl: `${webhost}/payment/english/${orderId}`,
            });
            return true;
          } else {
            toast.error("Failed to create payment session");
            return false;
          }
        }

        // ================= Flow B: INTERNATIONAL USERS (OUTSIDE INDIA) =================
        else {
          // Map the corresponding value matrix configurations safely
          const isScriptLoaded = await loadRazorpayScript();
          if (!isScriptLoaded) {
            toast.error("Razorpay SDK failed to load. Are you online?");
            return false;
          }
          const currencyMap = {
            IN: { code: "INR", amount: 99 },
            US: { code: "USD", amount: 2.5 },
            BD: { code: "BDT", amount: 150 },
            AE: { code: "AED", amount: 10 },
            ID: { code: "IDR", amount: 21000 },
          };

          const currentCurrency = currencyMap[countryCode] || {
            code: "USD",
            amount: 1.1,
          };

          // Post order request configuration to Razorpay recharge endpoint parameters
          const { data: orderData } = await axios.post(
            `${host}/payments/order/studentWalletRecharge/razorpay`,
            {
              plan_id: "plan_99",
              currency: currentCurrency.code,
            },
            authHeader,
          );

          // Target Razorpay order metadata payload
          const razorpayOrderId =
            orderData?.payment_details?.id || orderData?.id;

          if (razorpayOrderId) {
            const options = {
              key: "rzp_test_pXD2XWaudkafBt",
              amount: currentCurrency.amount * 100, // Convert to lowest currency unit subclass (subunit cents)
              currency: currentCurrency.code,
              name: "Ostello Wallet Recharge",
              description: "International Student Wallet Recharge",
              order_id: razorpayOrderId,
              handler: async function (response) {
                try {
                  // Verify cross-signature token verification match properties safely
                  const { data: verifyData } = await axios.post(
                    `${host}/payments/order/razorpay/verify`,
                    {
                      razorpay_payment_id: response.razorpay_payment_id,
                      razorpay_order_id: response.razorpay_order_id,
                      razorpay_signature: response.razorpay_signature,
                    },
                    authHeader,
                  );

                  if (verifyData) {
                    toast.success("Recharge successful!");
                    window.location.href = `${webhost}/payment/english/${response.razorpay_order_id}`;
                  }
                } catch (verifyError) {
                  console.error("Verification failed:", verifyError);
                  toast.error("Payment verification failed");
                }
              },
              modal: {
                ondismiss: function () {
                  toast.error("Payment modal closed by user");
                },
              },
              theme: {
                color: "#000000",
              },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
            return true;
          } else {
            toast.error("Failed to initialize international payment order");
            return false;
          }
        }
      }
      return false;
    } catch (error) {
      console.error("Payment Redirection Error:", error);
      toast.error("Wallet check failed");
      return false;
    }
  };

  const fetchSlots = (edu) => {
    setLoadingSlots(true);
    setSelectedSlotIds([]);
    setActiveDateIndex(0);

    // Simulate slot generation
    setTimeout(() => {
      const mockSlots = Array.from({ length: 3 }).map((_, i) => {
        const date = new Date();
        date.setDate(date.getDate() + i);
        return {
          date: date.toISOString(),
          slots: [
            { id: `s1-${i}`, name: "10:00 AM - 11:00 AM", status: "available" },
            { id: `s2-${i}`, name: "02:00 PM - 03:00 PM", status: "available" },
            { id: `s3-${i}`, name: "05:00 PM - 06:00 PM", status: "available" },
            { id: `s4-${i}`, name: "08:00 PM - 09:00 PM", status: "available" },
          ],
        };
      });
      setSlotsData(mockSlots);
      setLoadingSlots(false);
    }, 800);
  };

  const handleBookClick = async (edu) => {
    if (isAuthenticated) {
      const isBalanceOk = await checkBalanceAndRecharge();
      if (!isBalanceOk) return;
      setSelectedEdu(edu);
      setIsModalOpen(true);
      fetchSlots(edu);
    } else {
      setSelectedEdu(edu);
      setLoginPopUp(true);
    }
  };

  const handleLoginSuccess = async () => {
    setLoginPopUp(false);
    const isBalanceOk = await checkBalanceAndRecharge();
    setTimeout(() => {
      if (selectedEdu && isBalanceOk) {
        setIsModalOpen(true);
        fetchSlots(selectedEdu);
      }
    }, 200);
  };

  const toggleSlotSelection = (slotId) => {
    setSelectedSlotIds((prev) => (prev.includes(slotId) ? [] : [slotId]));
  };

  const handleConfirmBooking = async () => {
    if (selectedSlotIds.length === 0) return;
    setIsBooking(true);
    setTimeout(() => {
      setBookedSessionDetails({
        start_time: new Date(),
        name: "10:00 AM - 11:00 AM",
        institute: { name: "Expert Educator" },
      });
      setShowSuccessPopup(true);
      setIsBooking(false);
      setTimeout(() => {
        setShowSuccessPopup(false);
        setIsModalOpen(false);
      }, 6000);
    }, 30000); // simulate delay
  };

  const startTeaser = (id) => {
    setPlayingVideoId(id);
    setLockedVideoIds((prev) => prev.filter((item) => item !== id));
    setTimeout(() => {
      lockCard(id);
    }, 30000);
  };

  const lockCard = (id) => {
    setLockedVideoIds((prev) => [...new Set([...prev, id])]);
    setPlayingVideoId(null);
  };

  const getGridClass = () => {
    const count = sessions.length;
    if (count === 1) return "grid-cols-1 max-w-sm mx-auto";
    if (count === 2) return "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto";
    if (count === 3)
      return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto";
    return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
  };

  if (loading || sessions.length === 0) return null;

  return (
    <section id="live" className="py-16 px-5 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-[#EEF2FF] px-3 py-1.5 rounded-full flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse"></div>
              <span className="text-[#7C3AED] font-black uppercase text-[10px] tracking-widest">
                Real Sessions, Real Students
              </span>
            </div>
          </div>
          <h2 className="text-[40px] md:text-[50px] font-black leading-[1.1] text-slate-900 tracking-tighter mb-4">
            This is what learning <br />
            <span className="text-primary italic">looks like.</span>
          </h2>
          <p className="text-slate-500  max-w-xl text-lg leading-snug">
            Watch a real session before you commit. No scripts, no actors — just
            our educators teaching live.
          </p>
        </div>

        <div className={`grid gap-8 ${getGridClass()}`}>
          {sessions.map((s, idx) => {
            const isCurrentlyPlaying = playingVideoId === s.id;
            const isCardLocked = lockedVideoIds.includes(s.id);
            const currentVideoUrl = teaserVideos[idx % teaserVideos.length];

            return (
              <motion.div
                key={s.id || idx}
                className="bg-white rounded-[20px] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-100 flex flex-col group/card"
              >
                <div
                  className="relative h-[240px] overflow-hidden bg-black cursor-pointer"
                  onClick={() =>
                    !isCardLocked && !isCurrentlyPlaying && startTeaser(s.id)
                  }
                >
                  {!isCardLocked ? (
                    <SessionVideo
                      src={currentVideoUrl}
                      isPlaying={isCurrentlyPlaying}
                      onEnded={() => lockCard(s.id)}
                    />
                  ) : (
                    <Image
                      src={s.thumbnail}
                      alt="Thumbnail"
                      layout="fill"
                      objectFit="cover"
                      className="opacity-40"
                    />
                  )}

                  {!isCurrentlyPlaying && !isCardLocked && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <motion.div
                        animate={{
                          scale: 1,
                          backgroundColor: "rgba(255,255,255,0.15)",
                        }}
                        className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-md border border-white/10 transition-colors duration-300"
                      >
                        <Play
                          className="text-white ml-1"
                          fill="white"
                          size={24}
                        />
                      </motion.div>
                    </div>
                  )}

                  {isCardLocked && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-center p-5 backdrop-blur-sm z-20"
                    >
                      <div className="w-12 h-12 bg-[#FFD700] rounded-2xl flex items-center justify-center mb-4">
                        <Lock
                          size={24}
                          className="text-black"
                          strokeWidth={3}
                        />
                      </div>
                      <h4 className="text-white font-black text-xl mb-1 tracking-tight">
                        This is a Recorded session
                      </h4>
                      <p className="text-white/60 text-[11px] font-bold mb-6 px-4">
                        You can book 1-on-1 trial session with any educator at
                        just ₹99
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookClick(s);
                        }}
                        className="bg-primary text-white w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl"
                      >
                        Book Now →
                      </button>
                    </motion.div>
                  )}
                </div>

                <div className="px-3 py-3 flex-grow flex flex-col">
                  <div className="flex items-center gap-2 ">
                    <span className="bg-[#F3E8FF] text-[#7C3AED] px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">
                      Spoken English
                    </span>
                    <span className="text-slate-400 font-bold text-xs">
                      Beginner session
                    </span>
                  </div>
                  <div className="mt-auto flex items-center gap-1.5 border-t border-slate-50 pt-2">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={`${i < 4 ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-slate-200 text-slate-200"}`}
                        />
                      ))}
                    </div>
                    <span className="text-slate-900 font-black text-sm">
                      {s.rating}
                    </span>
                    <span className="text-slate-400 font-bold text-xs ml-1">
                      • {s.watching} students
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isBooking && setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">
                    Available Slots
                  </h3>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    With Expert Educator
                  </p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-white rounded-full"
                >
                  <X size={20} className="text-slate-400" />
                </button>
              </div>
              {!loadingSlots && slotsData.length > 0 && (
                <div className="flex px-8 pt-6 gap-3 overflow-x-auto no-scrollbar">
                  {slotsData.map((day, idx) => (
                    <button
                      key={day.date}
                      onClick={() => setActiveDateIndex(idx)}
                      className={`flex-shrink-0 min-w-[80px] py-3 rounded-2xl border-2 transition-all flex flex-col items-center ${activeDateIndex === idx ? "border-primary bg-orange-50 text-primary shadow-sm" : "border-slate-100 bg-white text-slate-500"}`}
                    >
                      <span className="text-[10px] font-black uppercase opacity-70">
                        {new Date(day.date).toLocaleDateString("en-US", {
                          weekday: "short",
                        })}
                      </span>
                      <span className="text-lg font-black tracking-tighter">
                        {new Date(day.date).toLocaleDateString("en-US", {
                          day: "numeric",
                        })}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              <div className="p-8 max-h-[40vh] overflow-y-auto relative">
                {loadingSlots ? (
                  <div className="py-10 text-center">
                    <Loader2
                      className="animate-spin mx-auto text-primary"
                      size={32}
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {slotsData[activeDateIndex]?.slots.map((slot) => {
                      const isSelected = selectedSlotIds.includes(slot.id);
                      return (
                        <button
                          key={slot.id}
                          disabled={isBooking}
                          onClick={() => toggleSlotSelection(slot.id)}
                          className={`flex items-center justify-between px-4 py-3 border-2 rounded-2xl text-[11px] font-black transition-all ${isSelected ? "border-primary bg-orange-50 text-primary" : "border-slate-100 text-slate-700"}`}
                        >
                          {slot.name.split(" - ")[0]}
                          {isSelected && <Check size={14} />}
                        </button>
                      );
                    })}
                  </div>
                )}
                <AnimatePresence>
                  {showSuccessPopup && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white z-50 flex flex-col items-center justify-center text-center p-6"
                    >
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
                        <PartyPopper size={40} className="animate-bounce" />
                      </div>
                      <h4 className="text-2xl font-black text-slate-900 mb-1 uppercase tracking-tighter">
                        Booking Confirmed!
                      </h4>
                      <p className="text-slate-500 text-xs font-bold mb-6 uppercase tracking-widest">
                        Paid via Wallet Balance
                      </p>
                      {bookedSessionDetails && (
                        <div className="w-full bg-slate-50 rounded-3xl p-5 border border-slate-100 mb-6">
                          <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2">
                            Session Details
                          </p>
                          <div className="flex items-center justify-center gap-3 text-slate-700">
                            <div className="flex items-center gap-1 font-black text-sm">
                              <Calendar size={14} className="text-slate-400" />
                              {new Date(
                                bookedSessionDetails.start_time,
                              ).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                              })}
                            </div>
                            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                            <div className="flex items-center gap-1 font-black text-sm">
                              <Clock size={14} className="text-slate-400" />
                              {bookedSessionDetails.name.split(" - ")[0]}
                            </div>
                          </div>
                        </div>
                      )}
                      <button
                        onClick={() => {
                          setShowSuccessPopup(false);
                          setIsModalOpen(false);
                        }}
                        className="bg-slate-900 text-white px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl hover:scale-105 transition-transform"
                      >
                        Got it, Thanks!
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="p-8 bg-slate-50/80 mt-auto flex items-center justify-between">
                <span className="text-sm font-black text-slate-900">
                  Total: ₹{selectedSlotIds.length * 99}
                </span>
                <button
                  onClick={handleConfirmBooking}
                  disabled={selectedSlotIds.length === 0 || isBooking}
                  className={`px-8 py-3 rounded-full text-xs font-black transition-all ${selectedSlotIds.length > 0 ? "bg-primary text-white" : "bg-slate-300 text-white"}`}
                >
                  {isBooking ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    "Confirm Slots"
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {loginPopUp && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-[110]"
          onClick={() => setLoginPopUp(false)}
        >
          <div className="p-6 rounded-lg" onClick={(e) => e.stopPropagation()}>
            <QuickLogin
              onClose={() => setLoginPopUp(false)}
              onLoginSuccess={handleLoginSuccess}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default LiveSessions;
