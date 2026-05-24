"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import axios from "axios";
import dynamic from "next/dynamic";
import { host, webhost } from "../utils/constant";
import toast from "react-hot-toast";
import "react-phone-number-input/style.css";
import {
  addAccessToken,
  addRefreshToken,
  addUserData,
  getUser,
} from "../redux/slices/authSlice";
import { useDispatch } from "react-redux";
import { analytics, logEvent } from "lib/firebaseConfig";
import { cashfree } from "components/cashfree/utils";
import {
  Loader2,
  ShieldCheck,
  Lock,
  Zap,
  RefreshCcw,
  Wallet,
  Calendar,
  Users,
  Check,
  RotateCcw,
  Video,
} from "lucide-react";
import { Mixpanel } from "lib/mixpanel";

const PhoneInput = dynamic(() => import("react-phone-number-input"), {
  ssr: false,
});

const QuickLogin = ({ onClose, onLoginSuccess }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryValue, setCountryValue] = useState("+91");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [login, setLogin] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const dispatch = useDispatch();

  const config = {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  };

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const getFullCleanNumber = () => {
    const code = countryValue?.replace("+", "") || "91";
    return `${code}${phoneNumber.replace(/\D/g, "")}`;
  };

  const handlePhoneNumber = (e) => {
    const val = e.target.value.replace(/\D/g, "");
    if (val.length <= 10) {
      setPhoneNumber(val);
    }
  };

  // Add this helper function outside your checkWalletAndRecharge method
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

  const checkWalletAndRecharge = async (token) => {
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

  const handleAuthSuccess = async (
    accessToken,
    refreshToken,
    userData,
    isNewUser = false,
  ) => {
    dispatch(addAccessToken(accessToken));
    dispatch(addRefreshToken(refreshToken));
    dispatch(addUserData(userData));

    if (typeof window !== "undefined") {
      window.localStorage.setItem("ACCESS_TOKEN", accessToken);
      window.localStorage.setItem("OWNER_ID", userData?.id);
      window.localStorage.setItem("OWNER_PHONE", userData?.phonenumber);
      window.localStorage.setItem("USER_TYPE", 3);
    }

    if (userData?.id) {
      // 1. Links the current replay session tracking ID ($mp_replay_id) to this authenticated user
      Mixpanel.identify(userData.id);

      // 2. Sync permanent profile variables to the user dashboard card
      Mixpanel.people.set({
        $name: userData?.name || name,
        $email: userData?.email || email,
        $phone: userData?.phonenumber || getFullCleanNumber(),
        "Registration Source": "Web Quick Login Modal",
        "User Type": "Student",
      });
    }

    const paymentTriggered = await checkWalletAndRecharge(accessToken);

    if (analytics) {
      logEvent(analytics, "login_completed", {
        method: isNewUser ? "quick_register" : "phone_otp",
        type: isNewUser ? "new_user" : "existing_user",
      });
    }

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

    Mixpanel.track("Quick Register", {
      Action: isNewUser ? "User Registered" : "User logged In",
      Source: "Spoken English Page",
      "Event Time": now.toLocaleString("en-IN", istOptions),
    });

    if (!paymentTriggered) {
      toast.dismiss();
      toast.success(isNewUser ? "Registered!" : "Logged in!");
      onClose();
    }
  };

  const checkUserExists = async () => {
    const fullNumber = getFullCleanNumber();
    if (phoneNumber.length !== 10)
      return toast.error("Please enter a valid 10-digit number");
    setLoading(true);
    try {
      await axios.get(
        `${host}/users/exists?phonenumber=${fullNumber}&userType=3`,
      );
      sendOTP();
    } catch (err) {
      setLogin(false);
      toast.error("User not found. Please register.");
    } finally {
      setLoading(false);
    }
  };

  const sendOTP = async () => {
    setLoading(true);
    const fullNumber = getFullCleanNumber();
    try {
      await axios.get(
        `${host}/auth/otp/generate/whatsApp?phonenumber=${fullNumber}`,
      );
      setOtpSent(true);
      setCountdown(30);
    } catch (error) {
      toast.error("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickRegister = async () => {
    if (!name || !email) return toast.error("Name and Email are required");
    if (phoneNumber.length !== 10)
      return toast.error("Valid 10-digit phone number required");
    setLoading(true);
    const fullNumber = getFullCleanNumber();
    const urlParams = new URLSearchParams(
      typeof window !== "undefined" ? window.location.search : "",
    );
    const metaData = {};
    urlParams.forEach((value, key) => {
      metaData[key] = value;
    });
    const payload = {
      name,
      email,
      phonenumber: Number(fullNumber),
      registration_source: "web",
    };
    if (Object.keys(metaData).length > 0) {
      payload.meta = metaData;
    }
    try {
      const res = await axios.post(
        `${host}/users/student/quick`,
        payload,
        config,
      );
      const { access_token, refresh_token } = res?.data?.message?.tokens;
      const userData = res?.data?.message?.student;
      handleAuthSuccess(access_token, refresh_token, userData, true);
    } catch (err) {
      if (
        err.response?.status === 400 &&
        err.response?.data?.message === "Phonenumber is already registered."
      ) {
        toast.success("Account already exists. Sending OTP to login...");
        sendOTP();
      } else {
        toast.error(err.response?.data?.message || "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 4) return toast.error("Enter 4-digit OTP");
    setLoading(true);
    const fullNumber = getFullCleanNumber();
    try {
      const res = await axios.post(
        `${host}/users/login/phone`,
        {
          phonenumber: Number(fullNumber),
          otp: otpValue,
          userType: 3,
          is_whatsApp: true,
        },
        config,
      );
      const { access_token, refresh_token } = res?.data?.message;
      const userRes = await axios.get(
        `${host}/users?phonenumber=${fullNumber}`,
        {
          headers: { Authorization: `Bearer ${access_token}` },
        },
      );
      handleAuthSuccess(
        access_token,
        refresh_token,
        userRes.data.message,
        false,
      );
    } catch (error) {
      toast.error("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    const val = value.replace(/\D/g, "");
    if (val.length > 1) return;
    let newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (val && index < 3)
      document.getElementById(`otp-input-${index + 1}`).focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  return (
    <div className="fixed inset-0 sm:inset-auto h-full sm:h-[80vh] sm:overflow-y-auto sm:top-[50%] sm:left-[50%] sm:-translate-x-[50%] sm:-translate-y-[50%] w-full sm:w-[500px] bg-white sm:rounded-[32px] shadow-2xl overflow-y-auto flex flex-col z-[100] animate-in fade-in slide-in-from-bottom-4 duration-300">
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 text-slate-400 hover:text-slate-900 transition-all p-2 rounded-full hover:bg-slate-100"
      >
        ✕
      </button>

      <div className="p-4 pt-10 sm:p-10 flex flex-col items-center">
        {/* Lock Header */}
        <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center mb-6 border border-slate-100 shadow-md">
          <Lock className="text-[#6941C6]" size={28} />
        </div>

        <div className="text-center mb-4">
          <h2 className="text-[24px] font-black text-slate-900 tracking-tight leading-tight">
            Book Your 1-on-1 Trial
          </h2>
          <p className="text-slate-500 font-bold mt-1">
            1-on-1 Live Session with Expert Educator{" "}
            <span className="text-[#6941C6]">₹99</span>
          </p>
        </div>

        {/* Dynamic Stepper Section */}
        {!otpSent && (
          <>
            {/* How it works Section */}
            <div className="w-full mb-4 bg-[#F9F5FF] border border-[#D6BBFB] rounded-md p-2 ">
              <p className="text-center text-[12px] font-black uppercase tracking-widest text-[#6941C6] mb-4">
                How it works
              </p>
              <div className="flex justify-between items-start relative">
                <div className="absolute top-5 left-[15%] right-[15%] border-t-2 border-dashed border-slate-200 -z-0"></div>

                {[
                  {
                    icon: <Wallet size={18} />,
                    title: "Pay ₹99",
                    sub: "Secure your trial session",
                    step: 1,
                  },
                  {
                    icon: <Users size={18} />,
                    title: "Select Time & Educator",
                    sub: "Choose your preferred educator & time slot",
                    step: 2,
                  },
                  {
                    icon: <Video size={18} />,
                    title: "Join Live Session",
                    sub: "Join the session at your selected time",
                    step: 3,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center w-[31%] z-10"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 border bg-[#F9F5FF] border-[#D6BBFB] text-[#6941C6]`}
                    >
                      {item.icon}
                    </div>
                    <p
                      className={`text-[8px] font-black leading-tight flex items-center `}
                    >
                      <span className="bg-[#6941C6] text-white p-1 px-2 text-[9px] rounded-full mr-[4px]">
                        {item.step}
                      </span>{" "}
                      {item.title}
                    </p>
                    <p className="text-[8px] text-slate-400 font-medium mt-1 leading-tight">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Highlights */}
            <div className="flex items-center justify-between w-full bg-[#FFF9F0] border border-[#FEF0C7] rounded-xl px-1 py-3 mb-6">
              {[
                {
                  icon: (
                    <ShieldCheck
                      size={16}
                      className="text-[#FDB022] shrink-0"
                    />
                  ),
                  t: "One-time payment only",
                  s: "No auto-renewals",
                },
                {
                  icon: <Zap size={16} className="text-[#FDB022] shrink-0" />,
                  t: "Instant confirmation",
                  s: "after payment",
                },
                {
                  icon: (
                    <ShieldCheck
                      size={16}
                      className="text-[#FDB022] shrink-0"
                    />
                  ), // Note: Ref image shows shield icon for third item too
                  t: "Refund if session",
                  s: "not conducted",
                },
              ].map((f, i) => (
                <React.Fragment key={i}>
                  <div className="flex items-center gap-1 flex-1 px-1">
                    {f.icon}
                    <div className="flex flex-col">
                      <p className="text-[8px] whitespace-nowrap font-black text-slate-800 leading-tight">
                        {f.t}
                      </p>
                      <p className="text-[8px] text-slate-500 font-bold leading-tight">
                        {f.s}
                      </p>
                    </div>
                  </div>
                  {/* Vertical Divider (only between items) */}
                  {i < 2 && <div className="h-6 w-[1px] bg-slate-200/60" />}
                </React.Fragment>
              ))}
            </div>
          </>
        )}

        {/* --- FORM SECTION --- */}
        {otpSent ? (
          <div className="w-full space-y-6 text-center animate-in zoom-in duration-300">
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                Verify Your Number
              </h1>
              <div className="flex items-center justify-center gap-2 mt-1">
                <p className="text-slate-500 text-sm font-bold">
                  OTP sent to{" "}
                  <span className="text-slate-900">
                    +{getFullCleanNumber().slice(0, 2)}{" "}
                    {getFullCleanNumber().slice(2, 6)}XXXX
                  </span>
                </p>
                <button
                  onClick={() => setOtpSent(false)}
                  className="text-purple-600 text-xs font-black uppercase hover:underline"
                >
                  Edit
                </button>
              </div>
            </div>
            <div className="flex justify-center gap-3 my-8">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-input-${index}`}
                  type="text"
                  maxLength="1"
                  className="w-14 h-16 text-center text-3xl font-black rounded-2xl border-2 border-slate-100 bg-slate-50 outline-none focus:border-purple-600 focus:bg-white transition-all shadow-sm"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                />
              ))}
            </div>
            {countdown > 0 ? (
              <p className="text-xs font-bold mb-4">
                Resend in <span className="text-[#7F56D9]">{countdown}s</span>
              </p>
            ) : (
              <button
                onClick={sendOTP}
                className="text-[#7F56D9] text-xs font-black uppercase mb-4 hover:underline"
              >
                Resend OTP
              </button>
            )}
            <button
              className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-2 ${otp.join("").length === 4 ? "bg-[#7F56D9] text-white active:scale-95" : "bg-slate-200 text-slate-400"}`}
              onClick={verifyOTP}
              disabled={loading || otp.join("").length < 4}
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                "Verify & Continue →"
              )}
            </button>
          </div>
        ) : login ? (
          <div className="w-full space-y-2 animate-in fade-in duration-300">
            <div className="h-14 px-4 border rounded-xl border-slate-200 flex items-center w-full bg-white focus-within:ring-4 focus-within:ring-purple-50 transition-all">
              <div className="flex items-center group relative h-full cursor-pointer">
                <PhoneInput
                  className="custom-phone-input"
                  defaultCountry="IN"
                  value={countryValue}
                  onChange={setCountryValue}
                  international
                />
                <p className="text-base ml-1 font-bold text-slate-900">
                  {countryValue}
                </p>
                <svg
                  className="w-3 h-3 ml-1 text-gray-400 group-hover:text-gray-600 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              <p className="px-3 text-2xl text-slate-100 font-light">|</p>
              <input
                type="text"
                placeholder="Enter your Phone No"
                className="flex-1 focus:outline-none text-base bg-transparent font-bold text-slate-900 placeholder:text-slate-300"
                onChange={handlePhoneNumber}
                value={phoneNumber}
              />
            </div>
            <button
              className="w-full bg-[#7F56D9] text-white py-4 rounded-xl font-black uppercase tracking-widest text-sm shadow-xl active:scale-95 transition-all"
              onClick={checkUserExists}
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="animate-spin mx-auto" />
              ) : (
                "Continue to Login →"
              )}
            </button>
            <div className="pt-2 text-center">
              <div className="flex items-center justify-center gap-4">
                <img
                  src="https://cdn.iconscout.com/icon/free/png-256/free-upi-logo-icon-svg-download-png-1747946.png"
                  alt="UPI"
                  className="h-6"
                />
                <img
                  src="https://www.logo.wine/a/logo/Visa_Inc./Visa_Inc.-Logo.wine.svg"
                  alt="Visa"
                  className="h-10"
                />
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                  alt="Mastercard"
                  className="h-6"
                />
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/c/cb/Rupay-Logo.png"
                  alt="RuPay"
                  className="h-6"
                />
              </div>

              <div className="mt-2 flex  items-center justify-between gap-4 border-t border-slate-50 ">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-[#7F56D9]">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-900 leading-tight">
                      100% Money-back Guarantee
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium">
                      If you're not satisfied
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-[-10px]">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
                      >
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} />
                      </div>
                    ))}
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] font-black text-slate-900 leading-tight">
                      5000+ Learners
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium">
                      Trusted Ostello
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-center text-[13px] font-bold text-slate-400 mt-2">
                Already have an account?{" "}
                <button
                  onClick={() => setLogin(true)}
                  className="text-[#7F56D9] hover:underline"
                >
                  Login
                </button>
              </p>
            </div>
            <p className="text-center text-xs font-bold text-slate-500">
              New user?{" "}
              <button
                onClick={() => setLogin(false)}
                className="text-[#7F56D9] hover:underline"
              >
                Register Now
              </button>
            </p>
          </div>
        ) : (
          <div className="w-full space-y-2 animate-in fade-in duration-300">
            {/* Phone Input Box */}
            <div className="h-12 px-4 border rounded-xl border-slate-200 flex items-center w-full bg-white focus-within:ring-4 focus-within:ring-purple-50 transition-all">
              <div className="flex items-center group relative h-full cursor-pointer">
                <PhoneInput
                  className="custom-phone-input"
                  defaultCountry="IN"
                  value={countryValue}
                  onChange={setCountryValue}
                  international
                />
                <p className="text-base ml-1 font-bold text-slate-900">
                  {countryValue}
                </p>
                <svg
                  className="w-3 h-3 ml-1 text-gray-400 group-hover:text-gray-600 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
              <p className="px-3 text-2xl text-slate-100 font-light">|</p>
              <input
                type="text"
                placeholder="Enter your Phone Number"
                className="flex-1 focus:outline-none text-sm bg-transparent  text-slate-900 placeholder:text-slate-300"
                onChange={handlePhoneNumber}
                value={phoneNumber}
              />
            </div>

            <div className="relative">
              <Users
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                size={18}
              />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-4 py-3 pl-12 rounded-xl border border-slate-200 bg-white outline-none focus:ring-4 focus:ring-purple-50 transition-all  text-slate-900 placeholder:text-slate-300"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                size={18}
              />
              <input
                type="email"
                placeholder="Email Address "
                className="w-full p-4 py-3 pl-12 rounded-xl border border-slate-200 bg-white outline-none focus:ring-4 focus:ring-purple-50 transition-all  text-slate-900 placeholder:text-slate-300"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              className={`w-full py-2 rounded-xl font-black text-sm uppercase tracking-[0.1em] transition-all   gap-3 mt-2 ${!name || !email || phoneNumber.length !== 10 || loading ? "bg-slate-100 text-slate-300 cursor-not-allowed" : "bg-[#7F56D9] text-white active:scale-[0.98]"}`}
              onClick={handleQuickRegister}
              disabled={loading || !email || !name || phoneNumber.length !== 10}
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <div className="w-fit mx-auto">
                  <p className="text-center text-[11px] flex items-center gap-2 ">
                    <Lock size={18} /> Proceed to Secure Payment
                  </p>

                  <p className="text-center text-[8px] font-black  uppercase tracking-widest">
                    Pay ₹99 to book your trial session
                  </p>
                </div>
              )}
            </button>

            <div className="pt-2 text-center">
              <div className="flex items-center justify-center gap-4">
                <img
                  src="https://cdn.iconscout.com/icon/free/png-256/free-upi-logo-icon-svg-download-png-1747946.png"
                  alt="UPI"
                  className="h-6"
                />
                <img
                  src="https://www.logo.wine/a/logo/Visa_Inc./Visa_Inc.-Logo.wine.svg"
                  alt="Visa"
                  className="h-10"
                />
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                  alt="Mastercard"
                  className="h-6"
                />
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/c/cb/Rupay-Logo.png"
                  alt="RuPay"
                  className="h-6"
                />
              </div>

              <div className="mt-2 flex  items-center justify-between gap-4 border-t border-slate-50 ">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-[#7F56D9]">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-900 leading-tight">
                      100% Money-back Guarantee
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium">
                      If you're not satisfied
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-[-10px]">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden"
                      >
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} />
                      </div>
                    ))}
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] font-black text-slate-900 leading-tight">
                      5000+ Learners
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium">
                      Trusted Ostello
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-center text-[13px] font-bold text-slate-400 mt-2">
                Already have an account?{" "}
                <button
                  onClick={() => setLogin(true)}
                  className="text-[#7F56D9] hover:underline"
                >
                  Login
                </button>
              </p>
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        .custom-phone-input .PhoneInputInput {
          display: none;
        }
        .custom-phone-input .PhoneInputCountry {
          position: static;
        }
        .custom-phone-input .PhoneInputCountrySelect,
        .custom-phone-input button {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 100%;
          opacity: 0;
          z-index: 10;
          cursor: pointer;
        }
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default QuickLogin;

// Component to handle Chevron
const GoChevronDown = ({ className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      d="M19 9l-7 7-7-7"
    />
  </svg>
);
