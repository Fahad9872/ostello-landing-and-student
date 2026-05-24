import React from "react";
import { FiLoader } from "react-icons/fi";
import { VioletParagrapgh } from "components/auth/student/sub-components/layout";
import { TiWarningOutline } from "react-icons/ti";
import dynamic from "next/dynamic";
import { selectSignUp } from "redux/slices/signUpSlice";
import useGeoLocation from "components/hooks/useGeoLocation";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { host } from "utils/constant";
import { addAccessToken, addRefreshToken } from "redux/slices/authSlice";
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

const ModalLogin = ({ phonenumber }) => {
  const [number, setNumber] = useState(phonenumber);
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

  const checkUser = async () => {
    if (!number || number.length !== 10) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }

    try {
      const data = await axios.get(
        `${host}/users/exists?phonenumber=${number}&userType=3`
      );
      sendOTP();
    } catch (err) {
      setLogin(false);
      console.error(err);
    }
  };
  const sendOTP = async () => {
    console.log(email);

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
      await axios.get(`${host}/auth/otp/generate?phonenumber=${number}`);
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

  const verifyOTP = async () => {
    const otpValue = otp.join("");
    console.log(otpValue.toString());
    console.log(number);
    if (otpValue.length !== 4) {
      toast.error("Please enter a valid 4-digit OTP");
      return;
    }

    setLoading(true);
    toast.loading("Verifying OTP...");
    try {
      const res = await axios.post(
        `${host}/users/login/phone`,
        {
          phonenumber: Number(number),
          otp: otpValue.toString(),
          userType: 3,
        },
        config
      );

      console.log("res", res);

      const { access_token, refresh_token } = res?.data?.message;
      dispatch(addAccessToken(access_token));
      dispatch(addRefreshToken(refresh_token));

      try {
        const data = await axios.get(
          `${host}/users?phonenumber=${Number(number)}`,
          {
            headers: {
              "Access-Control-Allow-Origin": "*",
              Authorization: `Bearer ${access_token}`,
            },
          }
        );

        dispatch(addUserData(data.data.message));
        typeof window !== "undefined" &&
          window.localStorage.setItem("OWNER_ID", data.data.message?.id);
        typeof window !== "undefined" &&
          window.localStorage.setItem(
            "OWNER_PHONE",
            data.data.message?.phonenumber
          );
        typeof window !== "undefined" &&
          window.localStorage.setItem("USER_TYPE", 3);

        toast.success("Logged in successfully!");
        toast.dismiss();
        onClose();
      } catch (error) {}
    } catch (error) {
      toast.dismiss();
      toast.error(error.response.data?.message);
      console.error("Response error:", error.response);
    }
    setLoading(false);
  };

  const registerStudent = async () => {
    console.log("called");

    const otpValue = otp.join("");
    if (otpValue.length !== 4) {
      toast.error("Please enter a valid 4-digit OTP");
      return;
    }

    setLoading(true);
    toast.loading("Registering student...");
    try {
      const res = await axios.post(
        `${host}/users/student`,
        {
          name: name,
          email: email,
          phonenumber: Number(number),
          registration_source: "web",
          otp: otpValue.toString(),
        },
        config
      );
      console.log("data?.data?.message", res?.data?.message?.tokens);

      const { access_token, refresh_token } = res?.data?.message?.tokens;
      dispatch(addAccessToken(access_token));
      dispatch(addRefreshToken(refresh_token));

      try {
        const data = await axios.get(
          `${host}/users?phonenumber=${Number(number)}`,
          {
            headers: {
              "Access-Control-Allow-Origin": "*",
              Authorization: `Bearer ${access_token}`,
            },
          }
        );

        dispatch(addUserData(data.data.message));
        typeof window !== "undefined" &&
          window.localStorage.setItem("OWNER_ID", data.data.message?.id);
        typeof window !== "undefined" &&
          window.localStorage.setItem(
            "OWNER_PHONE",
            data.data.message?.phonenumber
          );
        typeof window !== "undefined" &&
          window.localStorage.setItem("USER_TYPE", 3);

        toast.success("Signe-up successfully!");
        toast.dismiss();
        onClose();
      } catch (error) {}
    } catch (error) {
      toast.dismiss();
      toast.error(error.response.data?.message);
      console.error("Response error:", error.response);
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
    <div>
      {otpSent ? (
        <>
          <div className=" text-center">
            <h1 className="text-lg sm:text-xl font-bold mt-4">
              Verify Your Phone Number
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              Enter The OTP Sent To{" "}
              <span className="font-medium">+91 {number}</span>
            </p>
          </div>

          <div className="flex justify-center space-x-2 mt-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                inputMode="numeric"
                id={`otp-input-${index}`}
                inputmode="numeric"
                type="text"
                maxLength="1"
                className="w-12 h-12 text-center border-2 border-gray-300 rounded-md text-lg focus:outline-none focus:border-purple-600"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyUp={(e) => handleFocusChange(e, index)}
              />
            ))}
          </div>

          {otpSent && countdown > 0 ? (
            <p className="text-sm text-gray-600 mt-3">
              Didn’t get a code?{" "}
              <span className="text-purple-600 cursor-pointer font-medium">
                Resend available in {countdown} sec.{" "}
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-600 mt-3">
              Didn’t get a code?{" "}
              <span
                className="text-purple-600 cursor-pointer font-medium"
                onClick={sendOTP}
              >
                Click to resend.
              </span>
            </p>
          )}
          <button
            className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition duration-300 mt-5 w-full"
            onClick={handleOTP}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </>
      ) : login ? (
        <>
          <div className=" text-center">
            <h1 className="text-lg sm:text-xl font-bold text-gray-800">
              Welcome to <span className="text-[#7D23E0] ">OSTELLO</span>
            </h1>
            <h1 className="font-medium text-xs sm:text-sm text-gray-500 text-center">
              Affordable Pricing | Best Educators | Live Classes{" "}
            </h1>
          </div>
          <div className="pt-5 w-full">
            <div className="mb-4">
              <h1 className="font-semibold text-sm sm:text-base mb-1">
                Phone Number
              </h1>
              <input
                type="number"
                inputMode="numeric"
                placeholder="Enter your phone number"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
            </div>
            <button
              className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition duration-300 w-full font-semibold disabled:opacity-50"
              onClick={checkUser}
              disabled={loading}
            >
              {loading ? "Loading..." : "Continue"}
            </button>
            {/* <h1 className='font-medium text-xs sm:text-sm text-center mt-3 text-gray-600'>Set-up an account? <button className='text-purple-600 font-semibold hover:underline' onClick={() => { setLogin(false) }}>SignUp</button></h1> */}
          </div>
        </>
      ) : (
        <>
          <div className=" text-center">
            <h1 className="text-lg sm:text-xl font-bold text-gray-800">
              Welcome to <span className="text-[#7D23E0] ">OSTELLO</span>
            </h1>
            <h1 className="font-medium text-xs sm:text-sm text-gray-500 text-center">
              Affordable Pricing | Best Educators | Live Classes{" "}
            </h1>
          </div>

          <div className="pt-5 w-full">
            <div className="mb-4">
              <h1 className="font-semibold text-sm sm:text-base mb-1">Name</h1>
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
              <h1 className="font-semibold text-sm sm:text-base mb-1">Email</h1>
              <input
                required
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <h1 className="font-semibold text-sm sm:text-base mb-1">
                Phone Number
              </h1>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
            </div>

            <button
              className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-700 transition duration-300 w-full font-semibold"
              onClick={sendOTP}
              disabled={loading}
            >
              {loading ? "Loading..." : "Continue"}
            </button>
            {/* <h1 className='font-medium text-xs sm:text-sm text-center mt-3 text-gray-600'>
                                    Already have an account?
                                    <button className='text-purple-600 font-semibold hover:underline' onClick={() => { setLogin(true) }}>Login</button>
                                </h1> */}
          </div>
        </>
      )}
    </div>
  );
};

export default ModalLogin;
