import { PlayCircleFilled } from "@ant-design/icons";
import React, { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";
import Carousel from "react-elastic-carousel";
import useScreenWidth from "../../hooks/useScreenWidth";
import scale from "../../../assets/Pages/MerchantLanding/scale.png";
import Image from "next/image";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";
import PhoneInput from "react-phone-number-input";
import toast from "react-hot-toast";
import axios from "axios";
import { host } from "../../../utils/constant";
const Scale = () => {
  const contents = [
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
  ];
  const { screenWidth } = useScreenWidth();
  const [playingIndex, setPlayingIndex] = useState(null); // Track the currently playing video index
  const [activePage, setActivePage] = useState(0);

  // Function to handle play event
  const handlePlay = (index) => {
    setPlayingIndex(index); // Set the currently playing video index
  };

  // Function to handle page change
  const handlePageChange = (pageIndex) => {
    setActivePage(pageIndex);
    setPlayingIndex(null); // Pause all videos on page change
  };

  const [otp, setOtp] = useState(new Array(4).fill(""));
  const [error, setError] = useState(false);
  const inputRefs = useRef([]);

  const handleChange = (value, index) => {
    if (/^[0-9]$/.test(value)) {
      setError(false);
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Move focus to the next input
      if (index < otp.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    } else {
      setError(true);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);

      // Move focus to the previous input
      if (index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const [nameShow, setNameShow] = useState(false);
  const [numberShow, setNumberShow] = useState(false);
  const [name, setName] = useState("");
  const [otpShow, setOtpShow] = useState(false);
  const [success, setSuccess] = useState(false);

  const [value, setValue] = useState("+91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [errorText, setErrorText] = useState("");
  const handlePhoneNumber = (e) => {
    const normalizedPhoneNumber = (value, previousValue) => {
      if (!value) return value;
      const currentValue = value.replace(/[^\d]/g, "");
      const cvLength = currentValue.length;

      if (!previousValue || value.length !== previousValue.length) {
        if (cvLength < 4) return currentValue;
        else if (cvLength <= 7)
          return `${currentValue.slice(0, 3)} ${currentValue.slice(3)}`;
        else return `${currentValue.slice(0, 5)} ${currentValue.slice(5, 10)}`;
      }
    };

    e.preventDefault();
    setPhoneNumber(normalizedPhoneNumber(e.target.value, phoneNumber));
  };
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.localStorage.getItem("DEMO_PHONENUMBER")
    ) {
      setSuccess(true);
      setOpen(true);
    }
  }, []);

  const handleSubmit = async () => {
    if (otp.some((digit) => digit === "")) {
      setError(true);
      return;
    }
    try {
      const { data } = await axios.post(
        `${host}/institute-demo`,

        {
          name: name,
          phonenumber: phoneNumber,
          otp: otp.join(""),
        }
      );

      setSuccess(true);
      setOtpShow(false);
      typeof window !== "undefined" &&
        window.localStorage.setItem(
          "DEMO_PHONENUMBER",
          phoneNumberToNumber(phoneNumber)
        );
    } catch (err) {
      toast.error(err?.response?.data?.message);
      setError(true);
      console.error(err);
    }
  };

  return (
    <div className="md:grid md:grid-cols-2 flex flex-col-reverse space-x-0 py-10 md:px-10 px-5">
      <div className="p-2 md:text-left text-center">
        <p className="md:text-[38px] text-[24px] text-[#3E2C51] font-semibold">
          Scale Faster with Ostello’s Exclusive Marketplace –
        </p>
        <p className="md:text-[18px] text-[14px] text-[#725F88] md:w-[80%] mt-3 md:leading-[35px] leading-[25px]">
          With a network of over 50,000 students, Ostello empowers you to
          showcase your best courses and attract the right audience. Gain
          high-quality leads delivered directly to your dashboard, ensuring
          seamless growth for your business.
        </p>

        {open ? (
          <div className="flex items-center md:gap-5 gap-2 lg:w-4/4 mt-3">
            {nameShow ? (
              <div className="flex items-center gap-2">
                <div
                  className={` h-10 px-2 border rounded-[10px] my-2 border-[#7D23E0] lg:w-[280px] w-full flex items-center md:text-[20px] text-[16px] text-[#8E8E8E] `}
                >
                  <input
                    type="text"
                    placeholder="Enter your Name "
                    className="flex-1 focus:outline-none focus:border-0 text-[14px] w-full md:text-[16px]"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                  />
                </div>

                <button
                  onClick={() => {
                    if (name?.length) {
                      setNumberShow(true);
                      setNameShow(false);
                    } else {
                      toast.error("Please enter your name");
                    }
                  }}
                  className="bg-[#7D23E0] text-white py-2.5 px-4  font-medium rounded-[35px] "
                >
                  Next
                </button>
              </div>
            ) : numberShow ? (
              <div className="flex items-center gap-2">
                <div
                  className={` h-10 px-2 border rounded-[10px] my-2 border-[#7D23E0] lg:w-[280px] w-full flex items-center md:text-[20px] text-[16px] text-[#8E8E8E] `}
                >
                  <PhoneInput
                    className="w-10"
                    placeholder="Enter your mobile number"
                    defaultCountry="IN"
                    value={value}
                    onChange={setValue}
                    international
                  />
                  <p className="py-2 ml-[-8px] md:text-[18px] text-[16px]">
                    {value}
                  </p>
                  <p className=" text-2xl text-gray">|</p>
                  <input
                    type="text"
                    placeholder="Enter your Phone No "
                    className="flex-1 focus:outline-none focus:border-0 text-[14px] w-full md:text-[16px]"
                    onChange={(e) => handlePhoneNumber(e)}
                    value={phoneNumber}
                  />
                </div>

                <button
                  onClick={async () => {
                    if (phoneNumber?.length) {
                      await axios({
                        method: "get",
                        url: `${host}/auth/otp/generate`,
                        params: {
                          phonenumber: phoneNumberToNumber(phoneNumber),
                          // email: emailRef.current.value,
                        },
                        headers: {
                          "Access-Control-Allow-Origin": "*",
                        },
                      })
                        .then(() => {
                          setNumberShow(false);
                          setOtpShow(true);
                        })
                        .catch((err) => {
                          console.log(err.message);
                        });
                    } else {
                      toast.error("Please enter phonenumber");
                    }
                  }}
                  className="bg-[#7D23E0] text-white py-2.5 px-4  font-medium rounded-[35px] "
                >
                  Verify
                </button>
              </div>
            ) : otpShow ? (
              <div className="flex items-end gap-2">
                <div>
                  <p className="text-[14px]">Enter OTP</p>
                  <div className="flex space-x-4">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        type="text"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleChange(e.target.value, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        ref={(el) => (inputRefs.current[index] = el)}
                        className={`w-9 h-9 text-center text-lg font-semibold border-2 rounded-[10px] ${
                          error ? "border-red-500" : "  border-[#7D23E0]"
                        } focus:outline-none focus:ring-2 ${
                          error ? "focus:ring-red-500" : "focus:[#7D23E0]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleSubmit}
                  className="bg-[#7D23E0] text-white py-2.5 px-4  font-medium rounded-[35px] h-full"
                >
                  Book Demo
                </button>
              </div>
            ) : success ? (
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-6 py-3 text-lg font-semibold text-purple-600 bg-purple-100 rounded-full shadow-md hover:bg-purple-200 transition">
                  Your Demo has been Booked
                  <FaCheckCircle className="text-purple-600" size={20} />
                </button>
              </div>
            ) : (
              ""
            )}
          </div>
        ) : (
          <div className="md:text-left text-center w-fit md:mx-0 mx-auto">
            <button
              onClick={() => {
                setOpen(true);
                setNameShow(true);
              }}
              className="bg-[#7D23E0] text-white py-3 px-4 mt-4 font-medium rounded-[35px]  flex items-center gap-2"
            >
              Start Now <FaArrowRight />
            </button>
          </div>
        )}
      </div>

      <div className="p-3">
        <Image
          width="500"
          height="400"
          sizes="(max-width: 768px) 80vw,
          (max-width: 1200px) 30vw,
          23vw"
          fetchPriority="high"
          src={scale.src}
          className="md:h-[480px] md:w-[480px]  "
          alt=""
        />
      </div>
    </div>
  );
};

export default Scale;
