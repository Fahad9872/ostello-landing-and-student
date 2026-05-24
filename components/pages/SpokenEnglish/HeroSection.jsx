import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Star,
  Lock,
  MessageSquare,
  MessageCircle,
  Briefcase,
  BarChart3,
  Users,
} from "lucide-react";
import { host, webhost } from "utils/constant";
import { cashfree } from "components/cashfree/utils";
import { authSelector } from "redux/slices/authSlice";
import { useSelector } from "react-redux";
import axios from "axios";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";
import heroImage from "assets/Pages/English/hero-section-image.png";
import { ShieldCheck, RotateCcw } from "lucide-react";
import Image from "next/image";
import dynamic from "next/dynamic";
const QuickLogin = dynamic(() => import("components/QuickLogin"), {
  ssr: false,
});
const PracticeSection = dynamic(() => import("./PracticeSection"), {
  ssr: false,
});

const companies = [
  {
    name: "Google",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  },
  {
    name: "Microsoft",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
  },
  {
    name: "Amazon",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    name: "ICICI Bank",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg",
  },
  {
    name: "Deloitte",
    url: "https://vectorseek.com/wp-content/uploads/2023/07/Of-Deloitte-Logo-Vector.svg-.png",
  },
  {
    name: "Indigo",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRexOjzKy-7h9YF0mlaVH-pM1MVN7W-2sMMJw&s",
  },
];

const features = [
  {
    icon: <ShieldCheck className="text-violet-600" size={24} />,
    title: "Verified Educators",
    desc: "Trained & background verified",
  },
  {
    icon: <Lock className="text-violet-600" size={24} />,
    title: "Safe & Secure",
    desc: "Your privacy is our priority",
  },
  {
    icon: <RotateCcw className="text-violet-600" size={24} />,
    title: "Flexible Scheduling",
    desc: "Learn at your convenience",
  },
];

const features1st = [
  {
    icon: <MessageCircle size={24} strokeWidth={2.5} />,
    title: "Spoken English",
  },
  {
    icon: <Briefcase size={24} strokeWidth={2.5} />,
    title: "Interview Preparation",
  },
  {
    icon: <BarChart3 size={24} strokeWidth={2.5} />,
    title: "Business English",
  },
  {
    icon: <Star size={24} strokeWidth={2.5} />,
    title: "Real-time Feedback",
  },
];
const HeroSection = () => {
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
    <section>
      <div className="relative w-full md:min-h-[600px] py-5 md:py-10 bg-white flex flex-col md:flex-row items-center justify-between overflow-hidden px-5">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-orange-100/30 blur-[150px] rounded-full -z-10 pointer-events-none" />

        <div className="md:w-[47%]  z-10 md:space-y-8 space-y-4">
          <div className="md:inline-flex hidden  items-center gap-2 bg-orange-50 border border-primary px-4 py-1.5 rounded-full">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-primary text-[11px] font-black uppercase tracking-widest">
              Sessions happening live right now
            </span>
          </div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 1, y: 0 }}
              className="text-[35px] md:text-[65px] leading-[1.1] font-black text-slate/90 tracking-tighter"
            >
              Speak English <br /> Confidently
              <span className="text-primary"> in 30 Days </span>
            </motion.h1>

            <p className="text-[20px] md:text-[30px] leading-[1.1] text-slate-700 tracking-tighter">
              Not Just Learn, Actually Speak.
            </p>
            <p className="text-slate-500 text-lg md:text-xl max-w-lg leading-relaxed font-medium">
              Practice daily with personal tutors in live 1:1 sessions.
              <br className="md:block hidden" /> No grammar overload. Just real
              conversation
            </p>
          </div>

          <div className="grid grid-cols-4 md:gap-y-10 md:gap-5 md:max-w-[420px] max-w-[380px] ml-[-20px]">
            {features1st.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center group"
              >
                {/* Icon Circle */}
                <div className="md:w-12 md:h-12 h-10 w-10  rounded-full bg-[#F5F3FF] flex items-center justify-center text-[#7C3AED] mb-4 transition-transform duration-300 group-hover:scale-110 shadow-sm border border-violet-50">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-slate-700  md:text-[12px] text-[10px]  leading-tight max-w-[60px] md:max-w-[80px]">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>

          <div className="">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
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
              className="bg-primary text-white md:px-8 px-6 py-3 md:py-4 w-fit rounded-md font-black md:text-lg flex items-center gap-3 shadow-xl shadow-primary/20 transition-all text-[15px] transform-gpu mb-5"
            >
              {isVerified
                ? "Choose Educator"
                : "Start your first session at ₹99"}
              <ArrowRight size={22} strokeWidth={3} />
            </motion.button>

            <div className="md:flex hidden   items-center gap-6 md:gap-8 bg-white ">
              {/* --- Rating Section --- */}
              <div className="flex items-center gap-3">
                {/* Circular Icon Baground */}
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#F5F3FF] flex items-center justify-center shrink-0">
                  <Star size={20} className="fill-[#FF9F43] text-[#FF9F43]" />
                </div>

                <div>
                  <p className="font-black text-[#1E293B] text-xl md:text-2xl leading-none">
                    4.9
                  </p>
                  <p className="text-[11px] md:text-xs text-slate-500 font-bold mt-1">
                    Avg. Rating
                  </p>
                </div>
              </div>

              {/* --- Vertical Divider --- */}
              <div className="h-10 w-px bg-slate-100" />

              {/* --- Students Section --- */}
              <div className="flex items-center gap-3 ">
                {/* Circular Icon Baground */}
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#F5F3FF] flex items-center justify-center shrink-0">
                  <Users
                    size={22}
                    className="text-[#7C3AED]"
                    strokeWidth={2.5}
                  />
                </div>

                <div>
                  <p className="font-black text-[#1E293B] text-xl md:text-2xl leading-none">
                    1000+
                  </p>
                  <p className="text-[11px] md:text-xs text-slate-500 font-bold mt-0.5 leading-tight">
                    Students <br />
                    <span className="text-slate-400 font-medium">
                      learning on Ostello
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:w-[53%] md:mt-0 mt-4 relative rounded-md    w-full h-[300px] sm:h-[400px] lg:h-[600px]">
          <Image
            src={heroImage}
            alt="Confident English Speaking with Ostello"
            /* 'fill' makes it dynamic to the parent container's width/height */
            fill
            /* 'priority' fixes Largest Contentful Paint (LCP) */
            priority
            /* 'sizes' helps the browser pick the smallest possible file size */
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 800px"
            /* 'object-contain' ensures the image isn't cropped weirdly */
            className="rounded-md md:w-[88%] ml-auto transition-opacity duration-500"
            /* 'quality' 75-80 is the sweet spot for file size vs clarity */
            quality={80}
          />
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
      </div>

      <PracticeSection />

      <div className="w-full max-w-7xl mx-auto px-5 md:py-8 pb-5 font-sans">
        {/* Top Company Section */}
        <div className="relative  border border-violet-200 rounded-[32px] px-6 py-10 md:mb-12 mb-5 bg-white shadow-sm">
          {/* Section Header with Lines */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white px-4">
            <div className="hidden md:block w-16 h-[1px] bg-violet-200"></div>
            <h2 className="text-[#7D23E0] font-black text-[8px] md:text-[12px] uppercase tracking-[0.2em] whitespace-nowrap w-full">
              Trusted by Learners Working at Top Companies
            </h2>
            <div className="hidden md:block w-16 h-[1px] bg-violet-200"></div>
          </div>

          {/* Company Logos Grid */}
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-8 mt-2 items-center justify-items-center opacity-80">
            {companies.map((company, index) => (
              <div
                key={index}
                className="relative h-6 md:h-8 w-full max-w-[120px]"
              >
                <Image
                  src={company.url}
                  alt={`${company.name} logo`}
                  fill
                  /* 'sizes' prevents the browser from loading a large image for a small logo */
                  sizes="(max-width: 768px) 33vw, 120px"
                  /* 'loading="lazy"' is fine here since this is below the main hero text */
                  loading="lazy"
                  /* 'object-contain' keeps the logo proportions perfect */
                  className="object-contain grayscale hover:grayscale-0 transition-all duration-300 cursor-default"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Features Section */}
        <div className="md:grid hidden grid-cols-1 md:grid-cols-3 max-w-[1000px] mx-auto gap-6 md:gap-4">
          {features.map((item, index) => (
            <div key={index} className="flex items-center gap-3 md:gap-4 group">
              {/* Icon Container - Reduced from w-14 to w-11 on mobile */}
              <div className="w-11 h-11 md:w-14 md:h-14 shrink-0 rounded-xl md:rounded-2xl bg-[#F5F3FF] flex items-center justify-center border border-violet-100 shadow-sm transition-transform group-hover:scale-105">
                {/* Responsive icon sizing logic: adjust size prop if your icon library supports it */}
                {React.cloneElement(item.icon)}
              </div>

              {/* Text Content */}
              <div className="flex flex-col">
                {/* Title - Reduced from 15px to 13px on mobile */}
                <h3 className="text-slate-800 font-bold text-[13px] md:text-[15px] leading-tight">
                  {item.title}
                </h3>
                {/* Description - Reduced from 13px to 11px on mobile */}
                <p className="text-slate-500 text-[11px] md:text-[13px] font-medium leading-tight md:leading-normal">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
