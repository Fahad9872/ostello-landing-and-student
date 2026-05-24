import React, { useRef, useState } from "react";
import useScreenWidth from "../../hooks/useScreenWidth";
import BrandImage from "../../../assets/Pages/MerchantLanding/brand.png";
import logo from "../../../assets/Pages/MerchantLanding/Logo.png";
import button from "../../../assets/Pages/MerchantLanding/button.png";
import InstituteImage from "../../../assets/Pages/MerchantLanding/instituteImage.png";
import Image from "next/image";
import { MdErrorOutline } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";
import { phoneNumberToNumber } from "../../utils";
import { host } from "../../../utils/constant";
import axios from "axios";
import toast from "react-hot-toast";

const Brand = () => {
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

  const [defaultoptionSectionShow, setDefaultSectionShow] = useState(true);
  const [optionSectionShow, setOptionSectionShow] = useState(false);
  const [instituteName, setInstituteName] = useState("");
  const [phonenumber, setPhonenumber] = useState("");
  const [name, setName] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [teacherPhonenumber, setTeacherPhonenumber] = useState("");

  const [state, setState] = useState({
    defaultoptionSectionShow: true,
    optionSectionShow: false,
    runCoachingSectionShow: false,
    mainStudentSectionShow: false,
    teachInSchool: false,
    coachingStudentSectionShow: false,
  });

  const setTrueOnly = (key) => {
    setState((prevState) => {
      // Set the specified key to true and others to false
      return Object.keys(prevState).reduce((acc, curr) => {
        acc[curr] = curr === key; // Set the specified key to true
        return acc;
      }, {});
    });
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

  const [allOptionVisible, setAllOptionVisible] = useState(false);
  const [section1Visible, setSection1Visible] = useState(false);
  const [section2Visible, setSection2Visible] = useState(false);
  const [section3Visible, setSection3Visible] = useState(false);
  const [section4Visible, setSection4Visible] = useState(false);
  const [section5Visible, setSection5Visible] = useState(false);
  const [section6Visible, setSection6Visible] = useState(false);
  const [section7Visible, setSection7Visible] = useState(false);
  const [section8Visible, setSection8Visible] = useState(false);
  const [section9Visible, setSection9Visible] = useState(false);
  const [sectionOtpVisible, setSectionOtpVisible] = useState(false);
  const [sectionThankVisible, setSectionThankVisible] = useState(false);
  const [totalStudent, seTotalStudents] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTimeout = (callback, delay) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      callback();
    }, delay);
  };

  const handleClick = () => {
    handleTimeout(() => {
      setSection1Visible(true);
      handleTimeout(() => {
        setSection2Visible(true);
        handleTimeout(() => {
          setSection3Visible(true);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  return (
    <div className="py-10  bg-[#F9F4FF] px-10 ">
      {state?.defaultoptionSectionShow ? (
        <div className="grid md:grid-cols-2   md:gap-10 items-center">
          <div className="p-3">
            <Image
              width="500"
              height="400"
              sizes="80vw"
              fetchPriority="high"
              src={BrandImage.src}
              className="md:h-[450px] w-full  "
              alt=""
            />
          </div>

          <div className="p-2 md:text-left text-center  mx-auto">
            <p className="md:text-[36px] text-[24px] text-[#3E2657] font-semibold md:w-[80%]">
              <span className="text-[#7D23E0]">Build</span> Your Brand
            </p>
            <p className="md:text-[34px] md:text-left text-[24px] text-center md:w-[80%] text-[#3E2657]">
              <span className="text-[#7D23E0]">100%</span> Owned by You
            </p>
            <p className="md:text-[16px] text-[#666666] md:w-[80%] mt-3 text-[14px] md:leading-[35px] leading-[25px]">
              Your brand, your content, your students, your application—all in
              one seamless platform. No coding required. Simply choose your
              features, get started.
            </p>

            <button
              onClick={() => {
                setTrueOnly("optionSectionShow");
                handleTimeout(() => {
                  setAllOptionVisible(true);
                }, 1000);
              }}
              className="bg-[#7D23E0] text-white py-2 px-10 mt-4 font-medium rounded-[35px] flex items-center gap-2 md:mx-0 mx-auto text-center"
            >
              Get Started <FaArrowRight />
            </button>
          </div>
        </div>
      ) : (
        <div>
          {state.optionSectionShow ? (
            <div className="">
              <div className="md:grid md:grid-cols-2 justify-between">
                <div></div>
                <div>
                  <Image
                    width="500"
                    height="400"
                    sizes="80vw"
                    fetchPriority="high"
                    src={logo.src}
                    className=" w-[180px] h-[40px] mb-3 mx-auto"
                    alt=""
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2   md:gap-10 ">
                <div className="p-2  text-center  mx-auto">
                  <p className="md:text-[36px] text-[24px] text-[#3E2657] font-semibold md:w-[80%]">
                    Hi, Welcome to Ostello’s Exclusive Marketplace –
                  </p>

                  <p className="md:text-[16px] text-[#666666] md:w-[80%] mt-3 text-[14px] md:leading-[35px] leading-[25px]">
                    With over 50,000 eager students, Ostello offers you
                    unparalleled reach, allowing students to discover and choose
                    the best courses.
                  </p>
                </div>

                <div className="p-2   mx-auto w-full">
                  <div className="bg-white rounded-md px-4 py-10 min-h-[300px]">
                    {allOptionVisible ? (
                      <div className="flex flex-col ">
                        <div className="bg-[#CEA3FC] text-white p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-3">
                          <p>
                            Ready to take the first step? Choose what best
                            defines you
                          </p>
                        </div>
                        <div className="">
                          <div
                            onClick={() => {
                              setTrueOnly("runCoachingSectionShow");
                              handleClick();
                            }}
                            className="border border-[#CEA3FC] text-[#4C4452] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] text-center md:pr-10 md:ml-auto cursor-pointer my-2"
                          >
                            <p>I run a Coaching Centre</p>
                          </div>
                          <div
                            onClick={() => {
                              setTrueOnly("mainStudentSectionShow");
                              handleClick();
                            }}
                            className="border border-[#CEA3FC] text-[#4C4452] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] text-center md:pr-10 md:ml-auto cursor-pointer my-2"
                          >
                            <p>I am a Student</p>
                          </div>
                          <div
                            onClick={() => {
                              setTrueOnly("teachInSchool");
                              handleClick();
                            }}
                            className="border border-[#CEA3FC] text-[#4C4452] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] text-center md:pr-10 md:ml-auto cursor-pointer my-2"
                          >
                            <p>I Teach in a School</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}

                    {loading && (
                      <div>
                        <div className="flex justify-center bg-[#CEA3FC] text-white py-2 w-fit px-3 rounded">
                          <span className="">Typing</span>
                          <div className="flex items-end ml-1">
                            <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce"></div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              {state.runCoachingSectionShow ? (
                <div className="">
                  <div className="md:grid md:grid-cols-2 justify-between">
                    <div></div>
                    <div>
                      <Image
                        width="500"
                        height="400"
                        sizes="80vw"
                        fetchPriority="high"
                        src={logo.src}
                        className=" w-[180px] h-[40px] mb-3 mx-auto"
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2   md:gap-10 ">
                    <div className="p-2  text-center  mx-auto">
                      <p className="md:text-[36px] text-[24px] text-[#3E2657] font-semibold md:w-[80%]">
                        Hi, Welcome to Ostello’s Exclusive Marketplace –
                      </p>

                      <p className="md:text-[16px] text-[#666666] md:w-[80%] mt-3 text-[14px] md:leading-[35px] leading-[25px]">
                        With over 50,000 eager students, Ostello offers you
                        unparalleled reach, allowing students to discover and
                        choose the best courses.
                      </p>
                    </div>

                    <div className="p-2   mx-auto w-full">
                      <div className="bg-white rounded-md px-4 py-10 flex flex-col  min-h-[300px]">
                        <div className="bg-[#CEA3FC] text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-3 md:ml-auto">
                          <p>I run a Coaching Centre</p>
                        </div>
                        <div className="">
                          {section1Visible && (
                            <div className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2">
                              <MdErrorOutline className="text-[30px]" />
                              <p>
                                Ostello offers you unparalleled reach, allowing
                                students to
                              </p>
                            </div>
                          )}
                          {section2Visible && (
                            <div className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2">
                              <MdErrorOutline className="text-[30px]" />
                              <p>
                                Ostello offers you unparalleled reach, allowing
                                students to
                              </p>
                            </div>
                          )}
                          {section3Visible && (
                            <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[75%] cursor-pointer  mb-3 md:ml-auto w-full">
                              <input
                                type="text"
                                onChange={(e) => {
                                  setInstituteName(e.target.value);
                                }}
                                placeholder="Institute name"
                                className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 md:w-full w-[75%] rounded-md"
                              />
                              <Image
                                onClick={() => {
                                  if (instituteName) {
                                    setTrueOnly("coachingStudentSectionShow");
                                    setSection2Visible(false);
                                    setSection3Visible(false);
                                    handleTimeout(() => {
                                      setSection9Visible(true);
                                    }, 1000);
                                  }
                                }}
                                width="45"
                                height="45"
                                sizes=""
                                fetchPriority="high"
                                src={button.src}
                                className=" w-[45px] h-[45px] ml-1 rounded-full"
                                alt=""
                              />
                            </div>
                          )}

                          {loading && (
                            <div>
                              <div className="flex justify-center bg-[#CEA3FC] text-white py-2 w-fit px-3 rounded">
                                <span className="">Typing</span>
                                <div className="flex items-end ml-1">
                                  <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                  <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                  <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce"></div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  {state.mainStudentSectionShow ? (
                    <div className="">
                      <div className="md:grid md:grid-cols-2 justify-between">
                        <div></div>
                        <div>
                          <Image
                            width="500"
                            height="400"
                            sizes="80vw"
                            fetchPriority="high"
                            src={logo.src}
                            className=" w-[180px] h-[40px] mb-3 mx-auto"
                            alt=""
                          />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2   md:gap-10 ">
                        <div className="p-2  text-center  mx-auto">
                          <p className="md:text-[36px] text-[24px] text-[#3E2657] font-semibold md:w-[80%]">
                            Hi, Welcome to Ostello’s Exclusive Marketplace –
                          </p>

                          <p className="md:text-[16px] text-[#666666] md:w-[80%] mt-3 text-[14px] md:leading-[35px] leading-[25px]">
                            With over 50,000 eager students, Ostello offers you
                            unparalleled reach, allowing students to discover
                            and choose the best courses.
                          </p>
                        </div>

                        <div className="p-2   mx-auto w-full">
                          <div className="bg-white rounded-md px-4 py-10 flex flex-col  min-h-[300px]">
                            <div className="bg-[#CEA3FC] text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                              <p>
                                Ready to take the first step? Choose what best
                                defines you
                              </p>
                            </div>
                            <div className="">
                              {section1Visible && (
                                <div className="border md:ml-auto border-[#CEA3FC] text-[#725F88] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2">
                                  <p>I am a student</p>
                                </div>
                              )}
                              {section2Visible && (
                                <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                  <p>Enter your name here</p>
                                </div>
                              )}
                              {section3Visible && (
                                <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[75%] cursor-pointer  mb-1 md:ml-auto">
                                  <input
                                    type="text"
                                    onChange={(e) => {
                                      setName(e.target.value);
                                    }}
                                    placeholder="Name"
                                    className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 md:w-full w-[75%] rounded-md"
                                  />
                                  {!section4Visible ? (
                                    <Image
                                      onClick={() => {
                                        handleTimeout(() => {
                                          setSection4Visible(true);
                                          handleTimeout(() => {
                                            setSection5Visible(true);
                                          }, 1000);
                                        }, 1000);
                                      }}
                                      width="500"
                                      height="400"
                                      sizes="80vw"
                                      fetchPriority="high"
                                      src={button.src}
                                      className=" w-[45px] h-[45px] ml-1 rounded-full"
                                      alt=""
                                    />
                                  ) : (
                                    ""
                                  )}
                                </div>
                              )}
                              {section4Visible && (
                                <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                  <p>Please share your number</p>
                                </div>
                              )}

                              {section5Visible && (
                                <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[75%] cursor-pointer  mb-1 md:ml-auto">
                                  <input
                                    type="text"
                                    onChange={(e) => {
                                      // Remove any non-digit characters
                                      const input = e.target.value.replace(
                                        /\D/g,
                                        ""
                                      );
                                      // Limit input to 10 digits
                                      if (input.length <= 10) {
                                        setPhonenumber(input);
                                      }
                                    }}
                                    onInput={(e) => {
                                      // Restrict pasting non-digit characters or input exceeding 10 digits
                                      e.target.value = e.target.value
                                        .slice(0, 10)
                                        .replace(/\D/g, "");
                                    }}
                                    placeholder="Phonenumber"
                                    className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 md:w-full w-[75%] rounded-md"
                                  />
                                  {!section6Visible ? (
                                    <Image
                                      onClick={async () => {
                                        if (phonenumber?.length) {
                                          await axios({
                                            method: "get",
                                            url: `${host}/auth/otp/generate`,
                                            params: {
                                              phonenumber:
                                                phoneNumberToNumber(
                                                  phonenumber
                                                ),
                                              // email: emailRef.current.value,
                                            },
                                            headers: {
                                              "Access-Control-Allow-Origin":
                                                "*",
                                            },
                                          })
                                            .then(() => {
                                              handleTimeout(() => {
                                                setSection6Visible(true);
                                                handleTimeout(() => {
                                                  setSectionOtpVisible(true);
                                                }, 1000);
                                              }, 1000);
                                            })
                                            .catch((err) => {
                                              console.log(err.message);
                                            });
                                        } else {
                                          toast.error(
                                            "Please enter phonenumber"
                                          );
                                        }
                                      }}
                                      width="500"
                                      height="400"
                                      sizes="80vw"
                                      fetchPriority="high"
                                      src={button.src}
                                      className=" w-[45px] h-[45px] ml-1 rounded-full"
                                      alt=""
                                    />
                                  ) : (
                                    ""
                                  )}
                                </div>
                              )}

                              {section6Visible && (
                                <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                  <p>Pleaser share you OTP</p>
                                </div>
                              )}

                              {sectionOtpVisible && (
                                <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[45%] cursor-pointer  mb-1 md:ml-auto">
                                  {otp.map((digit, index) => (
                                    <input
                                      key={index}
                                      type="text"
                                      maxLength="1"
                                      value={digit}
                                      onChange={(e) =>
                                        handleChange(e.target.value, index)
                                      }
                                      onKeyDown={(e) => handleKeyDown(e, index)}
                                      ref={(el) =>
                                        (inputRefs.current[index] = el)
                                      }
                                      className={`w-10 h-10 text-center text-lg font-semibold border-2 rounded-[10px] ${
                                        error
                                          ? "border-red-500"
                                          : "   border-[#CEA3FC]"
                                      } focus:outline-none focus:ring-2 ${
                                        error
                                          ? "focus:ring-red-500"
                                          : "focus:[#CEA3FC]"
                                      }`}
                                    />
                                  ))}

                                  <Image
                                    onClick={async () => {
                                      if (otp.some((digit) => digit === "")) {
                                        setError(true);
                                        return;
                                      }
                                      try {
                                        const { data } = await axios.post(
                                          `${host}/institute-demo`,

                                          {
                                            name: name,
                                            phonenumber: phonenumber,
                                            otp: otp.join(""),
                                            role: "student",
                                          }
                                        );

                                        setSectionThankVisible(true);

                                        handleTimeout(() => {
                                          setTrueOnly(
                                            "defaultoptionSectionShow"
                                          );
                                          setSection1Visible(false);
                                          setSection2Visible(false);
                                          setSection3Visible(false);
                                          setSection4Visible(false);
                                          setSection5Visible(false);
                                          setSection6Visible(false);
                                          setSection7Visible(false);
                                          setSection8Visible(false);
                                          setSection9Visible(false);
                                          setSectionOtpVisible(false);
                                          setSectionThankVisible(false);
                                          setOtp(new Array(4).fill(""));
                                        }, 1500);
                                      } catch (err) {
                                        console.error(err);

                                        toast.error(
                                          err?.response?.data?.message
                                        );
                                        setError(true);
                                        console.error(err);
                                      }
                                    }}
                                    width="500"
                                    height="400"
                                    sizes="80vw"
                                    fetchPriority="high"
                                    src={button.src}
                                    className=" w-[45px] h-[45px] ml-1 rounded-full"
                                    alt=""
                                  />
                                </div>
                              )}

                              {sectionThankVisible && (
                                <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                  <p>Thank You</p>
                                </div>
                              )}

                              {loading && (
                                <div>
                                  <div className="flex justify-center bg-[#CEA3FC] text-white py-2 w-fit px-3 rounded">
                                    <span className="">Typing</span>
                                    <div className="flex items-end ml-1">
                                      <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                      <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                      <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce"></div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {state.teachInSchool ? (
                        <div className="">
                          <div className="md:grid md:grid-cols-2 justify-between">
                            <div></div>
                            <div>
                              <Image
                                width="500"
                                height="400"
                                sizes="80vw"
                                fetchPriority="high"
                                src={logo.src}
                                className=" w-[180px] h-[40px] mb-3 mx-auto"
                                alt=""
                              />
                            </div>
                          </div>
                          <div className="grid md:grid-cols-2   md:gap-10 ">
                            <div className="p-2  text-center  mx-auto">
                              <p className="md:text-[36px] text-[24px] text-[#3E2657] font-semibold md:w-[80%]">
                                Hi, Welcome to Ostello’s Exclusive Marketplace –
                              </p>

                              <p className="md:text-[16px] text-[#666666] md:w-[80%] mt-3 text-[14px] md:leading-[35px] leading-[25px]">
                                With over 50,000 eager students, Ostello offers
                                you unparalleled reach, allowing students to
                                discover and choose the best courses.
                              </p>
                            </div>

                            <div className="p-2   mx-auto w-full">
                              <div className="bg-white rounded-md px-4 py-10 flex flex-col  min-h-[300px]">
                                <div className="bg-[#CEA3FC] text-white  p-[5px] px-4 rounded-md text-[16px] md:w-[80%] cursor-pointer md:pr-5 mb-1 ">
                                  <p>
                                    Ready to take the first step? Choose what
                                    best defines you
                                  </p>
                                </div>
                                <div className="">
                                  {section1Visible && (
                                    <div className="border md:ml-auto border-[#CEA3FC] text-[#725F88] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2">
                                      <p>I teach in school</p>
                                    </div>
                                  )}
                                  {section2Visible && (
                                    <div className="bg-[#CEA3FC]  text-white  p-[5px] px-4 rounded-md text-[16px] md:w-[80%] cursor-pointer md:pr-5 mb-1 ">
                                      <p>
                                        Are you looking to start your own
                                        coaching business and become a
                                        teacherprenuer?
                                      </p>
                                    </div>
                                  )}
                                  {section3Visible && (
                                    <div>
                                      <div
                                        onClick={() => {
                                          handleTimeout(() => {
                                            setSection4Visible(true);
                                            handleTimeout(() => {
                                              setSection5Visible(true);
                                            }, 1000);
                                          }, 1000);
                                        }}
                                        className="border md:ml-auto border-[#CEA3FC] text-[#725F88] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2"
                                      >
                                        <p>Yes, Definitely!</p>
                                      </div>
                                    </div>
                                  )}
                                  {section4Visible && (
                                    <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                      <p>Please share your name</p>
                                    </div>
                                  )}

                                  {section5Visible && (
                                    <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[75%] cursor-pointer  mb-1 md:ml-auto">
                                      <input
                                        type="text"
                                        onChange={(e) => {
                                          setTeacherName(e.target.value);
                                        }}
                                        placeholder="Name"
                                        className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 md:w-full w-[75%] rounded-md"
                                      />
                                      {!section6Visible ? (
                                        <Image
                                          onClick={() => {
                                            if (teacherName) {
                                              handleTimeout(() => {
                                                setSection6Visible(true);
                                                handleTimeout(() => {
                                                  setSection7Visible(true);
                                                }, 1000);
                                              }, 1000);
                                            }
                                          }}
                                          width="500"
                                          height="400"
                                          sizes="80vw"
                                          fetchPriority="high"
                                          src={button.src}
                                          className=" w-[45px] h-[45px] ml-1 rounded-full"
                                          alt=""
                                        />
                                      ) : (
                                        ""
                                      )}
                                    </div>
                                  )}

                                  {section6Visible && (
                                    <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                      <p>Please share your contact number</p>
                                    </div>
                                  )}

                                  {section7Visible && (
                                    <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[75%] cursor-pointer  mb-1 md:ml-auto">
                                      <input
                                        type="text" // Use 'text' instead of 'number' to enforce custom validation
                                        value={teacherPhonenumber}
                                        onChange={(e) => {
                                          // Remove any non-digit characters
                                          const input = e.target.value.replace(
                                            /\D/g,
                                            ""
                                          );
                                          // Limit input to 10 digits
                                          if (input.length <= 10) {
                                            setTeacherPhonenumber(input);
                                          }
                                        }}
                                        onInput={(e) => {
                                          // Restrict pasting non-digit characters or input exceeding 10 digits
                                          e.target.value = e.target.value
                                            .slice(0, 10)
                                            .replace(/\D/g, "");
                                        }}
                                        placeholder="Phone Number"
                                        className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 md:w-full w-[75%] rounded-md"
                                        maxLength={10} // Optional for extra safeguard
                                      />

                                      {!section8Visible ? (
                                        <Image
                                          onClick={async () => {
                                            if (teacherPhonenumber?.length) {
                                              await axios({
                                                method: "get",
                                                url: `${host}/auth/otp/generate`,
                                                params: {
                                                  phonenumber:
                                                    phoneNumberToNumber(
                                                      teacherPhonenumber
                                                    ),
                                                  // email: emailRef.current.value,
                                                },
                                                headers: {
                                                  "Access-Control-Allow-Origin":
                                                    "*",
                                                },
                                              })
                                                .then(() => {
                                                  handleTimeout(() => {
                                                    setSection8Visible(true);
                                                    handleTimeout(() => {
                                                      setSectionOtpVisible(
                                                        true
                                                      );
                                                    }, 1000);
                                                  }, 1000);
                                                })
                                                .catch((err) => {
                                                  console.log(err.message);
                                                });
                                            } else {
                                              toast.error(
                                                "Please enter phonenumber"
                                              );
                                            }
                                          }}
                                          width="500"
                                          height="400"
                                          sizes="80vw"
                                          fetchPriority="high"
                                          src={button.src}
                                          className=" w-[45px] h-[45px] ml-1 rounded-full"
                                          alt=""
                                        />
                                      ) : (
                                        ""
                                      )}
                                    </div>
                                  )}

                                  {section8Visible && (
                                    <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                      <p>Pleaser share you OTP</p>
                                    </div>
                                  )}

                                  {sectionOtpVisible && (
                                    <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[45%] cursor-pointer  mb-1 md:ml-auto">
                                      {otp.map((digit, index) => (
                                        <input
                                          key={index}
                                          type="text"
                                          maxLength="1"
                                          value={digit}
                                          onChange={(e) =>
                                            handleChange(e.target.value, index)
                                          }
                                          onKeyDown={(e) =>
                                            handleKeyDown(e, index)
                                          }
                                          ref={(el) =>
                                            (inputRefs.current[index] = el)
                                          }
                                          className={`w-10 h-10 text-center text-lg font-semibold border-2 rounded-[10px] ${
                                            error
                                              ? "border-red-500"
                                              : "   border-[#CEA3FC]"
                                          } focus:outline-none focus:ring-2 ${
                                            error
                                              ? "focus:ring-red-500"
                                              : "focus:[#CEA3FC]"
                                          }`}
                                        />
                                      ))}

                                      {!sectionThankVisible && (
                                        <Image
                                          onClick={async () => {
                                            if (
                                              otp.some((digit) => digit === "")
                                            ) {
                                              setError(true);
                                              return;
                                            }
                                            try {
                                              const { data } = await axios.post(
                                                `${host}/institute-demo`,

                                                {
                                                  name: teacherName,
                                                  phonenumber:
                                                    teacherPhonenumber,
                                                  otp: otp.join(""),
                                                  role: "teacher",
                                                }
                                              );

                                              setSectionThankVisible(true);

                                              handleTimeout(() => {
                                                setTrueOnly(
                                                  "defaultoptionSectionShow"
                                                );
                                                setSection1Visible(false);
                                                setSection2Visible(false);
                                                setSection3Visible(false);
                                                setSection4Visible(false);
                                                setSection5Visible(false);
                                                setSection6Visible(false);
                                                setSection7Visible(false);
                                                setSection8Visible(false);
                                                setSection9Visible(false);
                                                setSectionOtpVisible(false);
                                                setSectionThankVisible(false);
                                                setOtp(new Array(4).fill(""));
                                              }, 1500);
                                            } catch (err) {
                                              console.error(err);

                                              toast.error(
                                                err?.response?.data?.message
                                              );
                                              setError(true);
                                              console.error(err);
                                            }
                                          }}
                                          width="500"
                                          height="400"
                                          sizes="80vw"
                                          fetchPriority="high"
                                          src={button.src}
                                          className=" w-[45px] h-[45px] ml-1 rounded-full"
                                          alt=""
                                        />
                                      )}
                                    </div>
                                  )}

                                  {sectionThankVisible && (
                                    <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                      <p>Thank You</p>
                                    </div>
                                  )}

                                  {loading && (
                                    <div>
                                      <div className="flex justify-center bg-[#CEA3FC] text-white py-2 w-fit px-3 rounded">
                                        <span className="">Typing</span>
                                        <div className="flex items-end ml-1">
                                          <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                          <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                          <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce"></div>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          {state.coachingStudentSectionShow ? (
                            <div className="">
                              <div className="md:grid md:grid-cols-2 justify-between">
                                <div>
                                  <p className="text-[#3E2C51] text-[32px] text-center">
                                    Hi, {instituteName}
                                  </p>
                                </div>
                                <div>
                                  <Image
                                    width="500"
                                    height="400"
                                    sizes="80vw"
                                    fetchPriority="high"
                                    src={logo.src}
                                    className=" w-[180px] h-[40px] mb-3 mx-auto"
                                    alt=""
                                  />
                                </div>
                              </div>
                              <div className="grid md:grid-cols-2   md:gap-10 ">
                                <div className="p-3">
                                  <Image
                                    width="500"
                                    height="400"
                                    sizes="80vw"
                                    fetchPriority="high"
                                    src={InstituteImage.src}
                                    className="md:h-[380px] md:w-[370px]  mx-auto"
                                    alt=""
                                  />
                                </div>

                                <div className="p-2   mx-auto w-full">
                                  <div className="bg-white rounded-md px-4 py-10 min-h-[300px]">
                                    <div>
                                      {section9Visible ? (
                                        <div className="flex flex-col ">
                                          <div className="bg-[#CEA3FC] text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-3 md:ml-auto">
                                            <p>{instituteName}</p>
                                          </div>
                                          <div className="">
                                            <div className="border border-[#CEA3FC] bg-[#8F62C0] text-white p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2">
                                              <p>
                                                How many students are you
                                                teaching?
                                              </p>
                                            </div>

                                            <div
                                              onClick={() => {
                                                if (!section2Visible) {
                                                  setSection2Visible(true);
                                                  seTotalStudents(50);
                                                  handleTimeout(() => {
                                                    setSection3Visible(true);
                                                  }, 1000);
                                                }
                                              }}
                                              className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2 md:ml-auto"
                                            >
                                              <p>0 - 50 Students</p>
                                            </div>
                                            <div
                                              onClick={() => {
                                                if (!section2Visible) {
                                                  setSection2Visible(true);
                                                  seTotalStudents(200);
                                                  handleTimeout(() => {
                                                    setSection3Visible(true);
                                                  }, 1000);
                                                }
                                              }}
                                              className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2 md:ml-auto"
                                            >
                                              <p>50 - 250 Students</p>
                                            </div>
                                            <div
                                              onClick={() => {
                                                if (!section2Visible) {
                                                  setSection2Visible(true);
                                                  seTotalStudents(250);
                                                  handleTimeout(() => {
                                                    setSection3Visible(true);
                                                  }, 1000);
                                                }
                                              }}
                                              className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 rounded-md text-[16px] md:w-[75%] flex items-center gap-2 md:pr-10  cursor-pointer my-2 md:ml-auto"
                                            >
                                              <p>250+ Students</p>
                                            </div>

                                            {section2Visible && (
                                              <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                                <p>Enter your name here</p>
                                              </div>
                                            )}
                                            {section3Visible && (
                                              <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[75%] cursor-pointer  mb-1 md:ml-auto">
                                                <input
                                                  type="text"
                                                  onChange={(e) => {
                                                    setName(e.target.value);
                                                  }}
                                                  placeholder="Name"
                                                  className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 md:w-full w-[75%] rounded-md"
                                                />
                                                {!section4Visible ? (
                                                  <Image
                                                    onClick={() => {
                                                      handleTimeout(() => {
                                                        setSection4Visible(
                                                          true
                                                        );
                                                        handleTimeout(() => {
                                                          setSection5Visible(
                                                            true
                                                          );
                                                        }, 1000);
                                                      }, 1000);
                                                    }}
                                                    width="500"
                                                    height="400"
                                                    sizes="80vw"
                                                    fetchPriority="high"
                                                    src={button.src}
                                                    className=" w-[45px] h-[45px] ml-1 rounded-full"
                                                    alt=""
                                                  />
                                                ) : (
                                                  ""
                                                )}
                                              </div>
                                            )}
                                            {section4Visible && (
                                              <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                                <p>Please share your number</p>
                                              </div>
                                            )}

                                            {section5Visible && (
                                              <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[75%] cursor-pointer  mb-1 md:ml-auto">
                                                <input
                                                  type="text"
                                                  onChange={(e) => {
                                                    // Remove any non-digit characters
                                                    const input =
                                                      e.target.value.replace(
                                                        /\D/g,
                                                        ""
                                                      );
                                                    // Limit input to 10 digits
                                                    if (input.length <= 10) {
                                                      setPhonenumber(input);
                                                    }
                                                  }}
                                                  onInput={(e) => {
                                                    // Restrict pasting non-digit characters or input exceeding 10 digits
                                                    e.target.value =
                                                      e.target.value
                                                        .slice(0, 10)
                                                        .replace(/\D/g, "");
                                                  }}
                                                  placeholder="Phonenumber"
                                                  className="border border-[#CEA3FC] text-[#725F88] p-[5px] px-4 md:w-full w-[75%] rounded-md"
                                                />
                                                {!section6Visible ? (
                                                  <Image
                                                    onClick={async () => {
                                                      if (phonenumber?.length) {
                                                        await axios({
                                                          method: "get",
                                                          url: `${host}/auth/otp/generate`,
                                                          params: {
                                                            phonenumber:
                                                              phoneNumberToNumber(
                                                                phonenumber
                                                              ),
                                                            // email: emailRef.current.value,
                                                          },
                                                          headers: {
                                                            "Access-Control-Allow-Origin":
                                                              "*",
                                                          },
                                                        })
                                                          .then(() => {
                                                            handleTimeout(
                                                              () => {
                                                                setSection6Visible(
                                                                  true
                                                                );
                                                                handleTimeout(
                                                                  () => {
                                                                    setSectionOtpVisible(
                                                                      true
                                                                    );
                                                                  },
                                                                  1000
                                                                );
                                                              },
                                                              1000
                                                            );
                                                          })
                                                          .catch((err) => {
                                                            console.log(
                                                              err.message
                                                            );
                                                          });
                                                      } else {
                                                        toast.error(
                                                          "Please enter phonenumber"
                                                        );
                                                      }
                                                    }}
                                                    width="500"
                                                    height="400"
                                                    sizes="80vw"
                                                    fetchPriority="high"
                                                    src={button.src}
                                                    className=" w-[45px] h-[45px] ml-1 rounded-full"
                                                    alt=""
                                                  />
                                                ) : (
                                                  ""
                                                )}
                                              </div>
                                            )}

                                            {section6Visible && (
                                              <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                                <p>Pleaser share you OTP</p>
                                              </div>
                                            )}

                                            {sectionOtpVisible && (
                                              <div className=" md:p-2 flex justify-between rounded-md text-[16px] md:w-[45%] cursor-pointer  mb-1 md:ml-auto">
                                                {otp.map((digit, index) => (
                                                  <input
                                                    key={index}
                                                    type="text"
                                                    maxLength="1"
                                                    value={digit}
                                                    onChange={(e) =>
                                                      handleChange(
                                                        e.target.value,
                                                        index
                                                      )
                                                    }
                                                    onKeyDown={(e) =>
                                                      handleKeyDown(e, index)
                                                    }
                                                    ref={(el) =>
                                                      (inputRefs.current[
                                                        index
                                                      ] = el)
                                                    }
                                                    className={`w-10 h-10 text-center text-lg font-semibold border-2 rounded-[10px] ${
                                                      error
                                                        ? "border-red-500"
                                                        : "   border-[#CEA3FC]"
                                                    } focus:outline-none focus:ring-2 ${
                                                      error
                                                        ? "focus:ring-red-500"
                                                        : "focus:[#CEA3FC]"
                                                    }`}
                                                  />
                                                ))}

                                                <Image
                                                  onClick={async () => {
                                                    if (
                                                      otp.some(
                                                        (digit) => digit === ""
                                                      )
                                                    ) {
                                                      setError(true);
                                                      return;
                                                    }
                                                    try {
                                                      const { data } =
                                                        await axios.post(
                                                          `${host}/institute-demo`,

                                                          {
                                                            name: name,
                                                            phonenumber:
                                                              phonenumber,
                                                            otp: otp.join(""),
                                                            role: "student",
                                                            number_of_students:
                                                              totalStudent,
                                                            institute_name:
                                                              instituteName,
                                                          }
                                                        );

                                                      setSectionThankVisible(
                                                        true
                                                      );

                                                      handleTimeout(() => {
                                                        setTrueOnly(
                                                          "defaultoptionSectionShow"
                                                        );
                                                        setSection1Visible(
                                                          false
                                                        );
                                                        setSection2Visible(
                                                          false
                                                        );
                                                        setSection3Visible(
                                                          false
                                                        );
                                                        setSection4Visible(
                                                          false
                                                        );
                                                        setSection5Visible(
                                                          false
                                                        );
                                                        setSection6Visible(
                                                          false
                                                        );
                                                        setSection7Visible(
                                                          false
                                                        );
                                                        setSection8Visible(
                                                          false
                                                        );
                                                        setSection9Visible(
                                                          false
                                                        );
                                                        setSectionOtpVisible(
                                                          false
                                                        );
                                                        setSectionThankVisible(
                                                          false
                                                        );
                                                        setOtp(
                                                          new Array(4).fill("")
                                                        );
                                                        setName("");
                                                        setPhonenumber("");
                                                        setTeacherName("");
                                                        setTeacherPhonenumber(
                                                          ""
                                                        );
                                                        setInstituteName("");
                                                      }, 1500);
                                                    } catch (err) {
                                                      console.error(err);

                                                      toast.error(
                                                        err?.response?.data
                                                          ?.message
                                                      );
                                                      setError(true);
                                                      console.error(err);
                                                    }
                                                  }}
                                                  width="500"
                                                  height="400"
                                                  sizes="80vw"
                                                  fetchPriority="high"
                                                  src={button.src}
                                                  className=" w-[45px] h-[45px] ml-1 rounded-full"
                                                  alt=""
                                                />
                                              </div>
                                            )}

                                            {sectionThankVisible && (
                                              <div className="bg-[#CEA3FC]  text-white text-center p-[5px] px-4 rounded-md text-[16px] md:w-[75%] cursor-pointer md:pr-10 mb-1 ">
                                                <p>Thank You</p>
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      ) : (
                                        ""
                                      )}
                                    </div>

                                    {loading && (
                                      <div>
                                        <div className="flex justify-center bg-[#CEA3FC] text-white py-2 w-fit px-3 rounded">
                                          <span className="">Typing</span>
                                          <div className="flex items-end ml-1">
                                            <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                            <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                            <div className="h-[5px] w-[5px] mr-1 bg-white rounded-full animate-bounce"></div>
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Brand;
