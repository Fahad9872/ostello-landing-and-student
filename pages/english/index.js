import React, { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";

// Static Imports (Critical for initial load / LCP)
import NavBar from "../../components/pages/HomeLanding/Header/Navbar";
import MetaHelmet from "../../components/MetaHelmet";
import HeroSection from "components/pages/SpokenEnglish/HeroSection";
import LogoCarousel from "components/pages/SpokenEnglish/LogoCarousel";
import { authSelector } from "redux/slices/authSlice";
import { host, webhost } from "utils/constant";
import { cashfree } from "components/cashfree/utils";
import QuickLogin from "components/QuickLogin";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";
import FAQSection from "../../components/pages/SpokenEnglish/FAQSection";
import EducatorsSection from "components/pages/SpokenEnglish/EducatorsSection";
import HowItWorks from "components/pages/SpokenEnglish/HowItWorks";
import LiveSessions from "components/pages/SpokenEnglish/LiveSessions";
import VideoStories from "components/pages/SpokenEnglish/VideoStories";
import StudentStories from "components/pages/SpokenEnglish/StudentStories";
import PricingSection from "components/pages/SpokenEnglish/PricingSection";
import { CTASection } from "components/pages/SpokenEnglish/CTASection";
import Footer from "components/layout/Footer";
// import HeroSection from "components/pages/Academics/HeroSection";

const MobileStickyBooking = ({ educator, onBook }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [loginPopUp, setLoginPopUp] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const { isAuthenticated } = useSelector(authSelector);

  useEffect(() => {
    const handleScroll = () => {
      // Logic: Show bar only after initial scroll to keep FCP clean
      setIsVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const run = async () => {
        try {
          const token = window.localStorage.getItem("ACCESS_TOKEN");
          const userRes = await axios.get(`${host}/users/student/own`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUserData(userRes?.data?.data);
          setIsVerified(userRes?.data?.data?.verified);
        } catch (e) {}
      };
      run();
    }
  }, [isAuthenticated]);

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

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 w-full pointer-events-none"
        >
          <div className="bg-white border-t border-slate-100 px-5 py-4 pb-6 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] rounded-t-[20px] pointer-events-auto">
            {/* <div className="mb-3 text-center">
              <h4 className="text-[#1a1a1a] font-black text-[17px] leading-tight">
                ₹99 Trial Session — Limited Slots
              </h4>
            </div> */}

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                if (analytics)
                  logEvent(analytics, "mobile_sticky_book_click", {
                    value: 99.0,
                    currency: "INR",
                  });
                const now = new Date();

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
                Mixpanel.track("Mobile Sticky Bar Clicked", {
                  Amount: 99.0,
                  "Event Time": eventTimeIST,
                  Date: dateOnlyIST,
                  "Time Only": timeOnlyIST,
                  Time: now.toLocaleString("en-IN", istOptions),
                });

                if (isAuthenticated) {
                  if (isVerified) window.location.hash = "educators";
                  else checkBalanceAndRecharge();
                } else {
                  setLoginPopUp(true);
                }
              }}
              // ✅ Updated styles to match reference image (Purple gradient/color and height)
              className="w-full bg-[#7047eb] text-white md:py-4 py-3 md:px-6 px-5 rounded-[20px] font-black text-[18px] shadow-[0_8px_20px_rgba(112,71,235,0.3)] flex items-center justify-center gap-2 transform-gpu"
            >
              {isVerified ? "Choose Educators" : "Try My First Session — ₹99"}
              <span className="text-xl">→</span>
            </motion.button>

            {/* ✅ Added Trust Badges UI to match image */}
            <div className="flex items-center justify-center gap-4 mt-3 opacity-60">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] md:text-[12px]">🔒</span>
                <span className="text-[8px] md:text-[10px] font-bold text-slate-600 uppercase tracking-tight">
                  Secure pay
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] md:text-[12px]">↩️</span>
                <span className="text-[8px] md:text-[10px] font-bold text-slate-600 uppercase tracking-tight">
                  No auto-renew
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] md:text-[12px] text-orange-500">
                  ⚡
                </span>
                <span className="text-[8px] md:text-[10px] font-bold text-slate-600 uppercase tracking-tight">
                  Instant confirm
                </span>
              </div>
            </div>
          </div>

          {loginPopUp && (
            <div
              className="fixed inset-0 bg-black/50 flex justify-center items-center z-[110] pointer-events-auto"
              onClick={() => setLoginPopUp(false)}
            >
              <div className="p-4" onClick={(e) => e.stopPropagation()}>
                <QuickLogin
                  onClose={() => setLoginPopUp(false)}
                  onLoginSuccess={async () => {
                    setLoginPopUp(false);
                    await checkBalanceAndRecharge();
                  }}
                />
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function SpokenEnglishPage({ meta }) {
  useEffect(() => {
    // Ensure we are on the client side
    if (typeof window !== "undefined" && window.fbq) {
      // 1. Initial PageView - This is what Meta counts as a "Landing Page View"
      window.fbq("track", "PageView");

      // 2. Custom Event for this specific landing page (Optional)
      window.fbq("trackCustom", "SpokenEnglishLandingLoaded");
    }
  }, []);
  return (
    <>
      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
      />
      <main className="overflow-x-hidden">
        <div className="md:max-w-[1440px] mx-auto min-h-[70px]">
          <NavBar />
          <HeroSection />
          {/* // <HeroSection /> */}
        </div>

        {/* <LogoCarousel /> */}
        <StatsSection />

        {/* Added dynamic placeholders with min-height to prevent Layout Shift */}
        <div className="min-h-[600px]">
          <EducatorsSection />
        </div>
        <div className="min-h-[400px]">
          <HowItWorks />
        </div>
        <div className="min-h-[500px]">
          <LiveSessions />
        </div>
        <div className="min-h-[600px]">
          <VideoStories />
        </div>
        <StudentStories />
        <PricingSection />
        <FAQSection />
        <CTASection />

        <div className="md:max-w-[1440px] mx-auto">
          <Footer />
        </div>
      </main>

      <MobileStickyBooking educator={{ trialPrice: "99" }} />
    </>
  );
}

export const getStaticProps = async () => {
  const meta = {
    title: "Spoken English Classes Online – Live 1-on-1 | Ostello",
    description:
      "Live 1-on-1 sessions with verified educators. Spoken English, Business English & interview prep. Start at ₹99 with 100% money-back guarantee.",
    link: "https://www.ostello.co.in/english",
    keywords: "Spoken English, Coaching, IELTS, TOEFL, interview prep",
  };
  return { props: { meta } };
};

const StatItem = ({ value, label, showBorder }) => (
  <div
    className={`md:py-10 py-5 flex flex-col items-center text-center px-2 ${
      showBorder ? "border-r border-white/10" : ""
    }`}
  >
    <h2 className="text-white md:text-[45px] text-[28px] font-black leading-none tracking-tighter tabular-nums">
      {value}
    </h2>
    <p className="text-white/70 md:text-xs text-[9px] font-bold uppercase mt-2 tracking-widest leading-normal">
      {label}
    </p>
  </div>
);

const StatsSection = () => {
  const stats = [
    {
      value: "5K+",
      label: (
        <>
          Live Sessions <br className="md:hidden block" />
          Conducted
        </>
      ),
    },
    {
      value: "1000+",
      label: (
        <>
          Happy <br className="md:hidden block" />
          Learners
        </>
      ),
    },
    {
      value: "4.9",
      label: (
        <>
          ⭐⭐⭐⭐⭐ <br className="md:hidden block" /> AVG Ratings
        </>
      ),
    },
  ];

  return (
    <section className="bg-primary md:min-h-[150px] flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 w-full">
        <div className="grid grid-cols-3 items-center justify-center">
          {stats.map((stat, idx) => (
            <StatItem
              key={idx}
              value={stat.value}
              label={stat.label}
              showBorder={idx !== stats.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
