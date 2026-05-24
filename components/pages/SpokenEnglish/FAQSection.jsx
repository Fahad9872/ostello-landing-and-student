import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaTimes } from "react-icons/fa";
import axios from "axios";
import { cashfree } from "components/cashfree/utils";
import QuickLogin from "components/QuickLogin";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";
import { useState } from "react";
import { useSelector } from "react-redux";
import { authSelector } from "redux/slices/authSlice";
import { host, webhost } from "utils/constant";

const FAQData = [
  {
    id: 1,
    question: "What exactly happens in the ₹99 trial session?",
    answer: `
Your educator starts with a quick conversation to understand your current level and goal — job interviews, daily confidence, client calls, or general fluency. Then comes 20 minutes of live speaking practice: you talk, your educator corrects your grammar, pronunciation, and word choice in real time. You won’t just be told what’s wrong — you’ll repeat, improve, and feel the difference within the session itself. It ends with a quick personalised feedback summary and a clear next step. 25 minutes. Real correction. Real progress.`,
  },
  {
    id: 2,
    question: "How is Ostello different from apps like Duolingo or YouTube?",
    answer: ` 
Duolingo teaches you vocabulary. YouTube teaches you grammar rules. Neither one makes you open your mouth and actually speak. Ostello puts you in a live 1-on-1 conversation with a real educator who corrects you the moment you make a mistake — the only way fluency actually develops. You can watch English videos for 3 years and still freeze in a real conversation. 25 minutes on Ostello moves you faster than months of passive learning.`,
  },
  {
    id: 3,
    question: "Can I choose my own educator?",
    answer: `
Yes — completely your choice. Browse educator profiles, watch their short preview videos, see their specialisation (daily fluency, corporate English, interview prep), check real student reviews, and pick the one you feel comfortable with. Comfort matters in speaking practice — if you’re nervous about your educator, you won’t speak freely. We want you to feel at ease from the first minute.`,
  },
  {
    id: 4,
    question: "Do I have to buy a package after the trial?",
    answer: `
No. The ₹99 trial is a one-time, standalone transaction — no auto-debit, no subscription that starts quietly, no pressure call asking you to upgrade. After the session, if you want to continue, your educator will suggest a plan based on your goal. You decide, on your own time. We don’t charge a single rupee without your action.`,
  },
  {
    id: 5,
    question: "I’m a complete beginner. Will I feel embarrassed?",
    answer: `
This is the most common thing we hear — and it disappears within the first 5 minutes of every trial. Our educators work with beginners every single day. They are trained to slow down, use Hindi to explain when needed, and make the session feel like a friendly chat, not an exam. Every fluent English speaker was once exactly where you are. The only embarrassing thing is waiting another year to start.`,
  },
  {
    id: 6,
    question: "How soon will I actually see improvement?",
    answer: `
You will feel a difference after your very first 25-minute session — not fluency yet, but a clear awareness of your specific mistakes and how to fix them. Most students notice real confidence after 3–5 sessions. Do 3 sessions per week and you’ll be speaking noticeably better in 4-5 weeks. The progress is fast because every minute is spent entirely on you — not shared with 30 other students in a class.`,
  },
  {
    id: 7,
    question: "Where do sessions happen? Do I need to download anything?",
    answer: `
Sessions happen entirely within Ostello — on our own platform, built specifically for live learning. On mobile, download the free Ostello app (Android & iOS, 4.8★). On laptop, just open your browser and go to ostello.co.in — no downloads needed. No Zoom, no Google Meet, no third-party tools. Everything — video, audio, chat, feedback — is built into Ostello itself. Your session link arrives on WhatsApp 30 minutes before. One tap and you’re live.`,
  },
  {
    id: 8,
    question:
      "What if I don’t like the session or the educator doesn’t show up?",
    answer:
      "Honest answer — it’s very unlikely. Every educator on Ostello is handpicked, trained, and consistently rated above 4.5 by real students. But if for any reason you’re not satisfied, we refund 100% of your ₹99 instantly into your Ostello wallet — no forms, no 7-day wait, no explaining yourself. Use that wallet balance to book a session with a different educator immediately. Zero money lost. Zero reason to hesitate.",
  },
];

const FAQSection = () => {
  // ✅ State is an array to allow multiple active items
  const [activeIds, setActiveIds] = useState([1]); // Default first one open

  const toggleFAQ = (id) => {
    if (activeIds.includes(id)) {
      // Remove ID if already present (close it)
      setActiveIds(activeIds.filter((activeId) => activeId !== id));
    } else {
      // Add ID to array (open it along with others)
      setActiveIds([...activeIds, id]);
    }
  };

  const [loginPopUp, setLoginPopUp] = useState(false);
  const handleLoginSuccess = async () => {
    setLoginPopUp(false);
    const isBalanceOk = await checkBalanceAndRecharge();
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

  return (
    <section className="max-w-7xl mx-auto px-6 bg-[#FDFDFD]  font-sans">
      <div className="">
        {/* Header Area */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-[2px] bg-primary"></div>
            <span className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">
              FAQ
            </span>
          </div>
          <h2 className="text-[30px] md:text-[45px] font-black leading-[1] mb-4">
            Got questions? <br />
            <span className="text-primary">Answered.</span>
          </h2>
          <p className="text-gray-500 text-[18px] mb-12">
            Everything you need to know before booking your ₹99 trial.
          </p>
        </div>

        {/* Dynamic FAQ List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {FAQData.map((faq) => {
            const isOpen = activeIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className={`transition-all duration-300 rounded-xl border-2 ${
                  isOpen
                    ? "border-primary bg-white shadow-xl shadow-orange-50"
                    : "border-slate-100 bg-white"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left outline-none"
                >
                  <span
                    className={`md:text-[16px]text-[14px] font-bold transition-colors ${isOpen ? "text-primary" : "text-slate-800"}`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`p-2 rounded-full transition-all duration-300 ${isOpen ? "bg-primary text-white rotate-180" : "bg-slate-50 text-slate-400"}`}
                  >
                    {isOpen ? <FaTimes size={12} /> : <FaPlus size={12} />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 text-slate-500 font-medium leading-relaxed text-[13px]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="my-16 mt-5 flex justify-center items-center">
          <button
            onClick={() => {
              if (typeof window !== "undefined") {
                // 1. Mixpanel Tracking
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
                  Action: "Initiate Trial Purchase",
                  Source: "Bottom CTA",
                  Amount: 99.0,
                  Currency: "INR",
                  Product: "Trial Class",

                  // ✅ Dynamic Indian Standard Time
                  "Event Time": eventTimeIST,
                  Date: dateOnlyIST,
                  "Time Only": timeOnlyIST,

                  Time: now.toLocaleString("en-IN", istOptions),
                });

                // 2. Meta (Facebook) Pixel
                if (window.fbq) {
                  window.fbq("track", "InitiateCheckout", {
                    value: 99.0,
                    currency: "INR",
                    content_name: "Bottom CTA Book Trial Click",
                  });
                }
              }

              // 3. Firebase Analytics
              if (analytics) {
                logEvent(analytics, "bottom_cta_book_click", {
                  value: 99.0,
                  currency: "INR",
                });
              }
              if (isAuthenticated) {
                document
                  .getElementById("educators")
                  ?.scrollIntoView({ behavior: "smooth" });
              } else {
                setLoginPopUp(true);
              }
            }}
            className="bg-primary text-white px-6 py-3 rounded-full font-black text-lg flex items-center gap-4  hover:scale-105 active:scale-95 transition-all"
          >
            Still unsure? Try it for ₹99
            <span className="px-2 py-1 bg-white/20 rounded-full flex items-start justify-center">
              →
            </span>
          </button>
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
};

export default FAQSection;
