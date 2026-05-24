import React, { useEffect, useState } from "react";
import LoadingSpinner from "../../../../components/layout/LoadingSpinner";
import { useRouter } from "next/router";
import Footer from "../../../../components/layout/Footer";
import Navbar from "../../../../components/pages/HomeLanding/Header/Navbar";
import axios from "axios";
import { host } from "../../../../utils/constant";
import { analytics, logEvent } from "lib/firebaseConfig";
import Head from "next/head";
import toast from "react-hot-toast";
import {
  Calendar,
  Clock,
  Home,
  AlertCircle,
  Check,
  ArrowDown,
  Smartphone,
  Languages,
} from "lucide-react";

const PaymentStatus = () => {
  const router = useRouter();
  const [paymentStatus, setPaymentStatus] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [deviceType, setDeviceType] = useState("web");
  const [isSlotBooking, setIsSlotBooking] = useState(false);

  // New States for verification logic
  const [isVerified, setIsVerified] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const FALLBACK_URL = "https://www.ostello.co.in/home/study";

  const sendOTP = async () => {
    const phoneNumber = window.localStorage.getItem("OWNER_PHONE");
    if (!phoneNumber) return;

    toast.loading("Sending OTP for verification...");
    try {
      await axios.get(
        `${host}/auth/otp/generate?phonenumber=${phoneNumber.startsWith("91") ? phoneNumber : "91" + phoneNumber}`,
      );
      setOtpSent(true);
      toast.dismiss();
      toast.success("OTP sent to your registered number!");
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to send OTP.");
    }
  };

  const verifyOTP = async () => {
    const phoneNumber = window.localStorage.getItem("OWNER_PHONE");
    if (!otp || otp.length < 4) return toast.error("Enter valid OTP");

    setIsVerifying(true);
    try {
      await axios.patch(`${host}/users/student/verify`, {
        phonenumber: Number(
          phoneNumber.startsWith("91") ? phoneNumber : "91" + phoneNumber,
        ),
        otp: otp,
      });
      setIsVerified(true);
      toast.success("Account Verified Successfully!");
    } catch (error) {
      toast.error("Invalid OTP. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };
  useEffect(() => {
    const token = window.localStorage.getItem("ACCESS_TOKEN");
    const config = {
      headers: {
        "Access-Control-Allow-Origin": "*",
        Authorization: `Bearer ${token}`,
      },
    };
    const run = async () => {
      try {
        const userRes = await axios.get(`${host}/users/student/own`, config);
        console.log(userRes, "rav");

        if (userRes.data?.data?.verified === false) {
          setIsVerified(false);
          sendOTP();
        }
      } catch (e) {
        console.error("User check failed", e);
      }
    };

    run();
  }, []);

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    if (/android/i.test(userAgent)) setDeviceType("android");
    else if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream)
      setDeviceType("ios");

    const run = async () => {
      if (!router.isReady) return;
      const { id: orderId, courseId } = router.query;
      if (!orderId) {
        setIsLoading(false);
        return;
      }

      const token = window.localStorage.getItem("ACCESS_TOKEN");
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${token}`,
        },
      };

      try {
        const { data } = await axios.get(
          `${host}/payments/order/cashfree/status/${orderId}`,
          config,
        );

        setPaymentStatus(data);
        const slots = data?.data?.booked_slots || data?.booked_slots;
        const hasSlots = slots && slots.length > 0;
        if (hasSlots) setIsSlotBooking(true);

        const isPaid =
          data.message === "Payment Successful" ||
          data?.data?.order_status === "PAID" ||
          data?.status === "SUCCESS";

        if (isPaid) {
          // Check User Verification Status
          try {
            const userRes = await axios.get(
              `${host}/users/student/own`,
              config,
            );
            if (userRes?.data.data?.verified === false) {
              setIsVerified(false);
              sendOTP();
            }
          } catch (e) {
            console.error("User check failed", e);
          }

          if (typeof window !== "undefined" && window.gtag) {
            window.gtag("event", "conversion", {
              send_to: "AW-11178974044/kdOwCNzygZMcENy2xtIp",
              value: data.amount || 0,
              currency: "INR",
              transaction_id: orderId,
            });
          }

          if (typeof window !== "undefined" && window.fbq) {
            window.fbq("track", "purchase", {
              value: data.amount || 0,
              currency: "INR",
              contents: [{ id: courseId || orderId, quantity: 1 }],
              content_type: hasSlots ? "slot" : "course",
            });
          }
          if (analytics) {
            const isTrial = data.amount === 99 || hasSlots;
            const successEvent = hasSlots
              ? "slot_booking_success"
              : isTrial
                ? "trial_payment_success"
                : "batch_purchase_success";

            logEvent(analytics, successEvent, {
              transaction_id: orderId,
              value: data.amount,
            });
          }
        } else {
          if (analytics)
            logEvent(analytics, "payment_failed_view", {
              transaction_id: orderId,
            });
        }
      } catch (error) {
        console.error("Payment Status Error:", error);
        setPaymentStatus({ message: "Error fetching status" });
      } finally {
        setIsLoading(false);
      }
    };
    run();
  }, [router.isReady, router.query.id]);

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;

    let newOtp = otp.split("");
    newOtp[index] = element.value;
    const finalOtp = newOtp.join("");
    setOtp(finalOtp);

    // Focus Next
    if (element.value !== "" && element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleDownloadClick = () => {
    window.location.href = FALLBACK_URL;
  };

  if (isLoading) return <LoadingSpinner />;

  const isSuccess =
    paymentStatus?.message === "Payment Successful" ||
    paymentStatus?.data?.order_status === "PAID" ||
    paymentStatus?.status === "SUCCESS";

  const displaySlots =
    paymentStatus?.data?.booked_slots || paymentStatus?.booked_slots || [];

  const Step = ({
    number,
    title,
    desc,
    status,
    showLine = true,
    action = null,
  }) => (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0 ${
            status === "done"
              ? "bg-green-50 border-green-200 text-green-500"
              : status === "active"
                ? "bg-orange-50 border-orange-200 text-orange-500"
                : "bg-white border-slate-100 text-slate-300"
          }`}
        >
          {status === "done" ? (
            <Check size={16} strokeWidth={3} />
          ) : status === "active" ? (
            <ArrowDown size={16} strokeWidth={3} />
          ) : (
            <span className="text-xs font-bold">{number}</span>
          )}
        </div>
        {showLine && <div className="w-[2px] h-full bg-slate-100 my-1"></div>}
      </div>
      <div className="pb-8">
        <h4 className="text-slate-900 font-bold text-sm leading-none mb-1.5">
          {title}
        </h4>
        <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-sm">
          {desc}
        </p>
        {action && (
          <button
            onClick={handleDownloadClick}
            className="mt-3 text-orange-600 text-[10px] font-black uppercase tracking-widest bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100"
          >
            {action}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="md:max-w-[1350px] mx-auto font-jakarta">
      <Head>
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-11178974044"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-11178974044');
            `,
          }}
        />
      </Head>

      <div className="md:mb-[70px]">
        <div className="fixed top-0 z-50 bg-white md:max-w-[1350px] w-full mx-auto shadow">
          <Navbar />
        </div>
      </div>

      <div className="bg-gray-50 md:py-20 py-10 min-h-[80vh] flex items-center justify-center px-4">
        {isSuccess && isSlotBooking ? (
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 max-w-xl w-full overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-br from-green-400 to-green-600 p-10 text-center text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/30 backdrop-blur-sm">
                <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-green-500 shadow-lg">
                  <Check size={24} strokeWidth={4} />
                </div>
              </div>
              <h3 className="text-3xl font-black tracking-tight mb-2">
                You're booked! 🎉
              </h3>
              <p className="text-white/90 font-medium text-sm">
                Your ₹99 trial session is confirmed. See you soon.
              </p>
            </div>

            {/* OTP Verification Section if not verified */}
            {!isVerified && (
              <div className="p-8 bg-amber-50 border-b border-amber-100">
                <h4 className="text-amber-900 font-black tracking-tight mb-2 flex items-center gap-2">
                  <AlertCircle size={18} /> Verify Your Account
                </h4>
                <p className="text-amber-700 text-xs font-medium mb-4">
                  Please enter the 4-digit OTP sent to your phone.
                </p>
                <div className="flex flex-col gap-4">
                  <div className="flex gap-3 justify-center md:justify-start">
                    {[...Array(4)].map((_, index) => (
                      <input
                        key={index}
                        type="text"
                        maxLength="1"
                        value={otp[index] || ""}
                        onChange={(e) => handleOtpChange(e.target, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        className="w-12 h-14 text-center text-xl font-bold rounded-xl border border-amber-200 bg-white outline-none focus:ring-2 ring-amber-500 shadow-sm transition-all"
                      />
                    ))}
                  </div>
                  <button
                    onClick={verifyOTP}
                    disabled={isVerifying || otp.length < 4}
                    className="w-full md:w-fit bg-amber-600 text-white px-10 py-3 rounded-xl font-bold text-sm disabled:opacity-50 hover:bg-amber-700 transition-colors shadow-lg shadow-amber-200"
                  >
                    {isVerifying ? "Verifying..." : "Verify OTP"}
                  </button>
                </div>
              </div>
            )}

            <div className="p-6 border-b border-slate-100 bg-white">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-2xl border border-orange-100">
                  👨‍🏫
                </div>
                <div className="flex-grow">
                  <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">
                    Trial Session • 60 min • Live 1-on-1
                  </p>
                  <h4 className="text-slate-900 font-black tracking-tight">
                    Booking Confirmed
                  </h4>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                      <Calendar size={14} className="text-blue-500" />
                      <span>{displaySlots[0]?.name || "Upcoming Session"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                      <Smartphone size={14} className="text-green-500" />
                      <span>Link sent on WhatsApp</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-green-600 font-black text-xl">₹99</span>
                </div>
              </div>
            </div>

            <div className="p-8">
              <h5 className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mb-8">
                What Happens Next
              </h5>
              <Step
                number="1"
                status="done"
                title="Payment confirmed"
                desc="Your ₹99 is received. Your slot is locked in."
              />
              <Step
                number="2"
                status="done"
                title="WhatsApp confirmation sent"
                desc="Check your WhatsApp — booking details are there."
              />
              <Step
                number="3"
                status={isVerified ? "active" : "pending"}
                title="Download the Ostello app"
                desc="Your session runs inside the app. Download it now."
                action="Do this now"
              />
              <Step
                number="4"
                status="pending"
                showLine={false}
                title="Join your session"
                desc="Reminder sent 30 mins before. Tap join to start."
              />
            </div>

            <div className="p-8 bg-slate-50/50 border-t border-slate-100 text-center">
              <h4 className="text-slate-900 font-black tracking-tight mb-2">
                Download the app to join
              </h4>
              <div className="flex flex-wrap justify-center gap-3 mt-4">
                <button
                  onClick={handleDownloadClick}
                  className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm font-black"
                >
                  App Store
                </button>
                <button
                  onClick={handleDownloadClick}
                  className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm font-black"
                >
                  Google Play
                </button>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
                <p>Already have it? You're all set</p>
                <div className="text-green-600">✓ Sent on WhatsApp</div>
              </div>
            </div>

            <div className="px-8 pb-8 flex flex-col gap-4">
              <button
                onClick={() => router.push("/english")}
                className="w-full bg-primary text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-orange-100 hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Languages size={18} />
                Return to English Page
              </button>

              <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">
                <span>Secured by Razorpay</span>
                <button
                  onClick={() => router.push("/")}
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  <Home size={12} /> Back to Home
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/60 max-w-2xl w-full border border-slate-100">
            <div className="text-center">
              {isSuccess ? (
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-12 h-12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              ) : (
                <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertCircle size={40} />
                </div>
              )}

              <h3 className="text-3xl text-slate-900 font-black tracking-tight mb-2">
                {isSuccess
                  ? isSlotBooking
                    ? "Slots Confirmed!"
                    : "Purchase Successful!"
                  : "Payment Update"}
              </h3>

              <p className="text-slate-500 font-medium mb-8">
                {isSuccess
                  ? isSlotBooking
                    ? "Your learning sessions are now locked in."
                    : "The course has been added to your dashboard."
                  : paymentStatus?.message ||
                    "We are verifying your payment status."}
              </p>

              {isSuccess && isSlotBooking && (
                <div className="space-y-3 mb-8 text-left">
                  {displaySlots.map((slot, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100"
                    >
                      <div className="bg-white p-3 rounded-xl shadow-sm text-primary">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                          {new Date(slot.start_time).toLocaleDateString(
                            "en-US",
                            { weekday: "long", month: "short", day: "numeric" },
                          )}
                        </p>
                        <div className="flex items-center gap-2 font-bold text-slate-700">
                          <Clock size={14} className="text-primary" />
                          <span>{slot.name}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-col items-center gap-5">
                <button
                  onClick={() => router.push("/english")}
                  className="px-12 bg-primary text-white w-full md:w-fit mx-auto font-black py-4 rounded-2xl hover:brightness-110 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-2"
                >
                  <Languages size={18} />
                  Return to English Page
                </button>

                <button
                  onClick={() => router.push("/")}
                  className="flex items-center justify-center gap-2 text-slate-400 font-bold hover:text-primary transition-colors text-sm"
                >
                  <Home size={18} />
                  <span>Return to Home</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default PaymentStatus;
