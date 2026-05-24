import React, { useState, useEffect } from "react";
import Image from "next/image";
import axios from "axios";
import dynamic from "next/dynamic";
import banner from "../assets/Pages/SinghUp/Login.png";
import loginIcon from "../assets/Pages/SinghUp/loginIcon.png";
import { host } from "../utils/constant";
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
import { Mixpanel } from "lib/mixpanel";

const PhoneInput = dynamic(() => import("react-phone-number-input"), {
  ssr: false,
});

const StudentLogin = ({ onClose, onLoginSuccess }) => {
  const [number, setNumber] = useState("");
  const [countryValue, setCountryValue] = useState("+91");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [login, setLogin] = useState(true);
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
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const handleNumberChange = (e) => {
    const val = e.target.value.replace(/\D/g, "");
    if (val.length <= 10) {
      setNumber(val);
    }
  };

  const getFullCleanNumber = () => {
    const code = countryValue?.replace("+", "") || "91";
    return `${code}${number}`;
  };

  const checkUser = async () => {
    if (!number || number.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    try {
      const fullNumber = getFullCleanNumber();
      await axios.get(
        `${host}/users/exists?phonenumber=${fullNumber}&userType=3`,
      );
      sendOTP();
    } catch (err) {
      setLogin(false);
      console.error(err);
    }
  };

  const sendOTP = async () => {
    if (!login) {
      if (!email.includes("@") || email == "") {
        toast.error("Invalid Email.");
        return;
      }
      if (name == "") {
        toast.error("Name is Required.");
        return;
      }
    }

    setLoading(true);
    toast.loading("Sending OTP...");

    try {
      const fullNumber = getFullCleanNumber();
      await axios.get(
        `${host}/auth/otp/generate/whatsApp?phonenumber=${fullNumber}`,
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
      toast.dismiss();
    }
  };

  const verifyOTP = async () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 4) {
      toast.error("Please enter a valid 4-digit OTP");
      return;
    }

    setLoading(true);
    toast.loading("Verifying OTP...");
    try {
      const fullNumber = getFullCleanNumber();
      const res = await axios.post(
        `${host}/users/login/phone`,
        {
          phonenumber: Number(fullNumber),
          otp: otpValue.toString(),
          userType: 3,
          is_whatsApp: true,
        },
        config,
      );

      const { access_token, refresh_token } = res?.data?.message;
      dispatch(addAccessToken(access_token));
      dispatch(addRefreshToken(refresh_token));

      if (typeof window !== "undefined" && window.fbq) {
        window.fbq("track", "StudentLogin");
        window.fbq("track", "Lead", {
          content_name: "Student Login",
          status: "student_login",
          value: 0,
          currency: "INR",
        });
      }

      // --- Mixpanel & FB Tracking ---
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

      // Mixpanel Login Event
      Mixpanel.track("Student Login Success", {
        "Phone Number": fullNumber,
        "User Type": "Student",
        "Event Time": eventTimeIST,
        Date: dateOnlyIST,
        "Time Only": timeOnlyIST,
        Time: eventTimeIST,
      });

      const data = await axios.get(`${host}/users?phonenumber=${fullNumber}`, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${access_token}`,
        },
      });

      dispatch(addUserData(data.data.message));
      if (typeof window !== "undefined") {
        window.localStorage.setItem("OWNER_ID", data.data.message?.id);
        window.localStorage.setItem(
          "OWNER_PHONE",
          data.data.message?.phonenumber,
        );
        window.localStorage.setItem("USER_TYPE", 3);
        window.localStorage.setItem("ACCESS_TOKEN", access_token);
      }
      onLoginSuccess && onLoginSuccess();
      toast.success("Logged in successfully!");
      toast.dismiss();
      onClose();
    } catch (error) {
      toast.dismiss();
      toast.error(error.response.data?.message);
    }
    setLoading(false);
  };

  const registerStudent = async () => {
    const otpValue = otp.join("");
    if (otpValue.length !== 4) {
      toast.error("Please enter a valid 4-digit OTP");
      return;
    }

    setLoading(true);
    toast.loading("Registering student...");
    try {
      const fullNumber = getFullCleanNumber();
      const res = await axios.post(
        `${host}/users/student`,
        {
          name: name,
          email: email,
          phonenumber: Number(fullNumber),
          registration_source: "web",
          otp: otpValue.toString(),
          is_whatsApp: true,
        },
        config,
      );

      const { access_token, refresh_token } = res?.data?.message?.tokens;
      dispatch(addAccessToken(access_token));
      dispatch(addRefreshToken(refresh_token));

      const data = await axios.get(`${host}/users?phonenumber=${fullNumber}`, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${access_token}`,
        },
      });

      dispatch(addUserData(data.data.message));
      if (typeof window !== "undefined") {
        window.localStorage.setItem("OWNER_ID", data.data.message?.id);
        window.localStorage.setItem(
          "OWNER_PHONE",
          data.data.message?.phonenumber,
        );
        window.localStorage.setItem("USER_TYPE", 3);
        window.localStorage.setItem("ACCESS_TOKEN", access_token);
      }
      // --- Mixpanel Tracking ---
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

      // Mixpanel Register Event
      Mixpanel.track("Student Registration Success", {
        Name: name,
        Email: email,
        "Phone Number": fullNumber,
        Source: "web",
        "Event Time": eventTimeIST,
        Date: dateOnlyIST,
        "Time Only": timeOnlyIST,
        Time: eventTimeIST,
      });
      onLoginSuccess && onLoginSuccess();
      toast.success("Sign-up successfully!");
      toast.dismiss();
      onClose();
    } catch (error) {
      toast.dismiss();
      toast.error(error.response.data?.message);
    }
    setLoading(false);
  };

  const handleOTP = () => {
    if (login) {
      verifyOTP();
    } else {
      registerStudent();
    }
  };

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    let newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  };

  const handleFocusChange = (e, index) => {
    if (e.target.value && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
    if (!e.target.value && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  return (
    <div className="absolute h-screen top-0 md:top-[15vh] left-0 w-[100vw] sm:left-[15vw] sm:w-[70vw] md:rounded-xl md:h-auto bg-white shadow-lg flex flex-col sm:flex-row overflow-y-auto">
      <button
        onClick={onClose}
        className="absolute top-[2vh] right-[6vw] md:right-[2vw] text-gray-600 hover:text-black z-10"
      >
        ✕
      </button>

      <Image
        src={banner}
        height={40}
        width={40}
        className="w-full sm:w-1/2 rounded-b-xl md:rounded-br-none md:rounded-l-xl sm:rounded-l-xl h-40 md:h-auto object-fit"
        alt="banner"
      />

      <div className="flex flex-col items-center justify-center w-full md:h-auto sm:w-1/2 p-6 sm:p-10 space-y-4">
        <div className="p-3 border-2 border-gray-300 rounded-md shadow-md">
          <Image src={loginIcon} height={28} width={28} alt="login icon" />
        </div>

        {otpSent ? (
          <>
            <div className="text-center">
              <h1 className="text-lg sm:text-xl font-bold mt-4">
                Verify Your Number
              </h1>
              <div className="flex items-center justify-center gap-2 mt-2">
                <p className="text-sm sm:text-base text-gray-600">
                  Enter the 4-digit code sent via WhatsApp to
                  <span className="font-medium ml-1">
                    +{getFullCleanNumber()}
                  </span>
                </p>
                <button
                  onClick={() => setOtpSent(false)}
                  className="text-purple-600 text-xs font-bold hover:underline bg-purple-50 px-2 py-1 rounded"
                >
                  Edit
                </button>
              </div>
            </div>

            <div className="flex justify-center space-x-2 mt-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  inputMode="numeric"
                  id={`otp-input-${index}`}
                  type="text"
                  maxLength="1"
                  className="w-12 h-12 text-center border-2 border-gray-300 rounded-md text-lg focus:outline-none focus:border-purple-600"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyUp={(e) => handleFocusChange(e, index)}
                />
              ))}
            </div>

            <div className="text-center mt-3">
              {countdown > 0 ? (
                <p className="text-sm text-gray-600">
                  Resend OTP available in {countdown} sec.
                </p>
              ) : (
                <p className="text-sm text-gray-600">
                  Didn’t get a code?{" "}
                  <span
                    className="text-purple-600 cursor-pointer font-medium"
                    onClick={sendOTP}
                  >
                    Click to resend.
                  </span>
                </p>
              )}
            </div>
            <button
              className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition duration-300 mt-5 w-full"
              onClick={handleOTP}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
            <button
              onClick={() => setOtpSent(false)}
              className="bg-primary/20  px-6 py-3 rounded-lg shadow-md transition duration-300 mt-5 w-full"
            >
              Wrong number? Change it
            </button>
          </>
        ) : (
          <>
            <div className="text-center">
              <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                Welcome to <span className="text-[#7D23E0]">OSTELLO</span>
              </h1>
              <h1 className="font-medium text-xs sm:text-sm text-gray-500 text-center">
                Affordable Pricing | Best Educators | Live Classes
              </h1>
            </div>

            <div className="pt-5 w-full">
              {!login && (
                <>
                  <div className="mb-4">
                    <h1 className="font-semibold text-sm sm:text-base mb-1">
                      Name
                    </h1>
                    <input
                      required
                      type="text"
                      placeholder="Enter your name"
                      className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="mb-4">
                    <h1 className="font-semibold text-sm sm:text-base mb-1">
                      Email
                    </h1>
                    <input
                      required
                      type="email"
                      placeholder="Enter your email"
                      className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="mb-4">
                <h1 className="font-semibold text-sm sm:text-base mb-1">
                  Phone Number
                </h1>
                <div className="flex items-center p-1.5 rounded-lg border border-gray-300 focus-within:ring-2 focus-within:ring-purple-500 bg-white shadow-sm transition-all">
                  <div className="flex items-center hover:bg-gray-50 rounded px-2 cursor-pointer transition-colors group relative overflow-hidden">
                    <PhoneInput
                      className="custom-phone-input"
                      defaultCountry="IN"
                      value={countryValue}
                      onChange={setCountryValue}
                      international
                    />
                    <span className="text-sm font-bold text-gray-700 ml-1 select-none">
                      {countryValue}
                    </span>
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

                  <span className="text-gray-300 mx-2 font-light">|</span>

                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Enter phone number"
                    className="flex-1 p-2 outline-none text-sm sm:text-base font-medium placeholder:text-gray-400"
                    value={number}
                    maxLength={10}
                    onChange={handleNumberChange}
                  />
                </div>
              </div>

              <button
                className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition duration-300 w-full font-semibold disabled:opacity-50"
                onClick={login ? checkUser : sendOTP}
                disabled={loading}
              >
                {loading ? "Loading..." : "Continue"}
              </button>

              <div className="text-center mt-3">
                <p className="text-xs text-gray-500">
                  {login ? "New user?" : "Already have an account?"}{" "}
                  <button
                    className="text-purple-600 font-bold hover:underline"
                    onClick={() => {
                      setLogin(!login);
                      setOtpSent(false);
                    }}
                  >
                    {login ? "Sign Up" : "Login"}
                  </button>
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      <style jsx global>{`
        /* Hide default library input */
        .custom-phone-input .PhoneInputInput {
          display: none;
        }

        /* Stretch the invisible selector to cover code and arrow */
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

        .custom-phone-input .PhoneInputCountryIcon--square {
          width: 1.5em;
          height: 1.1em;
          position: relative;
          z-index: 1;
        }

        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
      `}</style>
    </div>
  );
};

export default StudentLogin;
