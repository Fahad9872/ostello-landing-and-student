import React, { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";
import useScreenWidth from "../../hooks/useScreenWidth";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/system";
import PhoneInput from "react-phone-number-input";
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles

// import required modules
import { EffectCards, Keyboard, Pagination, Navigation } from "swiper/modules";
import { FaArrowRight, FaCheckCircle, FaPlay } from "react-icons/fa";
import FreeTrailImage from "../../../assets/Pages/Merchant/free_trail.png";
import { phoneNumberToNumber } from "../../utils";
import { host } from "../../../utils/constant";
import axios from "axios";
import toast from "react-hot-toast";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 0,
  borderRadius: "5px",
};

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  centerMode: true,
  centerPadding: "50px", // Adjust the amount of overlap between slides
  arrows: false,
  autoplay: true,
  autoplaySpeed: 3000,
  // focusOnSelect: true,
};
const FreeTrail = () => {
  const theme = useTheme();
  const useStyle = makeStyles({
    modalBox: {
      width: "300px",
      height: "300px",
    },
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      url: "https://upload.wikimedia.org/wikipedia/en/4/4c/GokumangaToriyama.png",
      alt: "Slide 1",
    },
    {
      url: "https://pbs.twimg.com/profile_images/1366466342354751491/JyhZpbtu_400x400.jpg",
      alt: "Slide 2",
    },
    {
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDWiYvY95Xp0Lj144HS0QkfbUzJlvB7uskiqhS-8e-aF7EJCSGp1Jr5-0pqqORw4XBe_w&usqp=CAU",
      alt: "Slide 3",
    },
    {
      url: "https://upload.wikimedia.org/wikipedia/en/4/4c/GokumangaToriyama.png",
      alt: "Slide 1",
    },
    {
      url: "https://pbs.twimg.com/profile_images/1366466342354751491/JyhZpbtu_400x400.jpg",
      alt: "Slide 2",
    },
    {
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDWiYvY95Xp0Lj144HS0QkfbUzJlvB7uskiqhS-8e-aF7EJCSGp1Jr5-0pqqORw4XBe_w&usqp=CAU",
      alt: "Slide 3",
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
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

  const { modalBox } = useStyle();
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

  const handleClose = () => {
    setOpen(false);
  };

  const contents = [
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
  ];
  const { screenWidth } = useScreenWidth();
  // Track the currently playing video index
  const [activePage, setActivePage] = useState(0);

  // Function to handle play event

  // Function to handle page change

  const handlePageChange = (pageIndex) => {
    setActivePage(pageIndex);
    setPlayingIndex(null); // Pause all videos on page change
  };

  const [playingIndex, setPlayingIndex] = useState(null); // Track which video is playing
  const playerRefs = useRef([]); // Reference for all video players

  const handlePlay = (index) => {
    // Pause all other videos
    playerRefs.current.forEach((player, i) => {
      if (player && i !== index) {
        const internalPlayer = player.getInternalPlayer();
        if (internalPlayer && typeof internalPlayer.pause === "function") {
          internalPlayer.pause();
        }
      }
    });
    setPlayingIndex(index);
  };

  const handleSlideChange = () => {
    // Pause the currently playing video when the slide changes
    if (playingIndex !== null && playerRefs.current[playingIndex]) {
      const internalPlayer =
        playerRefs.current[playingIndex].getInternalPlayer();
      if (internalPlayer && typeof internalPlayer.pause === "function") {
        internalPlayer.pause();
      }
    }
    setPlayingIndex(null);
  };
  return (
    <div className="md:grid md:grid-cols-7 flex flex-col-reverse space-x-0 md:py-10 pt-10 pb-9 md:mt-8 mt-10 md:px-10">
      <div className="p-2 md:col-span-4 md:mt-0 mt-4">
        <p className="md:text-[44px] text-[#3E2C51] text-[22px] md:text-left text-center font-bold">
          Creators Earn more with <br className="md:block hidden" /> Ostello’s
          All-In-One Platform
        </p>
        <p className="md:text-[18px] text-[14px] text-[#666666] md:text-left text-center  md:w-[68%] mt-3 md:leading-[35px] leading-[25px]">
          Bring your brand, content, and audience together in one place. Launch
          your custom mobile app with no coding, tailored to fit your coaching
          style and unique needs.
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
              Start a Free Trial <FaArrowRight />
            </button>
          </div>
        )}
      </div>

      <div className="md:col-span-3    md:overflow-visible overflow-hidden">
        {/* <Swiper
          effect={"cards"}
          grabCursor={true}
          keyboard={{
            enabled: true,
            onlyInViewport: true,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={false}
          modules={[Keyboard, Pagination, Navigation, EffectCards]}
          className="mySwiper w-full md:w-[490px] md:mb-0 mb-10 p-0 md:p-0 md:h-[300px]"
          onSlideChange={handleSlideChange}
        >
          {contents?.map((item, i) => (
            <SwiperSlide key={i} className="rounded-3xl w-full md:w-[450px] ">
              <div className="relative border border-white rounded-xl overflow-hidden h-[180px] md:h-full">
                <ReactPlayer
                  ref={(el) => (playerRefs.current[i] = el)}
                  className="w-full h-full"
                  playing={i === playingIndex} // Only play the active video
                  controls={false} // Hide controls to only use the icon
                  url={item} // Your video URL
                />
                <div
                  className="absolute inset-0 flex justify-center items-center"
                  onClick={() => handlePlay(i)} // Play video only when clicking on the icon
                >
                  {playingIndex === i ? null : (
                    <FaPlay className="text-white text-4xl" />
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper> */}
        <img
          className="md:h-[350px] mx-auto "
          src={FreeTrailImage.src}
          alt=""
          srcset=""
        />
      </div>

      {/* <div className="relative">
        <Slider {...settings}>
          {[1, 2, 3, 4, 5].map((item, index) => (
            <div key={index} className="carousel-slide">
              <div className="carousel-image-container">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/4/4c/GokumangaToriyama.png"
                  alt={`Slide ${item}`}
                  className="carousel-image"
                />
                <div className="play-button-overlay">
                  <button className="play-button"></button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div> */}

      <></>
    </div>
  );
};

export default FreeTrail;
