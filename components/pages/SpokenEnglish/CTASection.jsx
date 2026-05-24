import axios from "axios";
import { cashfree } from "components/cashfree/utils";
import QuickLogin from "components/QuickLogin";
import { analytics, logEvent } from "lib/firebaseConfig";
import { Mixpanel } from "lib/mixpanel";
import { useState } from "react";
import { useSelector } from "react-redux";
import { authSelector } from "redux/slices/authSlice";
import { host, webhost } from "utils/constant";

export function CTASection() {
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
    <section className="bg-gray-100 px-6 md:px-12 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-black text-white px-8 md:px-16 py-12 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Glow */}
          <div className="absolute right-0 top-0 w-72 h-72 bg-primary opacity-30 blur-3xl" />

          {/* Text */}
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-[25px] font-bricolage   text-white font-bold leading-tight mb-4">
              Live 1-on-1 English practice that actually works.
              <br className="md:block hidden" />
              Start your first session for just{" "}
              <span className="text-primary"> ₹99.</span>{" "}
            </h2>

            <p className="text-gray-300">
              Join 1000+ students already speaking english.
            </p>
          </div>

          {/* Buttons */}
          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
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
              className="bg-primary hover:opacity-90 text-white px-6 py-3 rounded-full font-medium shadow-lg shadow-primary/30"
            >
              Book ₹99 Trial Now →
            </button>

            {/* <button
              onClick={() => {
                document
                  .getElementById("educators")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-white/30 text-white px-6 py-3 rounded-full font-medium hover:bg-white/10"
            >
              View All Educators
            </button> */}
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
