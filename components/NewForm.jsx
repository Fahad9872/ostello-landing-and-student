import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { host } from "../utils/constant";
import { FaAngleRight, FaCheckCircle, FaRegCircle } from "react-icons/fa";
import { Checkbox } from "antd";
import { RiComputerLine } from "react-icons/ri";
import { IoLocationOutline } from "react-icons/io5";
import toast from "react-hot-toast";
import { phoneNumberToNumber } from "./utils";
import {
  addAccessToken,
  addRefreshToken,
  addUserData,
  authSelector,
} from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import useGeoLocation from "./hooks/useGeoLocation";

const boardData = [
  "CBSE",
  "ICSE",
  "State",
  "IGCSE",
  "NIOS",
  "AS/A levels",
  "International Baccalaureate",
];

const stateBoardData = [
  "UP Board",
  "Rajasthan Board",
  "Jharkhand Board",
  "Maharashtra State Board",
  "Gujarat State Board",
  "Karnataka State Board",
];

const classData = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

const classesCategory = [
  {
    name: "No Preference",
    value: "no_pref",
  },
  {
    name: "One on one/ Private Tutions",
    value: "one_on_one",
  },
  {
    name: "Group Classes",
    value: "group",
  },
];
const classesTimeData = ["Any day", "Weekday", "Weekend"];
const classesStartData = [
  {
    name: "Within a month",
    value: "within_a_month",
  },
  {
    name: "Not sure, just want to look at options",
    value: "not_sure",
  },
  {
    name: "Immediately",
    value: "immediately",
  },
];

const NewForm = () => {
  const router = useRouter();

  const [classValue, setClassValue] = useState("");

  useEffect(() => {
    const parts = router?.query?.class?.split("-");
    if (parts?.length) {
      const capitalizedWord =
        parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
      if (capitalizedWord) {
        setClassValue(capitalizedWord + " " + parts[1]);
      }
    }
  }, [router?.query?.class]);

  const [page, setPage] = useState(1);
  const [page1, setPage1] = useState(true);
  const [page2, setPage2] = useState(false);
  const [page3, setPage3] = useState(false);
  const [page4, setPage4] = useState(false);
  const [page5, setPage5] = useState(false);

  const [domainShow, setDomainShow] = useState(false);
  const [domain, setDomain] = useState("");

  const [boardShow, setBoardShow] = useState(false);
  const [board, setBoard] = useState("");
  const [pincode, setPincode] = useState("");
  const [state, setState] = useState(false);
  const [stateName, setStateName] = useState("");
  const [classes, setClasses] = useState("");
  const [classCategory, setClassCategory] = useState("");
  const [classType, setClassType] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");

  const [classTime, setClassTime] = useState("");
  const [classStart, setClassStart] = useState("");

  const [value, setValue] = useState(260);
  const dispatch = useDispatch();
  console.log(classValue);

  useEffect(() => {
    if (router?.query?.class?.length) {
      if (classValue) {
        if (
          classValue == "Class 6" ||
          classValue == "Class 7" ||
          classValue == "Class 8" ||
          classValue == "Class 9" ||
          classValue == "Class 10" ||
          classValue == "Class 11" ||
          classValue == "Class 12"
        ) {
          setClasses(classValue);
        } else {
          router.push("/");
        }
      }
    }
  }, [classValue, router?.query?.class?.length, router]);

  console.log(classes, classValue);

  const handleChange = (list) => {
    if (subjects?.filter((element) => element === list)?.length > 0) {
      setSubjects(subjects?.filter((element) => element !== list));
    } else {
      setSubjects([...subjects, list]);
    }
  };
  const handleChangeSlide = (event) => {
    setValue(event.target.value);
  };

  const [subjects, setSubjects] = useState([]);
  const [subjectsData, setSubjectsData] = useState([]);

  useEffect(() => {
    const run = async () => {
      try {
        const { data } = await axios.get(
          `${host}/selection/getsubjectsForBoard?board=${board}`
        );
        console.log(data);
        setSubjectsData(data?.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (board) {
      if (board !== "State") {
        run();
      }
    }
  }, [board]);

  useEffect(() => {
    const run = async () => {
      try {
        const { data } = await axios.get(
          `${host}/selection/getsubjectsForBoard?board=${stateName}`
        );
        console.log(data);
        setSubjectsData(data?.data);
      } catch (err) {
        // console.error(err);
      }
    };

    if (stateName) {
      run();
    }
  }, [stateName]);

  const [OTP, setOTP] = useState("");
  const [error, setError] = useState("");
  const [otpSec, setOtpSec] = useState(30);
  const [otpSent, setOtpSent] = useState(false);
  const [otpSentOnce, setOtpSentOnce] = useState(false);
  const otpSecRef = useRef(otpSec);
  const { isAuthenticated, userData } = useSelector(authSelector);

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

  const [disable, setDisable] = useState(true);

  useEffect(() => {
    if (name && email && number) {
      setDisable(false);
    } else {
      setDisable(true);
    }
  }, [name, email, number]);

  console.log(disable);

  const randomNumberRef = useRef(null);

  const [randomNumbers, setRandomNumbers] = useState("");

  useEffect(() => {
    if (!randomNumberRef.current) {
      const date = new Date();
      const randomNumber = `${
        pincode?.toString().split("").reverse().join("").slice(0, 3) * 101
      }${9876}${date.getDate()}${date.getMonth()}${date.getHours()}${date.getMinutes()}${date.getSeconds()}`;

      randomNumberRef.current = randomNumber;
    }
  }, [pincode]);

  useEffect(() => {
    const run = async () => {
      try {
        const { data } = await axios.get(
          `${host}/analytics/googleAnalyticsCode`
        );
        console.log(data);
        setRandomNumbers(data?.message?.code?.toString());
      } catch (err) {
        console.error(err);
      }
    };
    run();
  }, []);

  const handleData = async () => {
    setDisable(true);
    try {
      const detailsData = {
        name: name,
        phone: number,
        classname: classes,
        email: email,
        pincode: pincode,
        board: board,
        subjects: subjects,
        whentostartcoaching: classStart,
        privateorgroup: classCategory,
        coachingmode: classType,
        type: "Academics",
        unique_id: randomNumbers,
      };
      const { data } = await axios.post(
        `${host}/forms/coaching-enquiry`,
        detailsData
      );
      console.log(data);
      toast.success(data?.message);
      if (!isAuthenticated) {
        await axios
          .get(
            `${host}/auth/otp/generate?phonenumber=${phoneNumberToNumber(
              number
            )}`
          )
          .then((res) => {
            setPage(9);
            setOtpSec(30);
            setOtpSent(true);
          })
          .catch((err) => {
            console.error(err);
            toast.error(err?.response?.data?.message);
          });
      } else {
        router.push("/");
      }
    } catch (err) {
      toast.error(err?.message);
    } finally {
      setDisable(false);
    }
  };

  const location = useGeoLocation();

  const handleOTPVerify = async () => {
    try {
      axios
        .get(`${host}/users/exists?phonenumber=${number}&userType=3`)
        .then(async (res) => {
          if (res?.data?.message?.usertype) {
            await axios
              .post(`${host}/users/login/phone`, {
                otp: OTP,
                phonenumber: parseInt(number),
                userType: 3,
              })
              .then(async ({ data }) => {
                const { access_token, refresh_token } = data.message;
                dispatch(addAccessToken(access_token));
                dispatch(addRefreshToken(refresh_token));

                axios
                  .get(`${host}/users?phonenumber=${number}`, {
                    headers: {
                      "Access-Control-Allow-Origin": "*",
                      Authorization: `Bearer ${access_token}`,
                    },
                  })
                  .then(async (res) => {
                    if (res.data.message) {
                      router.push("/");
                      if (
                        res.data.message.usertype === 1 ||
                        res.data.message.usertype === 2 ||
                        res.data.message.usertype === 6 ||
                        res.data.message.usertype === 7
                      ) {
                        dispatch(addUserData(res.data.message));
                        const { usertype, institute } = res.data.message;
                        typeof window !== "undefined" &&
                          window.localStorage.setItem(
                            "OWNER_ID",
                            res.data.message?.id
                          );
                        typeof window !== "undefined" &&
                          window.localStorage.setItem(
                            "OWNER_PHONE",
                            res.data.message?.phonenumber
                          );
                        typeof window !== "undefined" &&
                          window.localStorage.setItem(
                            "USER_TYPE",
                            res.data.message.usertype
                          );
                        typeof window !== "undefined" &&
                          window.localStorage.setItem(
                            "INSTITUTE_ID",
                            res.data.message?.institute.id
                          );

                        setOTP("");
                        setError(false);
                        // redirecting user after successfully logged in...
                      } else {
                        dispatch(addUserData(res.data.message));
                        typeof window !== "undefined" &&
                          localStorage.setItem("OWNER_ID", res.data.message.id);
                        typeof window !== "undefined" &&
                          window.localStorage.setItem("USER_TYPE", "3");
                        setOTP("");
                        setError(false);
                      }
                    }
                  });
              })
              .catch((err) => {
                if (error.response.status === 417) {
                  toast.error("OTP is wrong, Check your OTP");
                  setError(true);
                  return;
                }

                toast.error(error.message);
              });
          }
        })
        .catch(async (err) => {
          //sign up with otp verify
          try {
            const data = {
              name: name,
              phonenumber: phoneNumberToNumber(number),
              location: {
                pincode: pincode,
                area: location?.area,
              },
              usertype: 3,
              grade: classes,
              registrationsource: "web",
            };

            console.log(data);

            await axios
              .get(
                `${host}/auth/otp/verify?phonenumber=${phoneNumberToNumber(
                  number
                )}&otp=${OTP}`
              )
              .then(async (res) => {
                try {
                  await axios
                    .post(`${host}/users/register`, data)
                    .then(async ({ data }) => {
                      console.log(access_token, refresh_token);
                      const { access_token, refresh_token } = data.message;
                      dispatch(addAccessToken(access_token));
                      dispatch(addRefreshToken(refresh_token));

                      typeof window !== "undefined" &&
                        localStorage.setItem("OWNER_ID", res.data.message.id);
                      typeof window !== "undefined" &&
                        window.localStorage.setItem("USER_TYPE", "3");
                      //Enquiry Data submitted functions
                      axios
                        .get(`${host}/users?phonenumber=${number}`, {
                          headers: {
                            "Access-Control-Allow-Origin": "*",
                            Authorization: `Bearer ${access_token}`,
                          },
                        })
                        .then(async (res) => {
                          dispatch(addUserData(res.data.message));
                          router.push("/");
                          localStorage.setItem("OWNER_ID", res.data.message.id);
                        })
                        .catch((err) => {
                          console.error(err);
                        });
                    })
                    .catch((error) => {
                      toast.error(error.message);
                      console.log(error);
                    });
                } catch (error) {
                  if (error.response.status === 417) {
                    toast.error("OTP is wrong, Check your OTP");
                    setError(true);
                    return;
                  }

                  toast.error(error.message);
                }
              })
              .catch((err) => {
                if (err.response.status === 417) {
                  toast.error("OTP is wrong, Check your OTP");
                  setError(true);
                  return;
                }

                toast.error(err.message);
              });

            // toast.success("Signed Up Successfully");
            //After signup login functions
          } catch (error) {
            if (error.response.status === 417) {
              toast.error("OTP is wrong, Check your OTP");
              setError(true);
              return;
            }

            toast.error(error.message);
          }
        });
    } catch (error) {
      if (error.response.status === 417) {
        toast.error("OTP is wrong, Check your OTP");
        setError(true);
        return;
      }

      toast.error(error.message);
    }
  };

  return (
    <div className="md:w-[750px] p-10 border-2 border-light-gray mx-auto shadow-md bg-white">
      <div>
        <p className="text-[20px] font-bold text-center">
          Find Best {classes} Tuition
        </p>
      </div>
      {page === 1 ? (
        <div className="text-center">
          <p className="py-3">What is your pincode</p>
          <input
            type="number"
            onChange={(e) => {
              setPincode(e.target.value);
            }}
            className="border border-2 border-gray/20 rounded px-1 py-2 w-full"
            placeholder="Enter your pincode"
          />

          <div className="flex items-center justify-between mt-5 ">
            <div></div>
            <div
              onClick={() => {
                if (pincode?.length > 0) {
                  setPage(2);
                } else {
                  return;
                }
              }}
              className="bg-black text-white flex gap-2 items-center py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              <p>Next</p>
              <FaAngleRight />
            </div>
          </div>
        </div>
      ) : page === 2 ? (
        <div className=" ">
          <p className="text-[20px] my-3 text-center">
            Which Class are you looking for?{" "}
          </p>
          {classData.map((item, i) => {
            return (
              <div
                key={i}
                onClick={() => {
                  setClasses(item);
                }}
                className="flex cursor-pointer items-center justify-between text-[16px]"
              >
                <p>{item}</p>
                <div className="">
                  {item === classes ? (
                    <FaCheckCircle className="text-[#1890ff]" />
                  ) : (
                    <FaRegCircle />
                  )}
                </div>
              </div>
            );
          })}

          <div className="flex items-center justify-between mt-5 ">
            <div
              onClick={() => {
                setPage(1);
              }}
              className="bg-black text-white py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              Back
            </div>
            <div
              onClick={() => {
                if (classes?.length > 0) {
                  setPage(3);
                } else {
                  return;
                }
              }}
              className="bg-black text-white flex gap-2 items-center py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              <p>Next</p>
              <FaAngleRight />
            </div>
          </div>
        </div>
      ) : page === 3 ? (
        <div className=" ">
          {state ? (
            <div className=" ">
              <p className="text-[20px] my-3 text-center">
                Which board of education are you looking for?{" "}
              </p>
              {stateBoardData.map((item, i) => {
                return (
                  <div
                    key={i}
                    onClick={() => {
                      setStateName(item);
                      setSubjects([]);
                    }}
                    className="flex cursor-pointer items-center justify-between text-[16px]"
                  >
                    <p>{item}</p>
                    <div className="">
                      {item === stateName ? (
                        <FaCheckCircle className="text-[#1890ff]" />
                      ) : (
                        <FaRegCircle />
                      )}
                    </div>
                  </div>
                );
              })}

              <div className="flex items-center justify-between mt-5 ">
                <div
                  onClick={() => {
                    setState(false);
                  }}
                  className="bg-black text-white py-2 px-3 text-[18px] rounded cursor-pointer"
                >
                  Back
                </div>
                <div
                  onClick={() => {
                    if (board?.length > 0) {
                      setPage(4);
                    } else {
                      return;
                    }
                  }}
                  className="bg-black text-white flex gap-2 items-center py-2 px-3 text-[18px] rounded cursor-pointer"
                >
                  <p>Next</p>
                  <FaAngleRight />
                </div>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-[20px] my-3 text-center">
                Which board of education are you looking for?{" "}
              </p>
              {boardData.map((item, i) => {
                return (
                  <div
                    key={i}
                    onClick={() => {
                      setBoard(item);
                      setSubjects([]);
                    }}
                    className="flex cursor-pointer items-center justify-between text-[16px]"
                  >
                    <p>{item}</p>
                    <div className="">
                      {item === board ? (
                        <FaCheckCircle className="text-[#1890ff]" />
                      ) : (
                        <FaRegCircle />
                      )}
                    </div>
                  </div>
                );
              })}

              <div className="flex items-center justify-between mt-5 ">
                <div
                  onClick={() => {
                    setPage(2);
                  }}
                  className="bg-black text-white py-2 px-3 text-[18px] rounded cursor-pointer"
                >
                  Back
                </div>
                <div
                  onClick={() => {
                    if (board?.length > 0) {
                      if (board === "State") {
                        setState(true);
                        console.log(state);
                      } else {
                        setState(false);
                        setPage(4);
                        console.log(state);
                      }
                    } else {
                      return;
                    }
                  }}
                  className="bg-black text-white flex gap-2 items-center py-2 px-3 text-[18px] rounded cursor-pointer"
                >
                  <p>Next</p>
                  <FaAngleRight />
                </div>
              </div>
            </div>
          )}
        </div>
      ) : page === 4 ? (
        <div className="">
          <p className="text-[20px] my-3 text-center">
            Which of the following {board} subjects do you need tuition for?{" "}
          </p>
          <div className="grid grid-cols-2 space-x-0 max-h-[350px] overflow-y-scroll">
            {subjectsData?.map((option, i) => (
              <div
                onClick={() => {
                  handleChange(option);
                }}
                className="flex  gap-2 cursor-pointer"
                key={i}
              >
                <Checkbox
                  className="text-[16px]"
                  checked={
                    subjects?.filter((element) => element === option)?.length >
                    0
                      ? true
                      : false
                  }
                ></Checkbox>
                <p className="text-[16px]">{option}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-5 ">
            <div
              onClick={() => {
                setPage(3);
              }}
              className="bg-black text-white py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              Back
            </div>
            <div
              onClick={() => {
                if (subjects?.length) {
                  setPage(5);
                } else {
                  return;
                }
              }}
              className="bg-black text-white flex gap-2 items-center py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              <p>Next</p>
              <FaAngleRight />
            </div>
          </div>
        </div>
      ) : page === 5 ? (
        <div className="">
          <p className="text-[20px] my-3 text-center">
            Are you looking for Private or Group Classes?{" "}
          </p>

          {classesCategory.map((item, i) => {
            return (
              <div
                key={i}
                onClick={() => {
                  setClassCategory(item.value);
                }}
                className="flex cursor-pointer items-center justify-between text-[16px]"
              >
                <p>{item.name}</p>
                <div className="">
                  {item.value === classCategory ? (
                    <FaCheckCircle className="text-[#1890ff]" />
                  ) : (
                    <FaRegCircle />
                  )}
                </div>
              </div>
            );
          })}

          <div className="flex items-center justify-between mt-5 ">
            <div
              onClick={() => {
                setPage(4);
              }}
              className="bg-black text-white py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              Back
            </div>
            <div
              onClick={() => {
                if (classCategory?.length > 0) {
                  setPage(6);
                } else {
                  return;
                }
              }}
              className="bg-black text-white flex gap-2 items-center py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              <p>Next</p>
              <FaAngleRight />
            </div>
          </div>
        </div>
      ) : page === 6 ? (
        <div className="">
          <p className="text-[20px] my-3 text-center">
            When do you plan to start {classes} Tuition?{" "}
          </p>

          {classesStartData.map((item, i) => {
            return (
              <div
                key={i}
                onClick={() => {
                  setClassStart(item.value);
                }}
                className="flex cursor-pointer items-center justify-between text-[16px]"
              >
                <p>{item?.name}</p>
                <div className="">
                  {item.value === classStart ? (
                    <FaCheckCircle className="text-[#1890ff]" />
                  ) : (
                    <FaRegCircle />
                  )}
                </div>
              </div>
            );
          })}

          <div className="flex items-center justify-between mt-5 ">
            <div
              onClick={() => {
                setPage(5);
              }}
              className="bg-black text-white py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              Back
            </div>
            <div
              onClick={() => {
                if (classStart?.length > 0) {
                  setPage(7);
                } else {
                  return;
                }
              }}
              className="bg-black text-white flex gap-2 items-center py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              <p>Next</p>
              <FaAngleRight />
            </div>
          </div>
        </div>
      ) : page === 7 ? (
        <div className="">
          <p className="text-[20px] my-3 text-center">
            How would you like to attend your {classes} Tuition Classes?
          </p>
          <div
            onClick={() => {
              if (classType === "offline_near_my_house") {
                setClassType("");
              } else {
                setClassType("offline_near_my_house");
              }
            }}
            className="hover:bg-light-gray w-full p-3 cursor-pointer"
          >
            <div className="flex items-center justify-between text-[18px]">
              <div className="flex gap-2 items-center">
                <IoLocationOutline />
                <p>Offline Coaching Nearby My House</p>
              </div>
              <Checkbox
                className="text-[18px]"
                checked={classType === "offline_near_my_house" ? true : false}
              ></Checkbox>
            </div>
          </div>
          <div
            onClick={() => {
              if (classType === "online") {
                setClassType("");
              } else {
                setClassType("online");
              }
            }}
            className="hover:bg-light-gray w-full p-3 cursor-pointer"
          >
            <div className="flex items-center justify-between text-[18px]">
              <div className="flex gap-2 items-center">
                <RiComputerLine />
                <p>Online Live Classes</p>
              </div>
              <Checkbox
                className="text-[18px]"
                checked={classType === "online" ? true : false}
              ></Checkbox>
            </div>
          </div>

          <div className="flex items-center justify-between mt-5 ">
            <div
              onClick={() => {
                setPage(6);
              }}
              className="bg-black text-white py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              Back
            </div>
            <div
              onClick={() => {
                if (classType?.length > 0) {
                  setPage(8);
                } else {
                  return;
                }
              }}
              className="bg-black text-white flex gap-2 items-center py-2 px-3 text-[18px] rounded cursor-pointer"
            >
              <p>Next</p>
              <FaAngleRight />
            </div>
          </div>
        </div>
      ) : page === 8 ? (
        <div className="">
          <p className="text-[20px] my-3 text-center">
            Sign-up to Book a Free Demo Class
          </p>
          <div id="ref_leads_form_div1">
            <p id="ref_leads_form_p1"> Unique id </p>
          </div>
          <div id="ref_leads_form_div2">
            <p id="ref_leads_form_p2">{randomNumbers}</p>
          </div>
          <div>
            <input
              type="text"
              placeholder="Full Name"
              id="name-for-academics-form"
              onChange={(e) => {
                setName(e.target.value);
              }}
              className="py-2 px-3 border-2 border-light-gray w-full my-2"
            />

            <input
              type="email"
              placeholder="Email"
              id="email-for-academics-form"
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="py-2 px-3 border-2 border-light-gray w-full my-2"
            />
            <input
              type="number"
              id="phonenumber-for-academics-form"
              onChange={(e) => {
                setNumber(e.target.value);
              }}
              placeholder="Mobile Number"
              className="py-2 px-3 border-2 border-light-gray w-full my-2"
            />
          </div>

          <div className="mt-2 text-center">
            <button
              disabled={disable}
              id="ref_leads_form_id"
              onClick={() => {
                handleData();
              }}
              className={`${
                disable ? "bg-gray/40 " : "bg-primary cursor-pointer"
              } text-white py-2 px-3 text-center w-fit mx-auto rounded my-2 `}
            >
              Continue
            </button>

            <p>
              By Signing up, you agree to our Terms of Use and Privacy Policy
            </p>
          </div>
        </div>
      ) : page === 9 ? (
        <div className="">
          <p className="text-[20px] my-3 text-center">
            Verify your Mobile Number
          </p>
          <p className=" my-3 text-center">
            Please verify your Mobile Number to continue and book a FREE Demo
            class.
          </p>

          <div>
            {/* <input
              type="number"
              placeholder="Mobile Number"
              className="py-2 px-3 border-2 border-light-gray w-full my-2"
            /> */}
            <input
              type="number"
              placeholder="Enter OTP sent to above number"
              className="py-2 px-3 border-2 border-light-gray w-full my-2"
              onChange={(e) => {
                setOTP(e.target.value);
              }}
            />

            <div className="flex items-center justify-between">
              <div></div>

              <div
                onClick={(e) => {
                  setOtpSec(30);
                  axios({
                    method: "get",
                    url: `${host}/auth/otp/resend`,
                    params: {
                      phonenumber: phoneNumberToNumber(number),
                      retrytype: "text",
                    },
                  })
                    .then((res) => {
                      res && setOtpSentOnce(true);
                    })

                    .catch((err) => {
                      toast.error(err.message);
                    });
                }}
                className="cursor-pointer"
              >
                <p>Resend</p>
              </div>
            </div>
          </div>

          <div
            onClick={() => {
              handleOTPVerify();
            }}
            className="bg-primary text-white py-2 px-3 text-center w-fit mx-auto rounded my-2 cursor-pointer"
          >
            Submit
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default NewForm;
