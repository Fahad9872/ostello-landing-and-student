"use client";
import React, { useEffect, useRef, useState } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import {
  addAccessToken,
  addRefreshToken,
  authSelector,
  getUser,
} from "../../../redux/slices/authSlice";
import { ACCESS_TOKEN, host } from "../../../utils/constant";
import axios from "axios";
import { cashfree } from "../../cashfree/utils";
import StudentLogin from "../../StudentLogin";
import { FiLoader } from "react-icons/fi";
import { VioletParagrapgh } from "components/auth/student/sub-components/layout";
import { TiWarningOutline } from "react-icons/ti";
import dynamic from "next/dynamic";
import { selectSignUp } from "redux/slices/signUpSlice";
import { use } from "react";
import toast from "react-hot-toast";
const OTPInput = dynamic(
  () => {
    return import("otp-input-react");
  },
  { ssr: false }
);
const ResendOTP = dynamic(
  () => {
    return import("otp-input-react");
  },
  { ssr: false }
);

const TrialEnrollCard = ({ data }) => {
  const [selectedClass, setSelectedClass] = useState(data.classes[0]);
  const [value, setValue] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [name, setName] = useState("");
  const [loginPopUp, setLoginPopUp] = useState(false);
  const [showFull, setShowFull] = useState(false);

  const { isAuthenticated } = useSelector(authSelector);
  const dispatch = useDispatch();
  const router = useRouter();

  const config = {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  };

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  const handlePhoneNumber = (e) => setPhoneNumber(e.target.value);

  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState([]);
  const [login, setLogin] = useState(true);
  const [countdown, setCountdown] = useState(0);

  const [OTP, setOTP] = useState("");
  const [otpSec, setOtpSec] = useState(30);
  const [otpSent, setOtpSent] = useState(true);
  const [error, setError] = useState("");
  let mobilenumber = phoneNumber?.toString();

  const [isVerified, setIsVerified] = useState(false);
  const [otpSentOnce, setOtpSentOnce] = useState(false);
  const { registerData } = useSelector(selectSignUp);

  const otpSecRef = useRef(otpSec);

  const handlePayment = (id, orderId, courseId) => {
    let checkoutOptions = {
      paymentSessionId: id,
      returnUrl: `https://www.ostello.co.in/payment/trial/status/${orderId}`,
    };
    cashfree.checkout(checkoutOptions).then((result) => {
      if (result.error) {
        alert(result.error.message);
        router.push(`https://www.ostello.co.in/booking-trial`);
        return;
      }
      if (result.redirect) console.log("Redirecting to payment gateway...");
    });
  };

  const [otpError, setOtpError] = useState(false);
  const [disable, setDisable] = useState(false);

  const getOrderID = async () => {
    setLoading(true);
    toast.loading("Verifying OTP...");
    try {
      const { data } = await axios.post(
        `${host}/payments/order/student/bookTrialSession/cashfree`,
        {
          phonenumber: Number(phoneNumber),
          otp: otp.toString(),
          name: name,
          profession: [selectedClass],
        }
      );
      if (data) {
        console.log(data);
        window.fbq("track", "otp_verify", {
          value: data.price || 0, // amount from API if available
          currency: "INR",
          contents: [
            {
              id: data?.order?.order_id || "unknown",
              quantity: 1,
            },
          ],
          content_type: "course",
        });
        handlePayment(data?.order?.payment_session_id, data?.order?.order_id);
      }
    } catch (error) {
      setOtpError(
        error.response?.data?.message ||
          error.response?.data?.message[0] ||
          "OTP Verification failed"
      );
      // toast.error("OTP Verification failed. Please try again.");
    } finally {
      setLoading(false);
      toast.dismiss();
    }
  };

  useEffect(() => {
    let timer = null;

    if (otpSent || otpSentOnce) {
      timer = setInterval(() => {
        setOtpSec((prevSec) => {
          if (prevSec <= 1) {
            setOtpSent(false);
            clearInterval(timer);
            return prevSec;
          }
          return prevSec - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [otpSent, otpSentOnce]);

  useEffect(() => {
    otpSecRef.current = otpSec;
  }, [otpSec]);

  console.log("otpSec:", otpSec);

  const sendOTP = async () => {
    setLoading(true);
    toast.loading("Sending OTP...");
    try {
      await axios.get(
        `${host}/auth/otp/generate/whatsApp?phonenumber=${phoneNumber}`
      );
      toast.dismiss();
      setOtpSent(true);
      setCountdown(30);
      toast.success("OTP sent successfully!");
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast.error("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let timer;
    if (otpSent && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }

    // cleanup to avoid memory leaks
    return () => clearInterval(timer);
  }, [otpSent, countdown]);

  const verifyOTP = async () => {
    const otpValue = otp;
    console.log(otpValue.toString(), otp);
    console.log(phoneNumber);
    if (otpValue.length !== 4) {
      toast.error("Please enter a valid 4-digit OTP");
      return;
    }

    getOrderID();
  };

  const handleOTP = () => {
    verifyOTP();
  };

  const handleEnroll = () => {
    if (!showFull && window.innerWidth < 768) {
      setShowFull(true);
      return;
    }

    if (!phoneNumber || phoneNumber.length < 8) {
      toast.error("Please enter a valid mobile number");
      return;
    }
    if (!name) {
      toast.error("Please enter Name");
      return;
    }

    sendOTP();
    setLoginPopUp(true);
  };
  return (
    <>
      {/* Desktop View */}
      <div className="hidden md:flex bg-white shadow rounded-xl py-6 flex-col h-fit sticky top-6 overflow-hidden">
        <h3 className="text-[22px] font-semibold mb-4 px-4">
          Ostello English 1-Day Live Demo {selectedClass}
        </h3>

        <p className="text-[12px] text-gray-600 mb-4 bg-primary/50 font-medium py-2 text-center">
          Whether you’re a student, graduate, or professional, this class is for
          you!
        </p>

        <div className="flex flex-wrap gap-2 mb-4 px-4">
          {data.classes.map((cls) => (
            <button
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`px-4 py-2 rounded-full border ${
                selectedClass === cls
                  ? "bg-primary text-white"
                  : "border-gray-300 text-gray-700"
              } text-sm transition-all capitalize`}
            >
              {cls.replace(/_/g, " ")}
            </button>
          ))}
        </div>

        <div className="h-10 px-4 border rounded-[20px] mb-5 border-[#D0D5DD] flex items-center text-lg mx-4">
          <input
            type="text"
            placeholder="Enter your name"
            className="flex-1 focus:outline-none w-full overflow-hidden focus:border-0 text-base"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>

        <div className="h-10 px-4 border rounded-[20px] mb-5 border-[#D0D5DD]  flex items-center text-lg mx-4">
          <PhoneInput
            className="w-10"
            placeholder="Enter your mobile number"
            defaultCountry="IN"
            value={value}
            onChange={setValue}
            international
          />
          <p className="px-2 text-3xl text-gray">|</p>
          <input
            type="text"
            placeholder="Enter your Phone No"
            className="flex-1 focus:outline-none w-full overflow-hidden focus:border-0 text-base"
            onChange={handlePhoneNumber}
            value={phoneNumber}
          />
        </div>

        <p className="text-xs text-gray-500 mb-4 px-4">
          Course Material will be shared via WhatsApp on this number.
        </p>

        <div className="flex items-center justify-between mb-3 px-4">
          <div>
            <p className="text-gray-700 text-sm">Price Starts from </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-lg text-orange-600">
              ₹{data.price}
            </span>
            <p className="text-xs line-through text-gray-400">
              {" "}
              ₹{data.oldPrice}
            </p>
          </div>
        </div>

        <button
          className="bg-primary/50 mx-4 hover:bg-primary text-white font-semibold rounded-md py-2 text-center transition-all"
          onClick={handleEnroll}
        >
          Enroll Now
        </button>
      </div>

      {/* Mobile Fixed Bottom View */}
      <div
        className={`md:hidden fixed bottom-0 left-0 w-full bg-white shadow-2xl z-50 overflow-hidden transition-all duration-300 ${
          showFull ? "h-[480px] rounded-t-2xl" : "h-[120px]"
        }`}
      >
        <div className="p-4 mr-3">
          {!showFull && (
            <div className="flex flex-col items-center justify-between">
              <div className="flex justify-between items-start w-full mb-3">
                <p className="text-[22px] font-semibold text-gray-700">
                  Price Starts from{" "}
                </p>

                <div>
                  <span className="font-semibold text-lg text-orange-600">
                    ₹{data.price}
                  </span>
                  <p className="text-xs line-through text-gray-400">
                    ₹{data.oldPrice}
                  </p>
                </div>
              </div>
              <button
                className="bg-primary/50 w-full hover:bg-primary text-white font-semibold rounded-md py-2 px-5 text-center transition-all"
                onClick={handleEnroll}
              >
                Enroll Now
              </button>
            </div>
          )}

          {showFull && (
            <>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[20px] font-semibold">
                  English Cambridge 1-Day Demo Grade {selectedClass}
                </h3>
                <button
                  onClick={() => setShowFull(false)}
                  className="text-gray-500 text-xl"
                ></button>
              </div>

              <p className="text-sm text-gray-600 mb-4 bg-[#ffdfd1] font-medium py-2 text-center rounded-md">
                Join other curious superstars today!
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {data.classes.map((cls) => (
                  <button
                    key={cls}
                    onClick={() => setSelectedClass(cls)}
                    className={`px-4 py-2 rounded-full border ${
                      selectedClass === cls
                        ? "bg-primary text-white "
                        : "border-gray-300 text-gray-700"
                    } text-sm transition-all capitalize`}
                  >
                    {cls.replace(/_/g, " ")}
                  </button>
                ))}
              </div>

              <div className="h-10 px-4 border rounded-[20px] mb-5 border-[#D0D5DD] flex items-center text-lg">
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="flex-1 focus:outline-none w-full overflow-hidden focus:border-0 text-base"
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
              </div>
              <div className="h-10 px-4 border rounded-[20px] mb-5 border-[#D0D5DD] flex items-center text-lg">
                <PhoneInput
                  className="w-10"
                  placeholder="Enter your mobile number"
                  defaultCountry="IN"
                  value={value}
                  onChange={setValue}
                  international
                />
                <p className="px-2 text-3xl text-gray">|</p>
                <input
                  type="text"
                  placeholder="Enter your Phone No"
                  className="flex-1 focus:outline-none w-full overflow-hidden focus:border-0 text-base"
                  onChange={handlePhoneNumber}
                  value={phoneNumber}
                />
              </div>

              <p className="text-xs text-gray-500 mb-4">
                Course Material will be shared via WhatsApp on this number.
              </p>

              <button
                className="bg-primary/80 w-full hover:bg-primary text-white font-semibold rounded-md py-2 text-center transition-all"
                onClick={handleEnroll}
              >
                Enroll Now
              </button>
            </>
          )}
        </div>
      </div>

      {/* Login Modal */}
      {loginPopUp && (
        <div
          className="fixed inset-0 z-[100] flex justify-center items-end md:items-center bg-black/30 md:bg-black/50"
          onClick={() => setLoginPopUp(false)}
        >
          <div
            className="
        w-full md:w-[400px]
        bg-white rounded-t-2xl md:rounded-lg
        shadow-lg 
        p-6 md:p-8 
        // transition-all duration-300
        // animate-slide-up
      "
            onClick={(e) => e.stopPropagation()}
          >
            <div
              id="ostello-form"
              className="flex flex-col items-center w-full"
            >
              <h2 className="text-[#333232] font-bold text-center text-lg mt-2">
                OTP Verification
              </h2>

              <p className="text-[#555] text-center mt-3 text-sm">
                We have sent you an OTP on your mobile number XXXXXXXX
                {mobilenumber?.length
                  ? mobilenumber.slice(-4)
                  : registerData?.phonenumber?.toString()?.slice(-4)}
              </p>

              <div className="flex justify-center items-center mt-8 mb-5">
                <OTPInput
                  className={otpError ? "OTP-input" : "OTP-input-2"}
                  value={otp}
                  onChange={setOtp}
                  autoFocus
                  OTPLength={4}
                  otpType="any"
                  disabled={false}
                  isInputNum={true}
                />
              </div>

              {otpError && (
                <div className="flex justify-center items-center text-[#F2747F] mb-3 gap-1">
                  <TiWarningOutline />
                  <span>{otpError}</span>
                </div>
              )}

              <button
                className="bg-primary/50 text-white font-medium px-6 py-3 rounded-lg shadow-md hover:bg-primary transition duration-300 w-full"
                onClick={handleOTP}
                disabled={loading}
              >
                {loading ? "Booking..." : "Book Seat Now"}
              </button>

              {otpSent && countdown > 0 ? (
                <p className="text-sm text-gray-600 mt-3">
                  Didn’t get an OTP?{" "}
                  <span className="text-[#ff8a00] font-semibold">
                    Resend OTP in {countdown}s
                  </span>
                </p>
              ) : (
                <p className="text-sm text-gray-600 mt-3">
                  Didn’t get an OTP?{" "}
                  <span
                    className="text-[#ff8a00] cursor-pointer font-semibold"
                    onClick={sendOTP}
                  >
                    Click to resend
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TrialEnrollCard;
