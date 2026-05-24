import React, { useState, useMemo, useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  Play,
  Heart,
  Star,
  Users,
  ChevronDown,
  Search,
  Filter,
  X,
  PartyPopper,
  Loader2,
  Check,
  Clock,
  ShieldCheck,
  Briefcase,
  Smile,
  Award,
  GraduationCap,
  BookOpen,
  Zap,
} from "lucide-react";
import { host, webhost } from "utils/constant";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";
import { cashfree } from "components/cashfree/utils";
import { authSelector, getUser } from "redux/slices/authSlice";

import { motion, AnimatePresence } from "framer-motion";
import QuickLogin from "components/QuickLogin";
import Image from "next/image";

const TutorCard = ({ tutor, handleBookClick, onWatchIntro }) => {
  const academic = tutor.academic_institute_details || {};
  const videoUrl = tutor.videos?.[0]?.video?.url;
  const thumbnailUrl = tutor.avatar?.[0]?.url;

  return (
    <div className="bg-white rounded-[20px] border border-slate-100 overflow-hidden shadow-xl shadow-slate-200/50 flex flex-col h-full font-sans">
      {/* --- TOP IMAGE SECTION --- */}
      <div className="relative h-[280px] w-full overflow-hidden">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            className="w-full h-full object-contain"
            alt={tutor.name}
            width={400}
            height={400}
            quality={100}
          />
        ) : (
          <div className="w-full h-full bg-slate-100 flex items-center justify-center text-6xl">
            👩‍🏫
          </div>
        )}

        {/* Badges Stack */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
          {tutor.verified && (
            <div className="bg-white text-orange-500 text-[10px] font-black px-3 py-1.5 rounded-lg flex items-center gap-1.5 uppercase tracking-wider shadow-sm border border-slate-50">
              <Star size={12} fill="currentColor" /> VERIFIED
            </div>
          )}
          <div className="bg-white text-emerald-500 text-[10px] font-black px-3 py-1.5 rounded-lg flex items-center gap-1.5 uppercase tracking-wider shadow-sm border border-slate-50">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />{" "}
            AVAILABLE TODAY
          </div>
          {/* <div className="bg-[#E0F7F3] text-[#2D6A4F] text-[10px] font-black px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm border border-emerald-100">
            <Zap size={12} fill="currentColor" /> Next slot: 5:00 PM
          </div> */}
        </div>

        {/* Watch Demo Button */}
        {videoUrl && (
          <button
            onClick={() => onWatchIntro(videoUrl)}
            className="absolute bottom-6 left-4 bg-[#1A1C3D]/90 backdrop-blur-md rounded-md p-2 flex items-center gap-3 text-white shadow-2xl hover:scale-105 transition-transform border border-white/10 pr-6"
          >
            <div className="bg-white rounded-full p-1 text-[#1A1C3D]">
              <Play size={16} fill="currentColor" />
            </div>
            <div className="text-left">
              <div className="text-xs font-bold leading-none mb-0.5">
                Watch demo
              </div>
              <div className="text-[9px] opacity-70">
                See how the educator teaches
              </div>
            </div>
          </button>
        )}
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="md:p-4 p-3 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-[16px] font-black text-[#1A1C3D] leading-tight mb-1">
              {tutor.name}
            </h3>
            <div className="flex items-center gap-1 text-orange-500">
              <Star size={14} fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                ACADEMIC EDUCATOR
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end gap-1.5 text-orange-500 mb-1">
              <Star size={16} fill="currentColor" />
              <span className="text-sm font-black text-slate-900">
                {5 || "New"}
              </span>
              {/* <span className="text-sm font-black text-slate-900">
                {tutor.ostelloAverageRating || "New"}
              </span> */}
            </div>
            <p className="text-[10px] text-slate-400 font-bold leading-none">
              Be the first to review
            </p>
          </div>
        </div>

        {/* Category Tag */}
        <div className="flex flex-wrap gap-2 md:mb-6 mb-4">
          {academic.academic_subjects?.map((subject, index) => (
            <span
              key={index}
              className="bg-[#F5F3FF] text-[#5D29D6] text-[10px] font-black px-4 py-1.5 rounded-md uppercase tracking-widest border border-[#DDD6FE] whitespace-nowrap"
            >
              {subject.replace("_", " ")}
            </span>
          ))}
        </div>

        {/* Metadata Grid (Subjects, Boards, Classes) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:mb-6 mb-4">
          <div className="bg-[#F8FAFC] p-2 rounded-md border border-slate-100 flex items-center gap-2">
            <BookOpen size={14} className="text-[#5D29D6]" />
            <span className="text-[10px] font-bold text-slate-700 uppercase">
              {academic.academic_boards?.[0] || "CBSE"}
            </span>
          </div>
          {academic.academic_class?.slice(0, 2).map((cls, i) => (
            <div
              key={i}
              className="bg-[#F8FAFC] p-2 rounded-md border border-slate-100 flex items-center gap-2"
            >
              <GraduationCap size={14} className="text-[#5D29D6]" />
              <span className="text-[10px] font-bold text-slate-700 uppercase">
                {cls.replace("class_", "Class ")}
              </span>
            </div>
          ))}
          {/* <div className="bg-[#F8FAFC] p-2 rounded-xl border border-slate-100 flex items-center gap-2">
            <Award size={14} className="text-[#5D29D6]" />
            <span className="text-[10px] font-bold text-slate-700 uppercase">
              NEET Foundation
            </span>
          </div> */}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-6 mb-2">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 text-emerald-500 mb-1">
              <Users size={16} />
              <span className="text-sm font-black text-slate-900">100+</span>
            </div>
            <p className="md:text-[9px] text-[8px] font-bold text-slate-400 uppercase tracking-tighter">
              Sessions Taken
            </p>
          </div>
          <div className="text-center border-x border-slate-100 px-2">
            <div className="flex items-center justify-center gap-1.5 text-[#5D29D6] mb-1">
              <Smile size={16} />
              <span className="text-sm font-black text-slate-900">95%</span>
            </div>
            <p className="md:text-[9px] text-[8px] font-bold text-slate-400 uppercase tracking-tighter">
              Positive Feedback
            </p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 text-orange-500 mb-1">
              <Briefcase size={16} />
              <span className="text-sm font-black text-slate-900">
                {tutor.yoe || 0}yr+
              </span>
            </div>
            <p className="md:text-[9px] text-[8px] font-bold text-slate-400 uppercase tracking-tighter">
              Exp.
            </p>
          </div>
        </div>

        {/* TRIAL BUTTON (Width 100% since Chat Now is removed) */}
        <button
          onClick={() => handleBookClick(tutor)}
          className="w-full bg-gradient-to-r from-[#6366f1] to-[#4f46e5] text-white p-4 rounded-[10px] shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all active:scale-[0.98] flex items-center justify-center gap-4 mt-2"
        >
          <div className="bg-white/20 p-2 rounded-md">
            <Star size={16} fill="currentColor" />
          </div>
          <div className="text-left">
            <div className="text-md font-bold leading-none mb-1">
              Book Trial @ ₹
              {parseFloat(tutor.live_session_price || 99).toFixed(0)}
            </div>
            <div className="text-[10px] font-bold opacity-80 uppercase tracking-widest">
              40 min • One-on-one
            </div>
          </div>
        </button>

        {/* Footer Guarantee */}
        <div className="flex items-center justify-center gap-4 mt-4 opacity-50">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
            <ShieldCheck size={12} className="text-emerald-500" /> Safe & Secure
          </div>
          <div className="w-1 h-1 bg-slate-300 rounded-full" />
          <div className="text-[10px] font-bold text-slate-500">
            Cancel Anytime
          </div>
        </div>
      </div>
    </div>
  );
};

const FilterDropdown = ({ label, icon: Icon, options, selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleSelect = (opt) => {
    onSelect(opt);
    setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const currentOption = selected.replace("Sort: ", "");

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 rounded-full md:rounded-md border transition-all font-bold text-xs md:text-sm ${
          isOpen
            ? "border-primary bg-primary/10 text-slate-800"
            : "border-slate-200 text-slate-600 bg-white"
        } shadow-sm whitespace-nowrap`}
      >
        {selected}
        <Icon
          size={14}
          className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="hidden md:block absolute top-full right-0 mt-1 w-48 bg-white border border-slate-100 shadow-xl rounded-2xl py-1 z-50 overflow-hidden">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`w-full text-left px-4 py-3 text-sm font-bold transition-colors ${
                currentOption === opt
                  ? "bg-slate-100 text-slate-900"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {opt === "Top Rated" ? `Sort: ${opt}` : opt}
            </button>
          ))}
        </div>
      )}

      {isOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm transition-opacity"
            onClick={() => setIsOpen(false)}
          />
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white z-[70] rounded-t-[32px] p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-black text-lg text-slate-900">
                {label || "Select Option"}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 bg-slate-100 rounded-full text-slate-500"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-2 pb-4">
              {options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  className={`w-full text-left px-5 py-4 rounded-2xl text-base font-bold transition-all ${
                    currentOption === opt
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "bg-slate-50 text-slate-600 active:bg-slate-100"
                  }`}
                >
                  {opt === "Top Rated" ? `Sort: ${opt}` : opt}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const TutorBrowsing = () => {
  const dispatch = useDispatch();
  const [educatorsList, setEducatorsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [selectedBoard, setSelectedBoard] = useState("All Boards");
  const [sortBy, setSortBy] = useState("Top Rated");

  const { isAuthenticated } = useSelector(authSelector);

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

  useEffect(() => {
    if (typeof getUser === "function") dispatch(getUser());
    const run = async () => {
      try {
        setLoading(true);

        // --- DYNAMIC STUDY GOAL CONSTRUCTION ---
        // Start with your requested default object
        let studyGoal = { exam: "school_preparation" };

        // If a specific filter is selected, we update the object
        if (selectedClass !== "All Classes") {
          studyGoal.academic_class = selectedClass
            .toLowerCase()
            .replace(" ", "_");
        }
        if (selectedBoard !== "All Boards") {
          // Converts "ICSE / ISC" to "icse_/_isc"
          studyGoal.board = selectedBoard.toLowerCase().split(" ").join("_");
        }
        if (selectedSubject !== "All Subjects") {
          studyGoal.subject = selectedSubject.toLowerCase();
        }

        // Stringify the object for the URL parameter
        const goalString = `&student_goal=${JSON.stringify(studyGoal)}`;

        const url = `${host}/institute/goalBased/public?order_by=score&order=DESC${goalString}`;

        const { data } = await axios.get(url);
        const list = data?.data || [];
        setEducatorsList(list);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [dispatch, selectedClass, selectedSubject, selectedBoard]);

  const filteredTutors = useMemo(() => {
    let result = [...educatorsList];

    return result.sort((a, b) => {
      if (sortBy === "Top Rated") return b.rating - a.rating;
      if (sortBy === "Most Experienced")
        return parseInt(b.experience) - parseInt(a.experience);
      if (sortBy === "Lowest Price") return a.price - b.price;
      return 0;
    });
  }, [educatorsList, sortBy]);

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
    if (typeof window !== "undefined") {
      Mixpanel.track("Educator Book Now Clicked", {
        "Educator ID": edu.id,
        "Educator Name": edu.name,
      });
    }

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
    setSelectedSlotIds((prev) => (prev.includes(slotId) ? [] : [slotId]));
  };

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

      if (data?.data?.cashfree_order === null) {
        const session = data?.data?.booked_slots?.[0];
        setBookedSessionDetails(session);
        setShowSuccessPopup(true);
        setIsModalOpen(false);
        setSelectedSlotIds([]);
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

  return (
    <div id="educators" className=" bg-[#FDFDFD] p-6 lg:p-12 font-sans">
      <div className="max-w-7xl mx-auto">
        {selectedVideo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/40 p-2 rounded-full transition-colors"
              >
                <X className="text-white" />
              </button>
              <video
                src={selectedVideo}
                autoPlay
                controls
                className="w-full h-full"
              />
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-5 justify-between items-start py-6 border-y border-light-gray mb-10">
          <div>
            <h1 className="text-2xl font-black text-slate-900 mb-1">
              Browse Science & Maths tutors
            </h1>
            <p className="text-sm text-slate-400 font-bold">
              Watch intro videos · Read profiles · Like the ones you want · Book
              a demo
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setSelectedClass("All Classes");
                setSelectedSubject("All Subjects");
                setSelectedBoard("All Boards");
              }}
              className="text-slate-400 text-sm font-bold hover:text-slate-600"
            >
              Clear filters
            </button>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 ">
              <Search size={16} /> Show Tutors
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-10">
          <FilterDropdown
            label="All Classes"
            icon={Search}
            selected={selectedClass}
            onSelect={setSelectedClass}
            options={[
              "All Classes",
              "Class 9",
              "Class 10",
              "Class 11",
              "Class 12",
            ]}
          />
          <FilterDropdown
            label="All Subjects"
            icon={Filter}
            selected={selectedSubject}
            onSelect={setSelectedSubject}
            options={[
              "All Subjects",
              "Physics",
              "Chemistry",
              "Biology",
              "Mathematics",
            ]}
          />
          <FilterDropdown
            label="All Boards"
            icon={Filter}
            selected={selectedBoard}
            onSelect={setSelectedBoard}
            options={["All Boards", "CBSE", "ICSE", "State Board"]}
          />
        </div>

        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">All Tutors</h2>
          </div>

          <FilterDropdown
            label="Sort: Top Rated"
            icon={ChevronDown}
            selected={`Sort: ${sortBy}`}
            onSelect={(val) => setSortBy(val)}
            options={["Top Rated", "Most Experienced", "Lowest Price"]}
          />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 bg-slate-100 rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTutors.map((tutor) => (
              <TutorCard
                key={tutor.id}
                tutor={tutor}
                handleBookClick={handleBookClick}
                onWatchIntro={(url) => setSelectedVideo(url)}
              />
            ))}

            {filteredTutors.length === 0 && (
              <div className="col-span-full py-20 text-center bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200">
                <p className="text-slate-400 font-bold text-lg">
                  No tutors match your selected filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedClass("All Classes");
                    setSelectedSubject("All Subjects");
                    setSelectedBoard("All Boards");
                  }}
                  className="mt-4 text-orange-600 font-black uppercase tracking-widest text-xs"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        )}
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
                    With {selectedEdu?.name}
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
                    (parseFloat(selectedEdu?.live_session_price) || 99)}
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
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowSuccessPopup(false);
                setBookedSessionDetails(null);
              }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl flex flex-col items-center justify-center text-center p-8 overflow-hidden"
            >
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <PartyPopper size={48} className="animate-bounce" />
              </div>

              <h4 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">
                Booking Confirmed!
              </h4>
              <p className="text-slate-500 text-xs font-black mb-8 uppercase tracking-widest bg-slate-100 px-4 py-1.5 rounded-full">
                Paid via Wallet Balance
              </p>

              {bookedSessionDetails && (
                <div className="w-full bg-slate-50 rounded-[30px] p-6 border border-slate-100 mb-8">
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-3">
                    Session Reservation
                  </p>
                  <div className="flex items-center justify-center gap-4 text-slate-700">
                    <div className="flex items-center gap-2 font-black text-sm">
                      <Clock size={16} className="text-primary" />
                      {bookedSessionDetails.name.split(" - ")[0]}
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  setShowSuccessPopup(false);
                  setBookedSessionDetails(null);
                }}
                className="w-full bg-slate-900 text-white py-5 rounded-2xl text-sm font-black uppercase tracking-widest shadow-lg hover:bg-slate-800 active:scale-95 transition-all"
              >
                Got it, Thanks!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FaArrowRight = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default TutorBrowsing;
