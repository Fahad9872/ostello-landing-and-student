import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ArrowRight,
  Play,
  Loader2,
  X,
  Calendar,
  Clock,
  Check,
  PartyPopper,
  Search,
  SearchX,
  ArrowLeft,
  CheckCircle,
  Globe,
  Video,
  User,
  ArrowDown,
} from "lucide-react";
import { host, webhost } from "utils/constant";
import axios from "axios";
// Auth Imports
import { useDispatch, useSelector } from "react-redux";
import { authSelector, getUser } from "../../../redux/slices/authSlice";
import StudentLogin from "components/StudentLogin";
import { cashfree } from "components/cashfree/utils";
import Carousel from "react-elastic-carousel";
import useScreenWidth from "components/hooks/useScreenWidth";
import QuickLogin from "components/QuickLogin";
import toast from "react-hot-toast";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";
import Image from "next/image";
import { StarFilled } from "@ant-design/icons";
import { MdVerifiedUser } from "react-icons/md";
import { VscVerifiedFilled } from "react-icons/vsc";
import { RiVerifiedBadgeFill } from "react-icons/ri";

const EducatorsSection = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector(authSelector);

  const [educatorsList, setEducatorsList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Slot Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEdu, setSelectedEdu] = useState(null);
  const [slotsData, setSlotsData] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [activeDateIndex, setActiveDateIndex] = useState(0);
  const [selectedSlotIds, setSelectedSlotIds] = useState([]);

  // Video Modal State
  const [videoToPlay, setVideoToPlay] = useState(null);

  // Booking & Payment States
  const [isBooking, setIsBooking] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [loginPopUp, setLoginPopUp] = useState(false);

  const { screenWidth } = useScreenWidth();

  const mapEduData = (edu, idx) => {
    const colors = [
      "bg-[#ffe8e0]",
      "bg-[#e0ecff]",
      "bg-[#e0f7e9]",
      "bg-[#fff6e0]",
    ];
    const firstName = edu.name ? edu.name.trim().split(" ")[0] : "Expert";

    return {
      ...edu,
      displayName: firstName,
      displayRole: `${edu.skill_institute_details?.skill_name?.[0]?.replace("_", " ").toUpperCase()} • ${edu.locations?.[0]?.city || "India"}`,
      displayRating: parseFloat(edu.ostelloAverageRating || 0),
      displayReviewCount: edu.live_sessions_count || 0,
      displayTags: edu.expertise || [],
      profileImg: edu.avatar?.[0]?.url || null,
      isLive: edu.allow_live_sesions_booking || false,
      trialPrice: edu.live_session_price || "99",
      bgColor: colors[idx % colors.length],
      previewVideo: edu.videos?.[0]?.video?.url || null,
    };
  };

  useEffect(() => {
    dispatch(getUser());
    const run = async () => {
      try {
        setLoading(true);
        const url = `${host}/institute/goalBased/public?student_goal=%7B%22skill_name%22%3A%20%22spoken_english%22%2C%22skill_domain%22%3A%20%22language%22%2C%22primary_spoken_language%22%3A%20%22bengali%22%7D&order_by=score&order=DESC`;
        const { data } = await axios.get(url);
        const list = (data?.data || []).map((item, idx) =>
          mapEduData(item, idx),
        );
        setEducatorsList(list);
        setFilteredList(list);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [dispatch]);

  useEffect(() => {
    const filtered = educatorsList.filter((edu) =>
      edu.name?.toLowerCase().includes(searchTerm.toLowerCase()),
    );
    setFilteredList(filtered);
  }, [searchTerm, educatorsList]);

  const breakPoints = [
    { width: 1, itemsToShow: 1 },
    { width: 550, itemsToShow: 2 },
    { width: 768, itemsToShow: 3 },
    { width: 1200, itemsToShow: 3 },
  ];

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

  const fetchSlots = async (edu) => {
    setLoadingSlots(true);
    setSelectedSlotIds([]);
    setActiveDateIndex(0);
    try {
      const url = `${host}/livestream-sessions/slots?institute_id=${edu.id}&n_days=3&status=available&interaction_type=video_session`;
      const { data } = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${window.localStorage.getItem("ACCESS_TOKEN")}`,
        },
      });
      setSlotsData(data?.data || []);
    } catch (error) {
      console.error("Error fetching slots", error);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleBookClick = async (edu) => {
    // --- META PIXEL ---
    if (typeof window !== "undefined") {
      if (window.fbq) {
        window.fbq("track", "InitiateCheckout", {
          value: 99.0,
          currency: "INR",
          content_name: "Educator Book Now Click",
          content_ids: [edu.id],
        });
      }

      const now = new Date();

      // ✅ 2. Format the IST string once
      const istOptions = {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };

      const eventTimeIST = now.toLocaleString("en-IN", istOptions);
      const dateOnlyIST = now.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
      });
      const timeOnlyIST = now.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        timeStyle: "medium",
      });

      // --- MIXPANEL TRACKING ---
      Mixpanel.track("Educator Book Now Clicked", {
        "Educator ID": edu.id,
        "Educator Name": edu.name,
        Amount: 99.0,
        Currency: "INR",
        Source: "Educator Card/Profile",
        // ✅ Dynamic Indian Standard Time
        "Event Time": eventTimeIST,
        Date: dateOnlyIST,
        "Time Only": timeOnlyIST,

        Time: now.toLocaleString("en-IN", istOptions),
      });
    }

    // --- FIREBASE ANALYTICS ---
    if (analytics) {
      logEvent(analytics, "educator_book_now_click", {
        value: 99.0,
        currency: "INR",
        educator_id: edu.id,
        educator_name: edu.name,
      });
    }
    // --- END ANALYTICS EVENTS ---
    if (isAuthenticated) {
      const isBalanceOk = await checkBalanceAndRecharge();
      if (!isBalanceOk) return;
      else {
        setSelectedEdu(edu);
        setIsModalOpen(true);
        fetchSlots(edu);
      }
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
    // setSelectedSlotIds((prev) =>
    //   prev.includes(slotId)
    //     ? prev.filter((id) => id !== slotId)
    //     : [...prev, slotId],
    // );

    setSelectedSlotIds((prev) => (prev.includes(slotId) ? [] : [slotId]));
  };

  // Add this state at the top of your component
  const [bookedSessionDetails, setBookedSessionDetails] = useState(null);

  const handleConfirmBooking = async () => {
    if (selectedSlotIds.length === 0) return;
    try {
      setIsBooking(true);
      const isBalanceOk = await checkBalanceAndRecharge();
      if (!isBalanceOk) {
        setIsBooking(false);
        return;
      }

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${window.localStorage.getItem("ACCESS_TOKEN")}`,
        },
      };

      const { data } = await axios.post(
        `${host}/payments/order/bookSlots/cashfree`,
        {
          slot_ids: selectedSlotIds,
          interaction_type: "video_session",
          use_wallet_balance: true,
        },
        config,
      );

      // If booked via Wallet (cashfree_order is null)
      if (data?.data?.cashfree_order === null) {
        // Capture the first booked slot for the dynamic popup
        const session = data?.data?.booked_slots?.[0];
        setBookedSessionDetails(session);

        // --- META PIXEL PURCHASE ---
        if (typeof window !== "undefined" && window.fbq) {
          window.fbq("track", "Slot Session Booked", {
            value: 99.0,
            currency: "INR",
            content_name: "Slot Session Booked Successfully",
          });
        }

        const now = new Date();

        // ✅ 2. Format the IST string once
        const istOptions = {
          timeZone: "Asia/Kolkata",
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        };

        const eventTimeIST = now.toLocaleString("en-IN", istOptions);
        const dateOnlyIST = now.toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          dateStyle: "medium",
        });
        const timeOnlyIST = now.toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          timeStyle: "medium",
        });

        // --- MIXPANEL PURCHASE & REVENUE ---
        if (typeof window !== "undefined") {
          // 1. Track the event for funnel reports
          Mixpanel.track("Slot Session Booked", {
            "Educator Name": selectedEdu?.name,
            Amount: 99.0,
            Currency: "INR",
            Status: "Success",
            // ✅ Dynamic Indian Standard Time
            "Event Time": eventTimeIST,
            Date: dateOnlyIST,
            "Time Only": timeOnlyIST,

            Time: now.toLocaleString("en-IN", istOptions),
          });

          // 2. Track the actual revenue to the User Profile
          // This adds the 99.0 to a total 'Lifetime Revenue' field for the user
          Mixpanel.people.track_charge(99.0);
        }

        // --- FIREBASE ANALYTICS ---
        if (analytics) {
          logEvent(analytics, "slot_session_booked_success", {
            educator_name: selectedEdu?.name,
            value: 99.0,
          });
        }

        setShowSuccessPopup(true);
        // setShowSuccessPopup(false);
        setIsModalOpen(false);
        setSelectedSlotIds([]);
        // setBookedSessionDetails(null);
        // Clear states after 5 seconds
        // setTimeout(() => {}, 6000);
      } else if (data?.data?.cashfree_order?.payment_session_id) {
        const order = data.data.cashfree_order;
        cashfree.checkout({
          paymentSessionId: order.payment_session_id,
          returnUrl: `${webhost}/payment/english/${order.order_id}`,
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsBooking(false);
    }
  };

  const [mobileVisibleCount, setMobileVisibleCount] = useState(5);

  return (
    <section id="educators" className="py-10 md:px-6 px-2 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="md:px-0 px-4 flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-[2px] bg-primary"></div>
              <span className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">
                Our Educators
              </span>
            </div>
            <h2 className="text-[35px] md:text-[45px] font-black leading-[1] text-slate-900 tracking-tighter">
              Our friendly and expert{" "}
              <span className="text-primary"> tutors.</span>
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-full py-3 px-5 pl-11 text-sm outline-none focus:border-primary transition-all font-medium"
            />
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
          </div>
        </div>

        {/* ... inside your return statement ... */}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-primary" size={40} />
          </div>
        ) : filteredList.length > 0 ? (
          <div className="relative md:px-8 px-4">
            {/* ✅ WEB VIEW: Carousel (Shows all filtered elements) */}
            <div className="hidden md:block">
              <Carousel
                breakPoints={breakPoints}
                showArrows={true}
                pagination={filteredList.length > 1}
                renderArrow={({ type, onClick, isEdge }) => {
                  const isPrev = type === "PREV";
                  return (
                    <button
                      onClick={onClick}
                      disabled={isEdge}
                      className={`absolute top-1/2 -translate-y-1/2 z-30 ${isPrev ? "-left-5" : "-right-5"} w-10 h-10 flex items-center justify-center rounded-full shadow-xl bg-white hover:bg-primary text-slate-700 hover:text-white border border-slate-100 transition-all ${isEdge && "opacity-0"}`}
                    >
                      {isPrev ? (
                        <ArrowLeft size={15} />
                      ) : (
                        <ArrowRight size={15} />
                      )}
                    </button>
                  );
                }}
                renderPagination={({ pages, activePage, onClick }) => (
                  <div className="flex items-center justify-center space-x-2">
                    {pages?.map((page) => (
                      <div
                        key={page}
                        onClick={() => onClick(page)}
                        className={`cursor-pointer h-2 rounded-lg my-5 transition-all duration-500 ease-in-out ${activePage === page ? "bg-primary w-28" : "bg-slate-200 w-6"}`}
                      />
                    ))}
                  </div>
                )}
              >
                {filteredList.map((edu, idx) => (
                  <div key={edu.id || idx} className="px-2 h-full w-full py-4">
                    <EducatorCard
                      edu={edu}
                      handleBookClick={handleBookClick}
                      setVideoToPlay={setVideoToPlay}
                    />
                  </div>
                ))}
              </Carousel>
            </div>

            {/* ✅ MOBILE VIEW: Vertical List with View More/Less */}
            <div className="md:hidden flex flex-col gap-6 py-4">
              {filteredList.slice(0, mobileVisibleCount).map((edu, idx) => (
                <div key={edu.id || idx} className="w-full">
                  <EducatorCard
                    edu={edu}
                    handleBookClick={handleBookClick}
                    setVideoToPlay={setVideoToPlay}
                  />
                </div>
              ))}

              <div className="flex flex-col gap-3">
                {/* ✅ VIEW MORE BUTTON */}
                {filteredList.length > mobileVisibleCount && (
                  <button
                    onClick={() => setMobileVisibleCount((prev) => prev + 5)}
                    className="w-full py-5 bg-white border-2 border-dashed border-slate-200 rounded-[30px] flex flex-col items-center justify-center gap-1 group hover:border-primary transition-all active:scale-95"
                  >
                    <span className="text-slate-900 font-black uppercase text-xs tracking-widest group-hover:text-primary">
                      View More Tutors
                    </span>
                    <span className="text-slate-400 font-bold text-[10px] uppercase tracking-tighter">
                      Showing {mobileVisibleCount} of {filteredList.length}{" "}
                      tutors
                    </span>
                  </button>
                )}

                {/* ✅ VIEW LESS BUTTON (Shows only when list has been expanded) */}
                {mobileVisibleCount > 5 && (
                  <button
                    onClick={() => {
                      setMobileVisibleCount(5);
                      // Optional: Scroll back to the top of the educators section
                      document
                        .getElementById("educators")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full py-3 bg-slate-50 text-slate-400 font-black uppercase text-[10px] tracking-[0.2em] rounded-[20px] hover:text-red-500 transition-all"
                  >
                    View Less
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-100">
            <SearchX size={32} className="text-slate-300 mb-4" />
            <p className="text-slate-900 font-black text-lg tracking-tight">
              No Tutors Found
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {videoToPlay && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setVideoToPlay(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-black w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setVideoToPlay(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              >
                <X size={20} />
              </button>
              <video
                src={videoToPlay}
                controls
                autoPlay
                onContextMenu={(e) => e.preventDefault()}
                controlsList="nodownload noremoteplayback"
                disablePictureInPicture
                disableRemotePlayback
                className="w-full h-full"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
                    With {selectedEdu?.displayName}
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
                <AnimatePresence>
                  {/* {showSuccessPopup && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="absolute inset-0 bg-white z-50 flex flex-col items-center justify-center text-center p-6"
                    >
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                        <PartyPopper size={40} />
                      </div>
                      <h4 className="text-2xl font-black text-slate-900 mb-2 uppercase">
                        Booking Successful!
                      </h4>
                      <button
                        onClick={() => setIsModalOpen(false)}
                        className="bg-slate-900 text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest"
                      >
                        Great, Thanks!
                      </button>
                    </motion.div>
                  )} */}
                </AnimatePresence>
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
                          disabled={slot.status !== "available" || isBooking}
                          onClick={() => toggleSlotSelection(slot.id)}
                          className={`flex items-center justify-between px-4 py-3 border-2 rounded-2xl text-[11px] font-black transition-all ${slot.status !== "available" ? "bg-slate-50 text-slate-300" : isSelected ? "border-primary bg-orange-50 text-primary" : "border-slate-100 text-slate-700"}`}
                        >
                          {slot.name.split(" - ")[0]}
                          {slot.status === "available" && isSelected && (
                            <Check size={14} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className="p-8 bg-slate-50/80 mt-auto flex items-center justify-between">
                <span className="text-sm font-black text-slate-900">
                  Total: ₹
                  {selectedSlotIds.length *
                    (parseFloat(selectedEdu?.trialPrice) || 99)}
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

      <AnimatePresence>
        {showSuccessPopup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowSuccessPopup(false);
                setBookedSessionDetails(null);
              }} // Optional: close on backdrop click
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Popup Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl flex flex-col items-center justify-center text-center p-8 overflow-hidden"
            >
              {/* Success Icon */}
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <PartyPopper size={48} className="animate-bounce" />
              </div>

              <h4 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">
                Booking Confirmed!
              </h4>
              <p className="text-slate-500 text-xs font-black mb-8 uppercase tracking-widest bg-slate-100 px-4 py-1.5 rounded-full">
                Paid via Wallet Balance
              </p>

              {/* Dynamic Session Info Card */}
              {bookedSessionDetails && (
                <div className="w-full bg-slate-50 rounded-[30px] p-6 border border-slate-100 mb-8">
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-3">
                    Session Reservation
                  </p>
                  <div className="flex items-center justify-center gap-4 text-slate-700">
                    <div className="flex items-center gap-2 font-black text-sm">
                      <Calendar size={16} className="text-primary" />
                      {new Date(
                        bookedSessionDetails.start_time,
                      ).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                    <div className="flex items-center gap-2 font-black text-sm">
                      <Clock size={16} className="text-primary" />
                      {bookedSessionDetails.name.split(" - ")[0]}
                    </div>
                  </div>
                  <p className="text-[11px] font-bold text-slate-400 mt-3 italic">
                    With {bookedSessionDetails.institute?.name}
                  </p>
                </div>
              )}

              <button
                onClick={() => {
                  setShowSuccessPopup(false);
                  setIsModalOpen(false);
                  setBookedSessionDetails(null);
                }}
                className="w-full bg-slate-900 text-white py-5 rounded-2xl text-sm font-black uppercase tracking-widest shadow-lg hover:bg-slate-800 active:scale-95 transition-all"
              >
                Got it, Thanks!
              </button>

              <p className="text-[10px] text-slate-400 mt-6 font-bold uppercase tracking-tight flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Confirmation sent to your WhatsApp
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EducatorsSection;
const EducatorCard = ({ edu, handleBookClick, setVideoToPlay }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white rounded-[20px] border border-slate-100 overflow-hidden  transition-all duration-500 h-full flex flex-col font-sans"
    >
      {/* --- Top Image Section --- */}
      <div className="relative h-[240px] sm:h-[320px] overflow-hidden group/img">
        <Image
          src={edu.profileImg || "https://placehold.co/400x400"}
          alt={edu.displayName}
          /* 'fill' is better for responsive cards than fixed width/height */
          fill
          /* 'sizes' is CRITICAL: tells browser this image is ~50vw on mobile and ~25vw on desktop */
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover/img:scale-105"
          /* Lower quality slightly for huge bandwidth savings in lists */
          quality={80}
          /* Only use 'priority' if this card is in the top 2 of the viewport */
          loading="lazy"
        />

        {/* Verified Badge */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white/90 backdrop-blur-md px-2 py-1 sm:px-3 sm:py-2 rounded-md flex items-center gap-2 shadow-sm">
          <div className="bg-[#7047eb] p-1 rounded-lg">
            {/* Responsive via Classname */}
            <RiVerifiedBadgeFill className="text-white w-3 h-3 sm:w-4 sm:h-4" />
          </div>
          <span className="text-[8px] sm:text-[10px] font-black text-[#7047eb] uppercase tracking-tight leading-[10px] sm:leading-[13px]">
            Verified <br /> Educator
          </span>
        </div>

        {/* Intro Video Button */}
        {edu.previewVideo && (
          <div
            onClick={() => setVideoToPlay(edu.previewVideo)}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-black/40 backdrop-blur-md px-2 py-1.5 rounded-md flex items-center gap-2 cursor-pointer border border-white/20 hover:bg-black/60 transition-all"
          >
            <div className="bg-white rounded-full p-1 sm:p-1.5 flex items-center justify-center">
              <Play
                fill="black"
                className="text-black ml-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3"
              />
            </div>
            <span className="text-white text-[8px] sm:text-[10px] font-bold">
              30 sec <br /> Intro Video
            </span>
          </div>
        )}

        {/* Floating Headline Overlay */}
        <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-black/40 backdrop-blur-lg border border-white/20 p-2 rounded-[10px] w-fit">
          <h4 className="text-white font-bold text-[12px] sm:text-[14px] leading-tight">
            Speak English <br />
            <span className="text-green-400">Confidently</span>
          </h4>
          <p className="text-white/80 text-[8px] sm:text-[10px] font-medium mt-1 uppercase tracking-wider">
            In Daily Life & Work
          </p>
        </div>
      </div>

      {/* --- Body Section --- */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        <div className="grid grid-cols-12 justify-between items-start gap-4 sm:gap-8">
          <div className="col-span-7 w-full">
            <div className="flex items-center gap-2">
              <h3 className="font-black text-slate-900 text-xl sm:text-3xl tracking-tighter capitalize">
                {edu.displayName}
              </h3>
              <RiVerifiedBadgeFill className="text-[#7047eb] w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <p className="text-[#7047eb] font-bold text-[11px] sm:text-[12px] mt-1">
              {edu.displayRole || "Spoken English Coach"}
            </p>
            <p className="text-slate-400 text-[10px] font-bold mt-1">
              Beginner Friendly • Hindi to English
            </p>

            <div className="bg-[#f4ebff] p-2 rounded-[10px] mt-3 sm:mt-4 flex items-start gap-3">
              <div className="bg-white p-2 rounded-full shadow-sm shrink-0 flex items-center justify-center">
                <Globe className="text-[#7047eb] w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <p className="text-slate-700 text-[10px] leading-relaxed font-bold">
                Helping learners speak{" "}
                <span className="text-[#7047eb]">
                  confidently in daily life, work & interviews.
                </span>
              </p>
            </div>
          </div>

          {/* Rating & Stats Section */}
          <div className="w-full sm:col-span-5">
            <div className=" mb-3 sm:mb-0">
              <div className="flex items-center justify-start gap-2">
                <StarFilled className="text-orange-400 fill-orange-400 w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-xl sm:text-2xl font-black text-slate-800 leading-none">
                  {edu.displayRating?.toFixed(1) || "4.8"}
                </span>
              </div>
              <p className="text-slate-400 text-[8px] font-bold uppercase tracking-wider whitespace-nowrap">
                (1.2k reviews)
              </p>
            </div>

            <div className="mt-2 space-y-2 sm:space-y-3 w-full">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 shrink-0">
                  <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="border-b border-slate-100 flex-1">
                  <div className="text-slate-800 text-[10px] font-black">
                    {edu.yoe || "0"}+ Years
                  </div>
                  <div className="text-slate-400 text-[8px] font-bold uppercase tracking-wider">
                    Experience
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 shrink-0">
                  <Video className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="border-b border-slate-100 flex-1">
                  <div className="text-slate-800 text-[10px] font-black">
                    {edu.live_sessions_count || "0"}+
                  </div>
                  <div className="text-slate-400 text-[8px] font-bold uppercase tracking-wider whitespace-nowrap">
                    Sessions Taught
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 shrink-0">
                  <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="border-b border-slate-100 flex-1">
                  <div className="text-slate-800 text-[10px] font-black">
                    Fluent in
                  </div>
                  <div className="text-slate-400 text-[8px] font-bold uppercase tracking-wider whitespace-nowrap">
                    Hindi + English
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tags Row */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4">
          {["Beginner Friendly", "Spoken Practice", "Daily Conversation"].map(
            (tag) => (
              <span
                key={tag}
                className="bg-slate-50 text-slate-500 text-[8px] sm:text-[9px] font-black uppercase px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-slate-100"
              >
                {tag}
              </span>
            ),
          )}
        </div>
      </div>

      {/* --- Trial Footer --- */}
      <div className="bg-slate-50/50 border-t border-dashed border-slate-200 p-3 sm:p-4">
        <div className="flex  gap-4 flex-row items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-[10px] sm:text-[12px] font-bold text-[#7047eb] uppercase tracking-wider mb-1">
              <VscVerifiedFilled className="text-[#7047eb] fill-[#7047eb] w-4 h-4 sm:w-5 sm:h-5" />
              <p>Trial Session</p>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <p className="text-[22px] sm:text-[25px] font-black text-slate-900 tracking-tighter leading-none">
                ₹{parseInt(edu.trialPrice || 99)}
              </p>
              <div>
                <p className="text-[8px] sm:text-[10px] text-slate-400 font-bold uppercase tracking-tight leading-none">
                  Trial Session
                </p>
                <p className="text-[8px] text-slate-400 font-bold uppercase tracking-tight mt-1">
                  1:1 Personalized Class
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end justify-start">
            <motion.button
              onClick={() => handleBookClick(edu)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#7047eb] text-white px-4 py-3 sm:px-6 sm:py-4 rounded-[10px] flex items-center gap-2 sm:gap-3 shadow-xl shadow-indigo-100"
            >
              <span className="text-[10px] sm:text-[12px] font-black uppercase tracking-widest">
                Start Trial
              </span>
              <ArrowRight
                className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                strokeWidth={3}
              />
            </motion.button>

            <div className="flex justify-center gap-1 mt-2">
              {["Safe", "Trusted", "Effective"].map((text) => (
                <div key={text} className="flex items-center gap-1">
                  <CheckCircle className="text-green-600 w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  <span className="text-[8px] sm:text-[9px] font-bold text-green-600 uppercase">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
