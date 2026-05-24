import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaPlay,
  FaCheck,
  FaUserGraduate,
  FaStar,
  FaSyncAlt,
  FaArrowRight,
  FaAtom,
  FaFlask,
  FaDna,
  FaSquareRootAlt,
  FaSearch,
  FaCalendarAlt,
} from "react-icons/fa";
import {
  MdVideoCall,
  MdOutlineVerifiedUser,
  MdChatBubbleOutline,
} from "react-icons/md";
import { ShieldCheck, Target, Lock } from "lucide-react";
import axios from "axios";
import { host, webhost } from "utils/constant";
import { authSelector } from "redux/slices/authSlice";
import { useSelector } from "react-redux";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";
import QuickLogin from "components/QuickLogin";
import { cashfree } from "components/cashfree/utils";

const HeroSection = () => {
  const stats = {
    liveSessions: 6,
    trialPrice: 99,
    tutorsCount: "200+",
    avgRating: "4.8",
    sessionsDone: "8K+",
    sessionDuration: 40,
  };

  const [loginPopUp, setLoginPopUp] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const { isAuthenticated } = useSelector(authSelector);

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

  useEffect(() => {
    if (isAuthenticated) {
      const token = window.localStorage.getItem("ACCESS_TOKEN");
      const run = async () => {
        try {
          const userRes = await axios.get(`${host}/users/student/own`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUserData(userRes?.data?.data);
          setIsVerified(userRes?.data?.data?.verified);
        } catch (e) {
          console.error(e);
        }
      };
      run();
    }
  }, [isAuthenticated]);

  const handleLoginSuccess = async () => {
    setLoginPopUp(false);
    await checkBalanceAndRecharge();
  };

  return (
    <section className="relative w-full bg-white md:py-20 overflow-hidden font-sans">
      <div className="max-w-[1440px] mx-auto px-6 ">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* --- LEFT CONTENT --- */}
          <div className="lg:col-span-6 z-20 pt-8">
            <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-100 px-4 py-1.5 rounded-full mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-slate-600 text-[11px] font-black uppercase tracking-widest">
                Live 1:1 Tutoring • Class 9-12
              </span>
            </div>

            <h1 className="text-[38px] md:text-[60px] leading-[1.2] font-black text-[#1A1A1A] tracking-tight mb-8">
              Struggling with <br />
              Science & Maths? <br />
              <span className="relative inline-block text-primary">
                Fix it in 1 live class.
                {/* Custom Hand-drawn Underline */}
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 320 12"
                  fill="none"
                >
                  <path
                    d="M2 9.5C60 3.5 160 1.5 318 9.5"
                    stroke="#F97316"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Feature Pills */}
            <div className="flex flex-wrap md:gap-10 gap-3 mb-8">
              <FeatureItem
                icon={<MdVideoCall className="text-primary" />}
                title="Live 1:1"
                sub="Private Classes"
              />
              <FeatureItem
                icon={<MdOutlineVerifiedUser className="text-emerald-500" />}
                title="Top Tutors"
                sub="You can trust"
              />
              <FeatureItem
                icon={<FaStar className="text-orange-400" />}
                title="Better Results"
                sub="Starts in 1 class"
              />
            </div>

            <div className="flex flex-wrap gap-4 items-center mb-10">
              <button
                onClick={() => {
                  if (analytics)
                    logEvent(analytics, "hero_book_trial_click", {
                      value: 99.0,
                      currency: "INR",
                    });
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
                  Mixpanel.track("Button Clicked", {
                    Source: "Hero Section",
                    Amount: 99.0,

                    "Event Time": eventTimeIST,
                    Date: dateOnlyIST,
                    "Time Only": timeOnlyIST,

                    Time: now.toLocaleString("en-IN", istOptions),
                  });

                  if (isAuthenticated) {
                    if (isVerified) window.location.hash = "educators";
                    else checkBalanceAndRecharge();
                  } else setLoginPopUp(true);
                }}
                className="bg-primary hover:bg-[#6b1bc9] text-white px-6 py-3 rounded-2xl font-black text-lg transition-all shadow-xl shadow-purple-200 flex items-center gap-3 active:scale-95"
              >
                Book ₹{stats.trialPrice} Trial Class <FaArrowRight size={14} />
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center md:gap-4 gap-2 flex-wrap">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?u=${i}`}
                    className="md:w-10 md:h-10 w-8 h-8 rounded-full border-2 border-white"
                    alt=""
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <FaStar className="text-orange-400" />
                <span className="text-[#1A1A1A] md:text-sm text-[10px] font-black">
                  4.8
                </span>
                <span className="text-slate-400 md:text-sm text-[10px] font-bold uppercase tracking-tighter">
                  (2K+ reviews)
                </span>
                <span className="mx-2 text-slate-200">|</span>
                <span className="text-[#1A1A1A] md:text-sm text-[10px] font-black">
                  {stats.tutorsCount} Tutors
                </span>
              </div>
            </div>
          </div>

          {/* --- RIGHT CONTENT (IMAGE & CARD OVERLAP) --- */}
          <div className="lg:col-span-6 md:ml-[-180px]  relative flex justify-center items-center mt-12 lg:mt-0">
            <div className="relative w-full ">
              {/* MAIN STUDENT IMAGE FROM YOUR LINK */}
              <img
                src="https://cdn.ostello.co.in/f5c7cea9-8c2b-4160-a4af-5f3df332c19a.png"
                alt="Student"
                className="w-full h-auto object-cover student-mask"
              />
            </div>

            {/* FLOATING TRIAL CARD */}
            <div className="absolute top-0 right-0 w-full max-w-[380px] bg-white rounded-[20px] border border-slate-100 translate-y-[-5%] font-sans z-30 ">
              <div className="pb-5 relative">
                {/* Live Badge - Fixed positioning and visibility */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#F0FDF4] px-4 py-2 rounded-full w-fit shadow-sm border border-emerald-50 z-40">
                  <div className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
                  <span className="text-[11px] font-semibold text-slate-700 tracking-tight whitespace-nowrap">
                    {stats.liveSessions} students are learning live now
                  </span>
                </div>

                {/* Header Section with Top Padding to prevent overlap with floating badge */}
                <div className="pt-10 pb-5 px-5  flex justify-between rounded-t-[20px] items-start mb-5 bg-primary/20">
                  <div className="flex-1">
                    <p className="text-[11px] font-bold text-[#6366F1] uppercase tracking-[0.2em] mb-2">
                      Trial Class
                    </p>
                    <h2 className="text-[50px] leading-none font-black text-[#1A1A1A] tracking-tighter">
                      ₹{stats.trialPrice}
                    </h2>
                    <p className="text-[#1A1A1A] text-[13px] font-medium mt-3 tracking-wide">
                      {stats.sessionDuration}-min live 1:1 session
                    </p>
                  </div>

                  <div className="w-32 -mr-4 -mt-4">
                    <img
                      src="https://cdn.ostello.co.in/bad40689-4866-45c5-82b9-2305fa61b27d.png"
                      className="w-full drop-shadow-2xl opacity-90"
                      alt="3D Book"
                    />
                  </div>
                </div>

                {/* Steps Section */}
                <div className="space-y-4 mb-5 relative px-5 ">
                  <div className="absolute left-[35px] top-10 bottom-10 border-l border border-slate-200" />
                  <StepItem
                    num="1"
                    icon={<FaSearch className="text-indigo-600" size={14} />}
                    text="Choose class & subject"
                  />
                  <StepItem
                    num="2"
                    icon={
                      <FaPlay className="text-indigo-600 ml-0.5" size={12} />
                    }
                    text="Watch tutor intro & reviews"
                  />
                  <StepItem
                    num="3"
                    icon={
                      <FaCalendarAlt className="text-indigo-600" size={14} />
                    }
                    text="Book & join instantly"
                  />
                </div>

                {/* CTA Button */}
                <div className="px-5">
                  <button
                    onClick={() => {
                      // if (analytics)
                      //   logEvent(analytics, "hero_book_trial_click", {
                      //     value: 99.0,
                      //     currency: "INR",
                      //   });
                      // const now = new Date();

                      // // ✅ 2. Format the IST string once
                      // const istOptions = {
                      //   timeZone: "Asia/Kolkata",
                      //   day: "2-digit",
                      //   month: "2-digit",
                      //   year: "numeric",
                      //   hour: "2-digit",
                      //   minute: "2-digit",
                      //   second: "2-digit",
                      //   hour12: true,
                      // };

                      // const eventTimeIST = now.toLocaleString(
                      //   "en-IN",
                      //   istOptions,
                      // );
                      // const dateOnlyIST = now.toLocaleString("en-IN", {
                      //   timeZone: "Asia/Kolkata",
                      //   dateStyle: "medium",
                      // });
                      // const timeOnlyIST = now.toLocaleString("en-IN", {
                      //   timeZone: "Asia/Kolkata",
                      //   timeStyle: "medium",
                      // });
                      // Mixpanel.track("Button Clicked", {
                      //   Source: "Hero Section",
                      //   Amount: 99.0,

                      //   "Event Time": eventTimeIST,
                      //   Date: dateOnlyIST,
                      //   "Time Only": timeOnlyIST,

                      //   Time: now.toLocaleString("en-IN", istOptions),
                      // });

                      // if (isAuthenticated) {
                      //   if (isVerified)
                      window.location.hash = "educators";
                      //   else checkBalanceAndRecharge();
                      // } else setLoginPopUp(true);
                    }}
                    className="w-full bg-[#5D29D6]  py-4 rounded-2xl text-white font-bold text-base tracking-wide flex items-center justify-center gap-3 hover:bg-[#4c1db3] transition-all shadow-xl shadow-indigo-100 group"
                  >
                    Find Tutors
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Card Footer Stats */}
              <div className="bg-[#F8FAFC] px-10 py-4 flex justify-between items-center border-t border-slate-100 rounded-b-[20px]">
                <StatItem val={stats.tutorsCount} label="Tutors" />
                <div className="w-px h-10 bg-slate-200" />
                <StatItem val={stats.avgRating + "★"} label="Rating" />
                <div className="w-px h-10 bg-slate-200" />
                <StatItem val={stats.sessionsDone} label="Sessions Done" />
              </div>
            </div>
          </div>
        </div>

        {/* --- BOTTOM TRUST BAR --- */}
        <div className="md:mt-5 mt-[280px] grid grid-cols-1 md:grid-cols-5 gap-0 bg-[#F9FAFB]/80 p-2 rounded-[28px] border border-slate-100">
          <TrustItem
            icon={<ShieldCheck className="text-emerald-500" size={20} />}
            text="Verified & Experienced Tutors"
          />
          <TrustItem
            icon={<Target className="text-primary" size={20} />}
            text="Personalised 1:1 Attention"
          />
          <TrustItem
            icon={<FaAtom className="text-blue-500" size={20} />}
            text="Concept Clarity That Lasts"
          />
          <TrustItem
            icon={<MdChatBubbleOutline className="text-rose-500" size={20} />}
            text="Doubt Solving in Real-time"
          />
          <TrustItem
            icon={<Lock className="text-orange-400" size={20} />}
            text="Safe & Secure Learning"
          />
        </div>
      </div>

      <style jsx global>{`
        .student-mask {
          /* Standard Syntax */
          mask-image:
            linear-gradient(
              to bottom,
              transparent 0%,
              black 10%,
              black 90%,
              transparent 100%
            ),
            linear-gradient(
              to right,
              transparent 0%,
              black 10%,
              black 90%,
              transparent 100%
            );
          mask-composite: intersect;

          /* Webkit Syntax (Safari/Chrome support) */
          -webkit-mask-image:
            linear-gradient(
              to bottom,
              transparent 0%,
              black 10%,
              black 90%,
              transparent 100%
            ),
            linear-gradient(
              to right,
              transparent 0%,
              black 10%,
              black 90%,
              transparent 100%
            );
          -webkit-mask-composite: source-in; /* 'source-in' is the Webkit equivalent of 'intersect' */
        }
      `}</style>

      {loginPopUp && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-[110] backdrop-blur-sm"
          onClick={() => setLoginPopUp(false)}
        >
          <div className="p-4" onClick={(e) => e.stopPropagation()}>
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

// --- Sub-components for clean rendering ---

const FeatureItem = ({ icon, title, sub }) => (
  <div className="flex items-center gap-4">
    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl shadow-sm border border-slate-100">
      {icon}
    </div>
    <div>
      <p className="text-sm font-black text-[#1A1A1A] leading-tight">{title}</p>
      <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wide mt-0.5">
        {sub}
      </p>
    </div>
  </div>
);

const StepItem = ({ num, icon, text }) => (
  <div className="flex items-center gap-5 relative z-10">
    <div className="w-[34px] h-[34px] bg-[#EEF2FF] rounded-full flex items-center justify-center text-[13px] font-bold text-indigo-900 shadow-sm border border-white">
      {num}
    </div>
    <div className="w-10 h-10 bg-[#F5F3FF] rounded-2xl flex items-center justify-center border border-indigo-50">
      {icon}
    </div>
    <span className="text-[12px] font-semibold text-slate-700">{text}</span>
  </div>
);

const StatItem = ({ val, label }) => (
  <div className="text-center">
    <p className="text-[20px] font-black text-[#1A1A1A] leading-tight">{val}</p>
    <p className="text-[12px] font-bold text-slate-400 uppercase tracking-tighter mt-1">
      {label}
    </p>
  </div>
);

const TrustItem = ({ icon, text }) => (
  <div className="flex items-center gap-3 md:px-6 px-3 md:py-6 py-3 md:border-r last:border-0 border-slate-200/60">
    <div className="shrink-0">{icon}</div>
    <p className="text-[11px] font-black text-slate-600 leading-tight uppercase tracking-tight">
      {text}
    </p>
  </div>
);

export default HeroSection;
