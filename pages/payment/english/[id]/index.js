import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import axios from "axios";
import toast from "react-hot-toast";
import {
  Check,
  AlertCircle,
  Calendar,
  Clock,
  Smartphone,
  ChevronRight,
  Mail,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Star,
  XCircle,
} from "lucide-react";
import LoadingSpinner from "../../../../components/layout/LoadingSpinner";
import Footer from "../../../../components/layout/Footer";
import Navbar from "../../../../components/pages/HomeLanding/Header/Navbar";
import { host, webhost } from "../../../../utils/constant";
import { analytics, logEvent } from "lib/firebaseConfig";
import { cashfree } from "components/cashfree/utils";
import { Mixpanel } from "lib/mixpanel";
import dynamic from "next/dynamic";
import "react-phone-number-input/style.css";
import { AiOutlineReload } from "react-icons/ai";

const PhoneInput = dynamic(() => import("react-phone-number-input"), {
  ssr: false,
});

const PaymentStatus = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);

  // Data States
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  // Educator & Slots States (from EducatorsSection)
  const [educatorsList, setEducatorsList] = useState([]);
  const [selectedEdu, setSelectedEdu] = useState(null);
  const [slotsData, setSlotsData] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [activeDateIndex, setActiveDateIndex] = useState(0);
  const [selectedSlotIds, setSelectedSlotIds] = useState([]);
  const [isBooking, setIsBooking] = useState(false);

  // Inside PaymentStatus component:
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryValue, setCountryValue] = useState("+91");

  // Set the initial phone number from localStorage once component mounts
  useEffect(() => {
    const savedPhone = window.localStorage.getItem("OWNER_PHONE");
    if (savedPhone) {
      // Assuming savedPhone is just the 10 digits
      setPhoneNumber(savedPhone.replace("+91", ""));
    }
  }, []);

  const handlePhoneNumber = (e) => {
    const val = e.target.value.replace(/\D/g, "");
    if (val.length) {
      setPhoneNumber(val);
    }
  };

  const steps = [
    { id: 1, label: "Done" },
    { id: 2, label: "Verify" },
    { id: 3, label: "Educator" },
    { id: 4, label: "Book" },
  ];

  const getAuthHeader = () => ({
    headers: {
      Authorization: `Bearer ${window.localStorage.getItem("ACCESS_TOKEN")}`,
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });

  // --- Mapper for Educator Data ---
  const mapEduData = (edu, idx) => {
    const colors = [
      "bg-gradient-to-br from-indigo-400 to-indigo-600",
      "bg-gradient-to-br from-red-400 to-red-600",
      "bg-gradient-to-br from-emerald-400 to-emerald-600",
      "bg-gradient-to-br from-amber-400 to-amber-600",
    ];

    return {
      ...edu,
      displayName: edu.name || "Expert",
      // Format skill name: "spoken_english" -> "Spoken English"
      displayRole:
        edu.skill_institute_details?.skill_name?.[0]?.replace("_", " ") ||
        "English Expert",
      displayRating: parseFloat(edu.ostelloAverageRating || 0).toFixed(1),
      displayReviewCount: edu.live_sessions_count || 0,
      displayTags: edu.expertise || [], // Pulls from the "expertise" array in JSON
      profileImg: edu.avatar?.[0]?.url || null,
      yoe: edu.yoe || "0",
      bgColor: colors[idx % colors.length],
    };
  };

  const [userData, setUserData] = useState(null);

  // --- Initial Payment & Status Check ---
  useEffect(() => {
    if (!router.isReady) return;

    const run = async () => {
      const { id: orderId, courseId } = router.query;
      if (!orderId) {
        setIsLoading(false);
        return;
      }

      try {
        const { data } = await axios.get(
          `${host}/payments/order/cashfree/status/${orderId}`,
          getAuthHeader(),
        );
        setPaymentStatus(data);

        const userRes = await axios.get(
          `${host}/users/student/own`,
          getAuthHeader(),
        );
        setUserData(userRes?.data?.data);
        setIsVerified(userRes?.data?.data?.verified);

        const isPaid =
          data.message === "Payment Successful" ||
          data?.data?.order_status === "PAID" ||
          data?.status === "SUCCESS";
        const isPending =
          data?.status === 205 || data.message === "Payment Pending";
        const isFailed =
          data?.data?.order_status === "FAILED" || data?.status === "FAILED";

        if (isPaid) {
          // --- NEW LOCALSTORAGE LOGIC ---
          // Check if this specific orderId has already been processed for analytics
          const hasTracked = localStorage.getItem(`tracked_${orderId}`);

          if (!hasTracked) {
            const numericValue = Number(data?.data?.order?.order_amount || 0);
            const txId = String(data?.data?.order?.order_id || orderId || "");

            // 1. Google Ads Conversion
            if (typeof window !== "undefined" && window.gtag) {
              window.gtag("event", "conversion", {
                send_to: "AW-11178974044/kdOwCNzygZMcENy2xtIp",
                value: numericValue,
                currency: "INR",
                transaction_id: txId,
              });
            }

            // 2. Firebase Analytics
            if (analytics) {
              logEvent(analytics, "purchase", {
                transaction_id: txId,
                value: numericValue,
                currency: "INR",
                items: [
                  {
                    item_id: "spoken_english_99",
                    item_name: "Trial Session",
                    price: numericValue,
                    quantity: 1,
                  },
                ],
              });
            }

            // 3. Mixpanel
            if (typeof window !== "undefined") {
              if (userRes?.data?.data?.id) {
                Mixpanel.identify(userRes.data.data.id);
              }

              // Helper to get Domain from Referrer
              const referrer =
                typeof document !== "undefined" ? document.referrer : "";
              const referrerDomain = referrer
                ? new URL(referrer).hostname
                : "Direct";

              Mixpanel.people.set({
                $name: userRes?.data?.data?.name || "English Student",
                $phone: phoneNumber || userRes?.data?.data?.phonenumber,
                $email: userRes?.data?.data?.email,
                "Last Purchase Date": new Date().toLocaleString("en-IN", {
                  timeZone: "Asia/Kolkata",
                  hour12: true,
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                }),
                // ✅ DYNAMIC REFERRER DATA
                "Initial Referrer": referrer || "$direct",
                "Initial Referring Domain": referrerDomain,

                // ✅ DYNAMIC EVENT SIZE (Calculated based on current data object size)
                "Event Size": JSON.stringify(userRes?.data?.data || {}).length,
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

              // 3. Track the Purchase event with details
              // 1. Capture dynamic navigation data
              const currentUrl =
                typeof window !== "undefined" ? window.location.href : "";

              Mixpanel.track("purchase", {
                "Transaction ID": txId,
                Amount: numericValue,
                Currency: "INR",
                "Product Name": "Trial Class",

                // ✅ Dynamic Traffic Source Info
                "Current URL": currentUrl,
                "Initial Referrer": referrer || "$direct",
                "Initial Referring Domain": referrerDomain,

                // ✅ Added Extra Date/Time fields for easier Mixpanel filtering
                "Event Time": eventTimeIST,
                Date: dateOnlyIST,
                "Time Only": timeOnlyIST,
                Time: now.toLocaleString("en-IN", istOptions),

                // ✅ User Session Info
                "Screen Width":
                  typeof window !== "undefined" ? window.screen.width : 0,
                "Screen Height":
                  typeof window !== "undefined" ? window.screen.height : 0,
              });

              Mixpanel.people.track_charge(numericValue);
            }

            // --- MARK AS TRACKED ---
            // Save to localStorage so if they refresh, this block won't run again
            localStorage.setItem(`tracked_${orderId}`, "true");
          }
        } else if (isPending) {
          setCurrentStep(0);
        } else if (isFailed) {
          setCurrentStep(-1);
        }
      } catch (error) {
        console.error("Status Error:", error);
        setCurrentStep(-1);
      } finally {
        setIsLoading(false);
      }
    };
    run();
  }, [router.isReady, router.query.id]); // Cleaned up dependencies

  useEffect(() => {
    const targetPage = "/english";

    // 1. Desktop/PC Fix: This pushes a state that the browser is forced to recognize.
    // We add a unique 'id' to ensure the browser sees it as a new navigation entry.
    const forceHistoryTrap = () => {
      window.history.pushState({ id: "trap" }, "", window.location.href);
      window.history.pushState({ id: "trap2" }, "", window.location.href);
    };

    forceHistoryTrap();

    // 2. Handle the "Back" event (Works on PC and Android)
    const handlePopState = (event) => {
      // Logic: No matter where they try to go back to, we swap the current entry with /english
      window.location.replace(targetPage);
    };

    // 3. iPhone/Safari Swipe Fix:
    // Detects physical swipe gestures which often bypass popstate
    let touchStartX = 0;
    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
    };
    const handleTouchEnd = (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      if (touchEndX - touchStartX > 100) {
        // Right swipe
        window.location.replace(targetPage);
      }
    };

    // 4. Listeners
    window.addEventListener("popstate", handlePopState);
    document.addEventListener("touchstart", handleTouchStart);
    document.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  const sendOTP = async () => {
    // if (phoneNumber.length !== 10) {
    //   return toast.error("Please enter a valid 10-digit number");
    // }

    const fullNumber = `${phoneNumber}`;
    // toast.loading("Sending OTP...");

    try {
      await axios.get(`${host}/auth/otp/generate?phonenumber=${fullNumber}`);
      // Update localStorage so verification step knows which number to use
      // window.localStorage.setItem("OWNER_PHONE", phoneNumber);
      setCurrentStep(2);
      toast.dismiss();
      toast.success("OTP Sent!");
    } catch (e) {
      toast.dismiss();
      toast.error("Failed to send OTP");
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length < 4) return toast.error("Enter valid OTP");
    setIsVerifying(true);
    const token = window.localStorage.getItem("ACCESS_TOKEN");
    const config = {
      headers: { Authorization: `Bearer ${token}` },
    };
    try {
      const fullNumber = `${phoneNumber}`;
      // toast.loading("Sending OTP...");
      await axios.patch(
        `${host}/users/student/verify`,
        {
          phonenumber: Number(fullNumber),
          otp: otp,
        },
        config,
      );
      window.localStorage.setItem("OWNER_PHONE", fullNumber);
      // Redirect to /english and automatically scroll to #educators
      router.push("/english#educators");
      setIsVerified(true);
      toast.success("Verified!");
      fetchEducators();
    } catch (e) {
      toast.error("Invalid OTP");
    } finally {
      setIsVerifying(false);
    }
  };

  // --- Step 3: Fetch Educators ---
  const fetchEducators = async () => {
    setCurrentStep(3);
    setIsLoading(true);
    try {
      const url = `${host}/institute/goalBased/public?student_goal=%7B%22skill_name%22%3A%20%22spoken_english%22%2C%22skill_domain%22%3A%20%22language%22%2C%22primary_spoken_language%22%3A%20%22bengali%22%7D&order_by=score&order=DESC`;
      const { data } = await axios.get(url);
      const list = (data?.data || []).map((item, idx) => mapEduData(item, idx));
      setEducatorsList(list);
    } catch (e) {
      toast.error("Error loading tutors");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Step 4: Fetch Slots ---
  const fetchSlots = async (edu) => {
    setSelectedEdu(edu);
    setLoadingSlots(true);
    setCurrentStep(4);
    try {
      const url = `${host}/livestream-sessions/slots?institute_id=${edu.id}&n_days=3&status=available&interaction_type=video_session`;
      const { data } = await axios.get(url, getAuthHeader());
      setSlotsData(data?.data || []);
    } catch (e) {
      toast.error("Error fetching slots");
    } finally {
      setLoadingSlots(false);
    }
  };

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

  const handleConfirmBooking = async () => {
    if (selectedSlotIds.length === 0) return;
    setIsBooking(true);
    try {
      const isBalanceOk = await checkBalanceAndRecharge();
      if (!isBalanceOk) {
        setIsBooking(false);
        return;
      }
      const { data } = await axios.post(
        `${host}/payments/order/bookSlots/cashfree`,
        {
          slot_ids: selectedSlotIds,
          interaction_type: "video_session",
          use_wallet_balance: true,
        },
        getAuthHeader(),
      );

      if (data?.data?.cashfree_order === null) {
        setCurrentStep(5);

        // --- META PIXEL PURCHASE ---
        if (typeof window !== "undefined" && window.fbq) {
          window.fbq("track", "Slot Session Booked", {
            value: 99.0,
            currency: "INR",
            content_name: "Slot Session Booked Successfully",
          });
        }

        // --- MIXPANEL PURCHASE & REVENUE ---
        if (typeof window !== "undefined") {
          // 1. Track the event for your funnel reports
          // 1. Capture dynamic context
          const currentUrl =
            typeof window !== "undefined" ? window.location.href : "";
          const referrer =
            typeof document !== "undefined" ? document.referrer : "";
          const referrerDomain = referrer
            ? new URL(referrer).hostname
            : "Direct";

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

          Mixpanel.track("Slot Session Booked", {
            "Educator Name": selectedEdu?.name,
            Amount: 99.0,
            Currency: "INR",
            Status: "Success",
            "User Name": userData?.name,
            "Phone Number": phoneNumber,

            // ✅ Indian Standard Time (Dynamic)
            "Event Time": new Date().toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata",
              hour12: true,
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
            // ✅ Added Extra Date/Time fields for easier Mixpanel filtering

            Date: dateOnlyIST,
            "Time Only": timeOnlyIST,

            Time: now.toLocaleString("en-IN", istOptions),
            // ✅ Dynamic URL & Referrer
            "Current URL": currentUrl,
            "Initial Referrer": referrer || "$direct",
            "Initial Referring Domain": referrerDomain,

            // ✅ Device Info (Dynamic)
            "Screen Width":
              typeof window !== "undefined" ? window.screen.width : 0,
            "Screen Height":
              typeof window !== "undefined" ? window.screen.height : 0,
          });

          // 2. Track the actual revenue to the User Profile (LTV)
          // This will show up in the "Users" tab as total money spent
          Mixpanel.people.track_charge(99.0);
        }

        // --- FIREBASE ANALYTICS ---
        if (analytics) {
          logEvent(analytics, "slot_session_booked_success", {
            educator_name: selectedEdu?.name,
            value: 99.0,
            currency: "INR", // Required for revenue calculation
          });
        }
        toast.success("Booking Confirmed!");
      } else if (data?.data?.cashfree_order?.payment_session_id) {
        cashfree.checkout({
          paymentSessionId: data.data.cashfree_order.payment_session_id,
          returnUrl: `${webhost}/payment/english/${data.data.cashfree_order.order_id}`,
        });
      }
    } catch (e) {
      toast.error("Booking failed");
    } finally {
      setIsBooking(false);
    }
  };

  const [timeLeft, setTimeLeft] = useState(30);

  // Timer Countdown Logic
  useEffect(() => {
    if (currentStep === 2 && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, currentStep]);

  // Updated sendOTP to reset timer
  const handleResendOTP = async () => {
    if (timeLeft > 0) return;
    await sendOTP();
    setTimeLeft(30); // Reset timer to 30s
  };

  // --- UI Components ---
  const StepHeader = () => (
    <div className="w-full max-w-xl mx-auto mb-12 px-4 mt-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 z-10
                  ${currentStep > step.id ? "bg-[#10a353] text-white" : currentStep === step.id ? "bg-[#7c3aed] text-white ring-[6px] ring-[#7c3aed]/10" : "bg-[#e5e7eb] text-[#9ca3af]"}`}
              >
                {currentStep > step.id ? (
                  <Check size={18} strokeWidth={4} />
                ) : (
                  step.id
                )}
              </div>
              <span
                className={`absolute -bottom-7 text-[11px] font-bold whitespace-nowrap ${currentStep === step.id ? "text-[#7c3aed]" : "text-[#6b7280]"}`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-grow h-[3px] mx-[-2px] transition-all duration-500 ${currentStep > step.id ? "bg-[#10a353]" : "bg-[#e5e7eb]"}`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 font-jakarta">
      <Navbar />
      <Head>
        {/* <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-11178974044"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-11178974044');`,
          }}
        /> */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-11178974044"
        ></script>
        {/* <script
          dangerouslySetInnerHTML={{
            __html: `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'AW-11178974044');

        // Dynamic Purchase Event
        gtag('event', 'conversion', {
            'send_to': 'AW-11178974044/kdOwCNzygZMcENy2xtIp',
            'value': ${paymentStatus?.amount || paymentStatus?.data?.order_amount || 0.0},
            'currency': 'INR',
            'transaction_id': '${paymentStatus?.data?.order_id || router.query.id || ""}'
        });
      `,
          }}
        /> */}
      </Head>

      <div className="max-w-4xl mx-auto  px-4">
        <StepHeader />

        <div className="flex justify-center transition-all duration-500">
          {/* STEP 1: DONE */}
          {/* STEP 1: Payment Success (Receipt) - Dynamic */}

          {currentStep === -1 && (
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-10 border border-slate-100 text-center animate-in fade-in zoom-in">
              <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <XCircle size={44} strokeWidth={2.5} />
              </div>
              <h2 className="text-[24px] font-black text-slate-900 leading-tight">
                Payment Failed
              </h2>
              <p className="text-slate-500 text-sm mt-3 font-medium px-4">
                Something went wrong with your transaction. Any amount deducted
                will be refunded automatically.
              </p>

              <div className="mt-8 space-y-3">
                <button
                  onClick={async () => {
                    try {
                      const token = window.localStorage.getItem("ACCESS_TOKEN");
                      const authHeader = {
                        headers: { Authorization: `Bearer ${token}` },
                      };
                      gtag(
                        "get",
                        "G-XWFRJTQR3Z",
                        "client_id",
                        async function (clientId) {
                          console.log(clientId);
                          const referrer =
                            typeof document !== "undefined"
                              ? document.referrer
                              : "";
                          const referrerDomain = referrer
                            ? new URL(referrer).hostname
                            : "Direct";
                          const { data: orderData } = await axios.post(
                            `${host}/payments/order/studentWalletRecharge/cashfree`,
                            {
                              amount: 99,
                              client_id: clientId,
                              referrer_link: referrerDomain,
                            },
                            authHeader,
                          );
                          const sessionId =
                            orderData?.payment_details?.payment_session_id;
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
                        },
                      );
                    } catch (error) {
                      console.error("Payment Redirection Error:", error);
                      toast.error("Wallet check failed");
                      return false;
                    }
                  }}
                  className="w-full bg-[#7c3aed] text-white py-4 rounded-xl font-black text-sm uppercase shadow-xl hover:bg-[#6d28d9] transition-all"
                >
                  Try Again With ₹99
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="w-full bg-white border border-slate-200 text-slate-500 py-4 rounded-xl font-black text-sm uppercase hover:bg-slate-50 transition-all"
                >
                  Back to Home
                </button>
              </div>
            </div>
          )}

          {/* STEP 0: PENDING UI */}
          {currentStep === 0 && (
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 border border-slate-100 text-center animate-in fade-in zoom-in">
              <div className="w-20 h-20 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Clock size={40} className="animate-pulse" />
              </div>
              <h2 className="text-[22px] font-black text-slate-900 leading-tight">
                Payment Pending...
              </h2>
              <p className="text-slate-500 text-sm mt-3 font-medium">
                We're waiting for payment confirmation.
              </p>
              <button
                onClick={async () => {
                  try {
                    const token = window.localStorage.getItem("ACCESS_TOKEN");
                    const authHeader = {
                      headers: { Authorization: `Bearer ${token}` },
                    };
                    gtag(
                      "get",
                      "G-XWFRJTQR3Z",
                      "client_id",
                      async function (clientId) {
                        console.log(clientId);
                        const referrer =
                          typeof document !== "undefined"
                            ? document.referrer
                            : "";
                        const referrerDomain = referrer
                          ? new URL(referrer).hostname
                          : "Direct";
                        const { data: orderData } = await axios.post(
                          `${host}/payments/order/studentWalletRecharge/cashfree`,
                          {
                            amount: 99,
                            client_id: clientId,
                            referrer_link: referrerDomain,
                          },
                          authHeader,
                        );
                        const sessionId =
                          orderData?.payment_details?.payment_session_id;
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
                      },
                    );
                  } catch (error) {
                    console.error("Payment Redirection Error:", error);
                    toast.error("Wallet check failed");
                    return false;
                  }
                }}
                className="w-full bg-[#7c3aed] mt-3 text-white py-4 rounded-xl font-black text-sm uppercase shadow-xl hover:bg-[#6d28d9] transition-all"
              >
                Try Again With ₹99
              </button>
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-black mt-3 text-sm uppercase flex items-center justify-center gap-2 hover:bg-black transition-all"
              >
                <AiOutlineReload size={18} /> Refresh Status
              </button>
            </div>
          )}
          {currentStep === 1 && (
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 border border-slate-100 animate-in fade-in zoom-in duration-300">
              <div className="text-center">
                <div className="w-20 h-20 bg-[#eefdf3] text-[#10a353] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={40} strokeWidth={3} />
                </div>
                <h2 className="text-[22px] font-black text-slate-900 leading-tight">
                  Payment Successful! 🎉
                </h2>
                <p className="text-slate-500 text-[14px] font-medium mt-2">
                  Your ₹
                  {paymentStatus?.amount ||
                    paymentStatus?.data?.order_amount ||
                    "99"}{" "}
                  has been received.
                  <br /> Check your email & WhatsApp.
                </p>

                <div className="flex gap-2 justify-center mt-6">
                  <div className="flex items-center gap-1.5 bg-[#eef4ff] text-[#3b82f6] px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider">
                    <Mail size={14} /> Email sent
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#eefdf3] text-[#10a353] px-4 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider">
                    <Smartphone size={14} /> WhatsApp sent
                  </div>
                </div>

                <div className="mt-8 bg-white border-2 border-slate-50 rounded-3xl overflow-hidden shadow-sm">
                  <div className="bg-[#7c3aed] p-4 flex justify-between items-center text-white">
                    <span className="text-[11px] font-black uppercase tracking-widest">
                      Payment Receipt
                    </span>
                    <span className="text-[11px] font-bold opacity-80">
                      #
                      {paymentStatus?.data?.order_id?.slice(-7) ||
                        router.query.id?.slice(-7) ||
                        "OST5639"}
                    </span>
                  </div>
                  <div className="p-5 space-y-4 text-left">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400 font-bold uppercase text-[10px]">
                        Name
                      </span>
                      <span className="font-black text-slate-800">
                        {userData?.name || "English Student"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400 font-bold uppercase text-[10px]">
                        Email
                      </span>
                      <span className="font-black text-slate-800 truncate max-w-[180px]">
                        {userData?.email || "student@gmail.com"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400 font-bold uppercase text-[10px]">
                        Amount Paid
                      </span>
                      <span className="font-black text-slate-800">
                        ₹
                        {(
                          paymentStatus?.amount ||
                          paymentStatus?.data?.order_amount ||
                          99
                        ).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400 font-bold uppercase text-[10px]">
                        Date
                      </span>
                      <span className="font-black text-slate-800">
                        {new Date().toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm pt-2 border-t border-slate-50">
                      <span className="text-slate-400 font-bold uppercase text-[10px]">
                        Status
                      </span>
                      <span className="font-black text-[#10a353] flex items-center gap-1">
                        ✓ Confirmed
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 text-left">
                  <label className="text-[10px] font-black uppercase text-slate-400 ml-1 mb-2 block tracking-widest">
                    Verify Phone Number to Continue
                  </label>
                  <div className="h-12 px-4 border rounded-xl mb-5 border-[#D0D5DD] flex items-center text-lg w-full bg-slate-50 focus-within:bg-white transition-all">
                    <input
                      type="text"
                      placeholder="Enter your Phone No"
                      className="flex-1 focus:outline-none focus:border-0 text-base bg-transparent text-slate-800 font-bold"
                      onChange={handlePhoneNumber}
                      value={phoneNumber}
                    />
                  </div>
                </div>

                <button
                  onClick={() => (isVerified ? fetchEducators() : sendOTP())}
                  className="w-full bg-[#7c3aed] text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-[#6d28d9] shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2"
                >
                  {isVerified ? "Continue to Tutors" : "Send OTP & Verify"}{" "}
                  <ArrowRight size={18} />
                </button>

                {/* Add global styles for the PhoneInput to match your modal */}
                <style jsx global>{`
                  .custom-phone-input .PhoneInputInput {
                    display: none;
                  }
                  .custom-phone-input .PhoneInputCountryIcon--square {
                    width: 1.5em;
                    height: 1.1em;
                  }
                `}</style>
              </div>
            </div>
          )}

          {/* STEP 2: Verify Your Number - Dynamic Timer */}
          {currentStep === 2 && (
            <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl p-10 text-center border border-slate-100 animate-in fade-in zoom-in duration-300">
              <div className="w-20 h-20 bg-[#f5f3ff] rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-[#ddd6fe]">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#7c3aed] shadow-sm">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="3"
                      y="11"
                      width="18"
                      height="11"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </div>
              </div>

              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                Verify Your Number
              </h2>

              <p className="text-slate-500 text-sm font-bold mt-2">
                OTP sent to{" "}
                <span className="text-slate-900">
                  +{window.localStorage.getItem("OWNER_PHONE")?.slice(0, 4)}
                  XXXXXX
                </span>
              </p>
              <p className="text-slate-400 text-[13px] font-medium">
                Enter it below to confirm your account
              </p>

              <div className="flex gap-3 justify-center my-10">
                {[...Array(4)].map((_, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength="1"
                    className="w-14 h-16 text-center text-3xl font-black rounded-2xl border-2 border-slate-100 bg-slate-50 outline-none focus:border-[#7c3aed] focus:bg-white focus:ring-4 ring-[#7c3aed]/5 transition-all"
                    onChange={(e) => {
                      if (e.target.value.length === 1 && i < 3)
                        e.target.nextSibling.focus();
                      let val = e.target.value;
                      setOtp((prev) => {
                        let n = prev.split("");
                        n[i] = val;
                        return n.join("");
                      });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !e.target.value && i > 0)
                        e.target.previousSibling.focus();
                    }}
                  />
                ))}
              </div>

              {/* Dynamic Resend Logic */}
              <div className="mb-8">
                {timeLeft > 0 ? (
                  <p className="text-slate-400 text-xs font-bold">
                    Resend in{" "}
                    <span className="text-slate-500">{timeLeft}s</span>
                  </p>
                ) : (
                  <button
                    onClick={handleResendOTP}
                    className="text-[#7c3aed] text-xs font-black uppercase tracking-widest hover:underline"
                  >
                    Resend OTP
                  </button>
                )}
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleVerifyOTP}
                  disabled={isVerifying || otp.length < 4}
                  className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-2 ${
                    otp.length === 4
                      ? "bg-[#7c3aed] text-white shadow-indigo-100"
                      : "bg-[#7c3aed]/40 text-white cursor-not-allowed"
                  }`}
                >
                  {isVerifying ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Verify & Continue →"
                  )}
                </button>

                {/* <button
                  onClick={() => setCurrentStep(3)}
                  className="w-full bg-white border border-slate-200 text-slate-500 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-colors"
                >
                  Skip for now
                </button> */}
              </div>
            </div>
          )}

          {/* STEP 3: EDUCATOR */}
          {/* STEP 3: Choose Educator */}
          {currentStep === 3 && (
            <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-8">
                <h2 className="text-[28px] font-black text-slate-900 tracking-tight">
                  Choose Your Educator
                </h2>
                <p className="text-slate-500 text-sm font-medium mt-1">
                  Pick who you'd like for your trial session
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 mb-8">
                {educatorsList.map((edu, i) => {
                  // Selection Logic: Check if this edu is the one in selectedEdu state
                  const isSelected = selectedEdu?.id === edu.id;

                  return (
                    <div
                      key={edu.id || i}
                      onClick={() => {
                        setSelectedEdu(edu);
                        fetchSlots(edu);
                      }} // Update selection state on click
                      className={`bg-white p-4 rounded-[1.5rem] border-2 transition-all cursor-pointer relative ${
                        isSelected
                          ? "border-[#7c3aed] shadow-md ring-1 ring-[#7c3aed]/20"
                          : "border-slate-100 shadow-sm hover:border-slate-200"
                      }`}
                    >
                      {/* Selection Tick Overlay */}
                      {isSelected && (
                        <div className="absolute top-4 right-4 bg-[#7c3aed] text-white rounded-full p-1 shadow-lg">
                          <Check size={16} strokeWidth={4} />
                        </div>
                      )}

                      <div className="flex gap-5 items-start">
                        {/* Avatar */}
                        <div
                          className={`w-16 h-16 rounded-xl flex items-center justify-center overflow-hidden shrink-0 ${edu.bgColor}`}
                        >
                          {edu.profileImg ? (
                            <img
                              src={edu.profileImg}
                              alt={edu.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-white text-[25px] font-black">
                              {edu.displayName.charAt(0)}
                            </span>
                          )}
                        </div>

                        <div className="flex-grow pt-1">
                          <h4 className="text-[16px] font-black text-slate-900 leading-tight">
                            {edu.name}
                          </h4>
                          <p className="text-[#7c3aed] text-[11px] font-bold mt-0.5">
                            {edu.displayRole}
                          </p>

                          {/* Stats Row */}
                          <div className="flex items-center gap-3 mt-2 text-[11px] font-bold text-slate-400">
                            <div className="flex items-center gap-1">
                              <Star
                                size={14}
                                className="text-orange-400 fill-orange-400"
                              />
                              <span className="text-slate-600">
                                {edu.displayRating}
                              </span>
                            </div>
                            <span>•</span>
                            <span>{edu.displayReviewCount}+ students</span>
                            <span>•</span>
                            <span>{edu.yoe} yrs</span>
                          </div>
                        </div>
                      </div>

                      {/* Dynamic Expertise Tags */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {edu.displayTags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-black text-slate-500 bg-white"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA Button at Bottom */}
              {/* <button
                onClick={() => selectedEdu && fetchSlots(selectedEdu)}
                disabled={!selectedEdu}
                className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                  selectedEdu
                    ? "bg-[#7c3aed] text-white shadow-xl shadow-indigo-100 active:scale-[0.98]"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                Select Time Slot <ArrowRight size={18} />
              </button> */}
            </div>
          )}

          {/* STEP 4: BOOK */}
          {/* STEP 4: Pick Slot - Exact UI */}
          {currentStep === 4 && (
            <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl p-5 border border-slate-100 animate-in fade-in zoom-in duration-500">
              <button
                onClick={() => setCurrentStep(3)}
                className="text-slate-400 mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:text-indigo-600 transition-colors"
              >
                <ArrowLeft size={14} strokeWidth={3} /> Back
              </button>

              <h2 className="text-[25px] font-black text-slate-900 tracking-tight">
                Pick a Time Slot
              </h2>
              <p className="text-slate-500 text-[14px] font-medium mt-1">
                with {selectedEdu?.name || "Rahul Gupta"} • 25 min
              </p>

              {/* Date Selector Row */}
              <div className="flex gap-3 my-8 overflow-x-auto pb-2 no-scrollbar">
                {slotsData.map((day, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveDateIndex(idx)}
                    className={`min-w-[75px] py-3 rounded-2xl border-2 transition-all flex flex-col items-center ${
                      activeDateIndex === idx
                        ? "border-[#7c3aed] bg-[#7c3aed] text-white shadow-lg shadow-indigo-100"
                        : "border-slate-50 bg-white text-slate-400 hover:border-slate-200"
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider mb-1">
                      {new Date(day.date).toLocaleDateString("en-US", {
                        weekday: "short",
                      })}
                    </span>
                    <span className="text-xl font-black">
                      {new Date(day.date).getDate()}
                    </span>
                  </button>
                ))}
              </div>

              {/* Time Slots Grid (3 Columns) */}
              <div className="grid grid-cols-4 gap-3 mb-10">
                {slotsData[activeDateIndex]?.slots.map((slot, i) => {
                  const isSelected = selectedSlotIds.includes(slot.id);
                  const isBooked = slot.status === "booked";

                  return (
                    <button
                      key={slot.id || i}
                      disabled={isBooked || isBooking}
                      onClick={() => setSelectedSlotIds([slot.id])}
                      className={`relative md:p-3 px-2 rounded-2xl border-2 transition-all flex flex-col items-center justify-center min-h-[85px] ${
                        isBooked
                          ? "bg-slate-50 border-slate-50 opacity-40 cursor-not-allowed"
                          : isSelected
                            ? "border-[#7c3aed] bg-[#7c3aed] text-white shadow-md"
                            : "border-slate-50 bg-white hover:border-[#7c3aed]/30"
                      }`}
                    >
                      <span
                        className={`md:text-[11px] text-[10px] font-black ${isSelected ? "text-white" : "text-slate-800"}`}
                      >
                        {slot.name.split(" - ")[0]}
                      </span>
                      <span
                        className={`text-[9px] font-bold uppercase mt-0.5 ${isSelected ? "text-white/80" : "text-slate-400"}`}
                      >
                        25 min
                      </span>
                      {isBooked && (
                        <span className="text-[8px] font-black text-slate-400 mt-1 uppercase">
                          Booked
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleConfirmBooking}
                disabled={isBooking || selectedSlotIds.length === 0}
                className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-xl ${
                  selectedSlotIds.length > 0
                    ? "bg-[#7c3aed] text-white shadow-indigo-100 active:scale-[0.98]"
                    : "bg-[#7c3aed]/40 text-white cursor-not-allowed"
                }`}
              >
                {isBooking ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    Confirm Booking <ArrowRight size={18} strokeWidth={3} />
                  </>
                )}
              </button>
            </div>
          )}

          {/* STEP 5: ALL SET */}
          {/* STEP 5: ALL SET */}
          {currentStep === 5 && (
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-500">
              <div className=" p-10 text-center ">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/30 backdrop-blur-sm">
                  <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-lg">
                    <Check size={24} strokeWidth={4} />
                  </div>
                </div>
                <h3 className="text-[25px] font-black tracking-tight mb-2">
                  You're All Set! 🎉
                </h3>
                <p className="font-medium text-sm">
                  Session booked. Joining link sent to your email & WhatsApp.
                </p>
              </div>

              <div className="p-6">
                {/* Notification Chip */}
                <div className="bg-green-50 border border-green-100 p-4 rounded-2xl flex gap-3 mb-6">
                  <div className="text-xl">📬</div>
                  <div>
                    <h4 className="text-green-800 text-xs font-black uppercase tracking-wider">
                      Notifications sent!
                    </h4>
                    <p className="text-green-700 text-[10px] font-medium leading-relaxed">
                      Session link, educator details & joining instructions sent
                      to your <b>email</b> and <b>WhatsApp</b>.
                    </p>
                  </div>
                </div>

                {/* Dynamic Session Card */}
                <div className="bg-indigo-600 rounded-3xl overflow-hidden shadow-lg shadow-indigo-100">
                  <div className="p-4 px-6 flex justify-between items-center text-white">
                    <span className="text-[10px] font-black uppercase tracking-[0.1em] flex items-center gap-2">
                      <Calendar size={12} /> Session Confirmed
                    </span>
                    <span className="text-[10px] font-bold opacity-70">
                      #BK{router.query.id?.slice(-4) || "6472"}
                    </span>
                  </div>

                  <div className="bg-white m-1 rounded-[1.2rem] p-5 space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                      <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                        Educator
                      </span>
                      <span className="font-black text-slate-800 text-sm">
                        {selectedEdu?.name || "Rahul Gupta"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                      <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                        Date
                      </span>
                      <span className="font-black text-slate-800 text-sm">
                        {slotsData[activeDateIndex]
                          ? new Date(
                              slotsData[activeDateIndex].date,
                            ).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                            })
                          : "4 Apr"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                      <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                        Time
                      </span>
                      <span className="font-black text-slate-800 text-sm">
                        {slotsData[activeDateIndex]?.slots
                          .find((s) => selectedSlotIds.includes(s.id))
                          ?.name.split(" - ")[0] || "7:00 AM"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                      <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                        Duration
                      </span>
                      <span className="font-black text-slate-800 text-sm">
                        25 mins • 1:1 Online
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 font-bold uppercase text-[9px] tracking-wider">
                        Paid
                      </span>
                      <span className="font-black text-green-600 text-sm flex items-center gap-1">
                        ₹{paymentStatus?.amount || "99"}{" "}
                        <Check size={14} strokeWidth={4} />
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => router.push("/")}
                  className="w-full bg-slate-900 text-white py-4 rounded-xl font-black mt-8 text-sm uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-200"
                >
                  Done!
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default PaymentStatus;
