import {
  Star,
  Check,
  Trophy,
  Tag,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import QuickLogin from "components/QuickLogin";
import { useSelector } from "react-redux";
import { authSelector } from "redux/slices/authSlice";
import axios from "axios";
import { host, webhost } from "utils/constant";
import { useState } from "react";
import { cashfree } from "components/cashfree/utils";
import toast from "react-hot-toast";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";

export default function PricingSection() {
  const highlights = [
    {
      icon: <Trophy size={14} className="text-orange-400" />,
      text: "#1 Rated In India",
    },
    {
      icon: <Tag size={14} className="text-orange-400" />,
      text: "Lowest Trial Price",
    },
    {
      icon: <CheckCircle2 size={14} className="text-green-500" />,
      text: "Live 1-on-1",
    },
  ];

  const [loginPopUp, setLoginPopUp] = useState(false);
  const [pendingAmount, setPendingAmount] = useState(null);

  const handleLoginSuccess = async () => {
    setLoginPopUp(false);
    if (pendingAmount) {
      await checkBalanceAndRecharge(pendingAmount);
      setPendingAmount(null);
    }
  };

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

  const handlePlanClick = (amount) => {
    // --- META PIXEL ---
    if (typeof window !== "undefined") {
      if (window.fbq) {
        window.fbq("track", "InitiateCheckout", {
          value: Number(amount),
          currency: "INR",
          content_name:
            amount === 99 ? "Starter Trial Click" : "Pro Monthly Click",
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
      Mixpanel.track("Pricing Plan Clicked", {
        Amount: Number(amount),
        Currency: "INR",
        "Plan Type": amount === 99 ? "Starter Trial" : "Pro Monthly",
        Source: "Pricing Section",
        // ✅ Added Extra Date/Time fields for easier Mixpanel filtering
        "Event Time": eventTimeIST,
        Date: dateOnlyIST,
        "Time Only": timeOnlyIST,

        Time: now.toLocaleString("en-IN", istOptions),
      });
    }

    // --- FIREBASE ANALYTICS ---
    if (analytics) {
      logEvent(analytics, "pricing_plan_click", {
        value: Number(amount),
        currency: "INR",
        plan_type: amount === 99 ? "starter_trial" : "pro_monthly",
      });
    }
    if (isAuthenticated) {
      checkBalanceAndRecharge(amount);
    } else {
      setPendingAmount(amount);
      setLoginPopUp(true);
    }
  };

  return (
    <section className="bg-gray-100  py-10 px-6 md:px-12">
      <div className="">
        <div className="max-w-7xl mx-auto">
          {/* --- HEADER --- */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-[2px] bg-primary"></div>
              <span className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">
                Pricing
              </span>
            </div>
            <h2 className="text-[30px] md:text-[45px] font-black leading-[1] mb-4">
              India's <span className="text-primary">most affordable</span> live
              English coaching.
            </h2>
            <p className="text-gray-500 text-[18px] mb-12">
              Top-rated educators. Lowest prices. We compared so you don't have
              to.
            </p>
          </div>

          {/* --- DARK BOX (DYNAMIC) --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#111111] rounded-[40px] p-8 md:p-12 mb-10 shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-white text-2xl md:text-4xl font-black tracking-tight mb-4">
                Ostello is <span className="text-primary">30-50% cheaper</span>{" "}
                than every alternative — and rated higher.
              </h3>

              <p className="text-slate-500 font-bold text-sm md:text-base max-w-4xl mb-10 leading-relaxed">
                British Council charges ₹6000 + per month. And various
                competitor apps charge ₹4,000/month for the same live practice.
                Ostello starts at
                <span className="text-white ml-1">₹99</span>
              </p>

              {/* Badges Row */}
              <div className="flex flex-wrap gap-4">
                {highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2.5 rounded-full transition-colors hover:bg-white/10"
                  >
                    {item.icon}
                    <span className="text-white text-xs font-black uppercase tracking-wider">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle Background Glow */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/10 blur-[120px] rounded-full" />
          </motion.div>
        </div>

        {/* Pricing Cards */}
        {/* <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl md:p-8 p-6 border border-light-gray shadow-sm flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-3">
                  STARTER TRIAL
                </p>

                <h3 className="text-4xl font-bold mb-2">
                  ₹99{" "}
                  <span className="text-gray mb-6 text-[10px]">/1 session</span>
                </h3>

                <p className="text-gray-600 mb-6">
                  One full live session. See real progress before you commit to
                  anything.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    "1 live 1–on–1 session",
                    "Choose any verified educator",
                    "Personalized feedback report",
                    "Zero auto-renewal",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="text-green-500" size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handlePlanClick(99)}
                className="w-full border border-light-gray rounded-full py-3 font-medium hover:bg-gray-50 transition-all"
              >
                Start for ₹99
              </button>
            </div>

            <div className="relative bg-white rounded-3xl md:p-8 p-6 border-2 border-primary shadow-md flex flex-col justify-between">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-4 py-1 rounded-full flex items-center gap-1">
                <Star size={12} /> MOST POPULAR
              </div>

              <div>
                <p className="text-xs font-semibold text-primary mb-3">
                  PRO MONTHLY
                </p>

                <h3 className="text-4xl font-bold mb-2">
                  ₹1,999
                  <span className="text-gray mb-6 text-[10px]">/month</span>
                </h3>

                <p className="text-gray-600 mb-6">
                  The fastest, consistent track to fluency.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    "Same dedicated educator",
                    "Progress tracking dashboard",
                    "WhatsApp support between sessions",
                    "Monthly performance review",
                    "Cancel anytime",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="text-green-500" size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handlePlanClick(1999)}
                className="w-full bg-primary text-white rounded-full py-3 font-medium hover:opacity-90 shadow-lg shadow-orange-100 transition-all"
              >
                Get Started →
              </button>
            </div>
          </div>
        </div> */}

        <div className=" max-w-7xl mx-auto md:my-12 my-5">
          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-6 flex items-start justify-center gap-3 text-center md:text-left">
            <div className="bg-[#60A5FA] p-1 rounded-md shadow-sm">
              <ShieldCheck
                size={18}
                className="text-white"
                fill="currentColor"
              />
            </div>

            <p className="text-[10px] md:text-[13px] font-medium text-[#374151] leading-relaxed">
              <span className="text-[#10B981] font-black uppercase tracking-tight">
                100% Money-Back Guarantee
              </span>
              <span className="mx-2 text-[#9CA3AF]">—</span>
              If you're not satisfied after your trial session, we refund every
              rupee. No questions asked.
            </p>
          </div>
        </div>
      </div>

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
}
