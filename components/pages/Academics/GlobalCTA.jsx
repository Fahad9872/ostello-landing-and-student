import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaCheck, FaLock } from "react-icons/fa";
import QuickLogin from "components/QuickLogin";
import { Mixpanel } from "lib/mixpanel";
import { analytics, logEvent } from "lib/firebaseConfig";
import axios from "axios";
import { host, webhost } from "utils/constant";
import { cashfree } from "components/cashfree/utils";
import { useSelector } from "react-redux";
import { authSelector } from "redux/slices/authSlice";

const GlobalCTA = () => {
  const countries = [
    { name: "India", flag: "🇮🇳" },
    { name: "USA", flag: "🇺🇸" },
    { name: "UK", flag: "🇬🇧" },
    { name: "UAE", flag: "🇦🇪" },
    { name: "Singapore", flag: "🇸🇬" },
    { name: "Australia", flag: "🇦🇺" },
    { name: "Canada", flag: "🇨🇦" },
    { name: "NZ", flag: "🇳🇿" },
    { name: "Bahrain", flag: "🇧🇭" },
    { name: "Qatar", flag: "🇶🇦" },
    { name: "South Africa", flag: "🇿🇦" },
    { name: "Germany", flag: "🇩🇪" },
    { name: "Netherlands", flag: "🇳🇱" },
    { name: "Sweden", flag: "🇸🇪" },
  ];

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
    <section className="w-full font-sans">
      {/* --- DARK GLOBAL STATS HEADER --- */}
      <div className="bg-[#1A1A1A] py-12 md:py-20 px-6 text-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 md:gap-12">
          <div className="max-w-2xl text-left">
            <p className="text-primary text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] mb-4">
              Trusted Worldwide
            </p>
            <h2 className="text-3xl md:text-5xl text-white font-serif leading-tight">
              Students in 14 countries learn Science & Maths on Ostello
            </h2>
          </div>

          <div className="flex flex-wrap md:flex-nowrap gap-8 md:gap-12">
            <StatBlock value="8K+" label="Sessions Done" />
            <div className="hidden md:block w-[1px] h-12 bg-gray-800" />
            <StatBlock value="200+" label="Tutors" />
            <div className="hidden md:block w-[1px] h-12 bg-gray-800" />
            <StatBlock value="4.8★" label="Avg Rating" />
          </div>
        </div>

        {/* Country Pills */}
        <div className="max-w-7xl mx-auto mt-10 md:mt-12 flex flex-wrap gap-2 md:gap-3">
          <span className="text-gray-500 text-[10px] md:text-[11px] font-bold mr-1 md:mr-2 uppercase self-center w-full md:w-auto mb-2 md:mb-0">
            Students from:
          </span>
          {countries.map((c) => (
            <div
              key={c.name}
              className="bg-[#2A2A2A] border border-gray-800 px-2.5 md:px-3 py-1.5 rounded-lg flex items-center gap-2 text-[11px] md:text-[12px] font-bold whitespace-nowrap"
            >
              <span>{c.flag}</span> {c.name}
            </div>
          ))}
        </div>
      </div>

      {/* --- SPLIT CTA SECTION --- */}
      <div className="bg-[#FCF8F4] py-12 md:py-20 px-4 md:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 rounded-[32px] md:rounded-[48px] overflow-hidden shadow-2xl border border-white">
          {/* Left Dark Card */}
          <div className="bg-[#1A1A1A] p-5 md:p-12 lg:p-20 relative overflow-hidden flex flex-col justify-center">
            {/* Decorative Icon - Hidden on very small screens to save space */}
            {/* <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 text-[150px] md:text-[300px] pointer-events-none">
              ⚛️
            </div> */}

            <p className="text-primary text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] mb-4 md:mb-6 relative z-10">
              Where learning goes live
            </p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6 md:mb-10 relative z-10">
              The tutor who finally makes it{" "}
              <span className="text-primary italic font-serif font-medium">
                click
              </span>{" "}
              — is here.
            </h2>
            <p className="text-white font-bold mb-8 relative z-10 text-sm md:text-base">
              Physics. Chemistry. Biology. Maths.{" "}
              <br className="hidden md:block" />
              Live. 1-on-1. 40 minutes. No fluff.
            </p>

            <div className="flex flex-wrap gap-2 md:gap-3 relative z-10">
              <SubjectTag label="Physics" icon="⚛️" />
              <SubjectTag label="Chemistry" icon="🧪" />
              <SubjectTag label="Biology" icon="🧬" />
              <SubjectTag label="Maths" icon="📐" />
            </div>
          </div>

          {/* Right Light Card */}
          <div className="bg-[#FFF5F2] p-5 md:p-12 lg:p-20 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10">
            <p className="text-primary text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] mb-4 md:mb-6">
              Start for ₹99 — Anywhere in the world
            </p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#1A1A1A] font-serif leading-tight mb-8 md:mb-12">
              One trial session. <br />
              Zero commitment. <br />
              Full 40 minutes.
            </h2>

            <div className="space-y-4 md:space-y-6 mb-10 md:mb-12">
              <CheckItem
                title="Browse 200+ verified Science & Maths tutors"
                sub="All boards — CBSE, ICSE, IB, IGCSE"
              />
              <CheckItem
                title="Watch their intro video — free, no sign-up"
                sub="See their style before paying"
              />
              <CheckItem
                title="Book a 40-min live 1:1 session for ₹99"
                sub="On phone, tablet, or laptop globally"
              />
              <CheckItem
                title="Loved it? Enroll. Didn't? Switch or refund."
                sub="No lock-in. Your call, every time."
              />
            </div>

            <motion.button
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
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-primary text-white py-4 md:py-5 px-4 md:px-8 rounded-xl md:rounded-2xl font-black text-xs md:text-lg flex items-center justify-center gap-3 shadow-xl shadow-orange-100 mb-6 w-full md:w-fit"
            >
              Browse Tutors & Book Trial — ₹99 <FaArrowRight />
            </motion.button>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 md:gap-6 text-[10px] md:text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
              <div className="flex items-center gap-2">
                <FaLock className="text-orange-300" /> Secured by Razorpay
              </div>
              <div className="hidden sm:block text-gray-300">|</div>
            </div>
          </div>
        </div>
      </div>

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

// --- HELPER SUB-COMPONENTS ---

const StatBlock = ({ value, label }) => (
  <div className="text-left md:text-center min-w-[100px]">
    <p className="text-3xl md:text-4xl font-black">{value}</p>
    <p className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1 md:mt-2">
      {label}
    </p>
  </div>
);

const SubjectTag = ({ label, icon }) => (
  <div className="bg-white/10 hover:bg-white/20 border border-white/10 px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl flex items-center gap-2 text-white text-[10px] md:text-xs font-black transition-all cursor-default">
    <span>{icon}</span> {label}
  </div>
);

const CheckItem = ({ title, sub }) => (
  <div className="flex items-start gap-3 md:gap-4">
    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center border border-emerald-100 shrink-0 mt-0.5 md:mt-1">
      <FaCheck size={8} className="md:size-2.5" />
    </div>
    <div>
      <h4 className="font-black text-slate-800 text-sm md:text-[15px] leading-tight">
        {title}
      </h4>
      <p className="text-[11px] md:text-[12px] text-slate-400 font-bold mt-0.5">
        {sub}
      </p>
    </div>
  </div>
);

export default GlobalCTA;
