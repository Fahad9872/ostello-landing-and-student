import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import banner from "../../../assets/exams/exam-banner.svg";
import banner2 from "../../../assets/toplocationbanner.png";
import Footer from "../../../components/layout/Footer";
import MetaHelmet from "../../../components/MetaHelmet";
import AboutExam from "../../../components/pages/exams/AboutExam";
import ExamPreparation from "../../../components/pages/exams/ExamPreparation";
import ExamReviews from "../../../components/pages/exams/ExamReviews";
import Navbar from "../../../components/pages/HomeLanding/Header/Navbar";
import OstelloFAQ from "../../../components/pages/HomeLanding/OstelloFAQ";
import OstelloSubscribe from "../../../components/pages/HomeLanding/OstelloSubscribe";
import InstituteCard from "../../../components/UI/InstituteCard";
import {
  addAccessToken,
  addRefreshToken,
  addUserData,
  authSelector,
} from "../../../redux/slices/authSlice";
import {
  selectSearch,
  setFilteredInstitutes,
} from "../../../redux/slices/SearchSlice";
import { ACCESS_TOKEN, host } from "../../../utils/constant";
import OstelloCuetExplore from "../../../components/pages/HomeLanding/OstelloExplore/OstelloCuetExplore";
import {  Box, Modal, Rating } from "@mui/material";
import { GoChevronDown } from "react-icons/go";
import dynamic from "next/dynamic";
import {
  Flex,
  Heading,
  Paragraph,
} from "../../../components/auth/student/sub-components/layout";
import { TiWarningOutline } from "react-icons/ti";

import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/system";
import { phoneNumberToNumber } from "../../../utils/utils";

const OTPInput = dynamic(
  () => {
    return import("otp-input-react");
  },
  { ssr: false }
);
const { ResendOTP } = dynamic(
  () => {
    return import("otp-input-react");
  },
  { ssr: false }
);

const Carousel = dynamic(
  () => {
    return import("react-elastic-carousel");
  },
  { ssr: false }
);

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  p: 2,
  borderRadius: "10px",
  backgroundColor: "white",
  color: "black",
  overflow: "hidden",
};
const states = [
  {
    name: "Delhi",
    value: "Delhi",
  },
  {
    name: "Haryana",
    value: "Haryana",
  },
  {
    name: "Uttar Pradesh",
    value: "Uttar Pradesh",
  },
  {
    name: "Clear All",
    value: "",
  },
];

const classData = [
  {
    name: "Class 1",
    value: "Class 1",
  },
  {
    name: "Class 2",
    value: "Class 2",
  },
  {
    name: "Class 3",
    value: "Class 3",
  },
  {
    name: "Class 4",
    value: "Class 4",
  },
  {
    name: "Class 5",
    value: "Class 5",
  },
  {
    name: "Class 6",
    value: "Class 6",
  },
  {
    name: "Class 7",
    value: "Class 7",
  },
  {
    name: "Class 8",
    value: "Class 8",
  },
  {
    name: "Class 9",
    value: "Class 9",
  },
  {
    name: "Class 10",
    value: "Class 10",
  },
  {
    name: "Class 11",
    value: "Class 11",
  },
  {
    name: "Class 12",
    value: "Class 12",
  },
  {
    name: "Clear All",
    value: "",
  },
];

const sortData = [
  {
    name: "Institutes",
  },
  {
    name: "Courses",
  },
];
const modeData = [
  {
    name: "Online",
    value: 2,
  },
  {
    name: "Offline",
    value: 3,
  },
  {
    name: "Hybrid",
    value: 1,
  },
  {
    name: "Clear All",
    value: "",
  },
];

const Exams = () => {
  const { isAuthenticated, userData } = useSelector(authSelector);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const infoGenRef = useRef(null);
  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [program, setProgram] = useState("");
  const [year, setYear] = useState("");
  const [areaOptions, setAreaOptions] = useState([]);
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [pincode, setPincode] = useState("");
  const [pincodeSearch, setPincodeSearch] = useState("");
  const [pincodeError, setPincodeError] = useState("");
  const [isLoading, setIsLoading] = useState(null);
  const { filteredInstitutes } = useSelector(selectSearch);
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const [locations, setLocations] = useState([]);


  const [topLocationData, setTopLocationData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const [disable, setDisable] = useState(true);

  useEffect(() => {
    if (
      name?.length &&
      area?.length &&
      email?.length &&
      number?.length &&
      program?.length &&
      year?.length
    ) {
      setDisable(false);
    }
  }, [
    name?.length,
    area?.length,
    email?.length,
    number?.length,
    program?.length,
    year?.length,
  ]);

  const [searchText, setSearchText] = useState("");
  const [ratingShow, setRatingShow] = useState(false);
  const [sortShow, setSortShow] = useState(false);
  const [locationShow, setLocationShow] = useState(false);
  const [stateShow, setStateShow] = useState(false);
  const [classShow, setClassShow] = useState(false);
  const [subjectShow, setSubjectShow] = useState(false);
  const [typeShow, setTypeShow] = useState(false);
  const [examShow, setExamShow] = useState(false);

  const [type, setType] = useState("");
  const [sortBy, setSortBy] = useState("Institutes");
  const [locationBy, setLocationBy] = useState("");
  const [locationName, setLocationName] = useState("");
  const [examBy, setExamBy] = useState("");
  const [subjectBy, setSubjectBy] = useState("");
  const [classBy, setClassBy] = useState("");
  const [rating, setRating] = useState("");

  useEffect(() => {
    try {
      axios
        .get(`${host}/locations?state=${state}&name=${locationName}&limit=100`)
        .then(function (response) {
          setTopLocationData(response.data.message);
        });
    } catch (err) {
      console.error(err);
    }
  }, [state, locationName]);

  useEffect(() => {
    let uniqueIds = [];

    const unique = topLocationData?.filter((element) => {
      const isDuplicate = uniqueIds.includes(element.name);

      if (!isDuplicate) {
        uniqueIds.push({
          name: element.name,
          value: element.name,
        });

        return true;
      }

      return false;
    });

    uniqueIds.push({
      name: "Clear All",
      value: "",
    });

    setLocations(uniqueIds);
  }, [topLocationData]);

  const [OTP, setOTP] = useState("");
  const [error, setError] = useState("");
  const [otpSec, setOtpSec] = useState(30);
  const [otpSent, setOtpSent] = useState(false);
  const [otpSentOnce, setOtpSentOnce] = useState(false);
  const otpSecRef = useRef(otpSec);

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


  const handleClose = () => {
    setModalOpen(false);
    setOTP("");
    setError(false);
  };
  const handleChange = (event, setFunction) => {
    setFunction(event.target.value);
  };
  const handleSubmit = async () => {
    // if (!isAuthenticated) {
    //   dispatch(setAuthModalState(2));
    //   setOpen(true);
    //   return;
    // }

    if (
      !name?.length ||
      !area?.length ||
      !email?.length ||
      !number?.length ||
      !program?.length ||
      !year?.length
    ) {
      toast.error("Please fill the fields");
      return;
    }

    const d = {
      name: name,
      email: email,
      phonenumber: number,
      address: `${area},${city},${state}`,
      program: program,
      year: year,
    };
    try {
      const data = await axios.post(`${host}/forms/`, d, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem(
            "ACCESS_TOKEN"
          )}`,
        },
      });

      toast.success(
        "Thank you, We have received your submission successfully."
      );
      setDisable(true);

      await axios
        .get(
          `${host}/auth/otp/generate?phonenumber=${phoneNumberToNumber(number)}`
        )
        .then((res) => {
          setModalOpen(true);
          setOtpSec(30);
          setOtpSent(true);
        })
        .catch((err) => {
          console.error(err);
          toast.error(err?.response?.data?.message);
        });
    } catch (err) {
      toast.error(err.message);
      console.error(err);
    } finally {
      //  window.location.reload();
    }
  };
  const [institutes, setInstitutes] = useState([]);
  const [allInstitutes, setAllInstitutes] = useState([]);

  useEffect(() => {
    if (router?.query?.currentExam === "cuet") {
      const json = {
        "Competitive Exams": {
          examsPerFields: ["Common University Entrance Test (CUET)"],
        },
      };

      filterByCategory(json, locationBy);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router?.query?.currentExam, locationBy]);

  const formSection = useRef(null);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
  };

  const filterByCategory = async (cat, area) => {
    try {
      const query = JSON.stringify(cat);
      const { data } = await axios.get(
        `${host}/institute?approval=1&services=${query}&location=${area}&pincode=${pincodeSearch}&limit=50${
          typeof window !== "undefined" &&
          window.localStorage.getItem("USER_TYPE") === "3"
            ? `&studentId=${
                typeof window !== "undefined" &&
                window.localStorage.getItem("OWNER_ID")
              }`
            : ""
        }`
      );
      const sortInstitutes = data?.message?.slice();

      // const sortCourses = data.message?.filter((items) => "classtype" in items);
      setAllInstitutes(sortInstitutes);
      // dispatch(
      //   setFilteredCourses(
      //     sortCourses
      //       .slice()
      //       .sort((a, b) => b?.images?.length - a?.images?.length)
      //       .sort((a, b) => b?.reviews?.length - a?.reviews?.length)
      //       .sort((a, b) => b?.rating?.length - a?.rating?.length) || []
      //   )
      // );
      //  if(area?.length > 1){
      //    filterByArea(area,sortInstitutes);
      //  }
    } catch (error) {
      toast.error(error.toString());
    }
  };

  useEffect(() => {
    if (rating) {
      setInstitutes(allInstitutes.filter((a) => a.rating === rating));
      dispatch(
        setFilteredInstitutes(allInstitutes.filter((a) => a.rating === rating))
      );
    }
    if (rating === "") {
      setInstitutes(allInstitutes);
      dispatch(setFilteredInstitutes(allInstitutes));
    }
  }, [rating, allInstitutes]);

  useEffect(() => {
    if (type) {
      setInstitutes(allInstitutes.filter((a) => a.classmode === type));
    }
    if (!type) {
      setInstitutes(allInstitutes);
    }
  }, [type, allInstitutes]);

  useEffect(() => {
    if (state) {
      setInstitutes(
        allInstitutes.filter((a) => a.area_tags.includes(state.toLowerCase()))
      );
    }
    if (!state) {
      setInstitutes(allInstitutes);
    }
  }, [state, allInstitutes]);

  useEffect(() => {
    if (locationBy) {
      setInstitutes(
        allInstitutes.filter((a) =>
          a.area_tags.includes(locationBy.toLowerCase())
        )
      );
    }
    if (!locationBy) {
      setInstitutes(allInstitutes);
    }
  }, [locationBy, allInstitutes]);

  const handleGenerateFromPincode = async (pinCode) => {
    if (pinCode?.length !== 6) {
      setPincodeError("Enter a valid pincode");
      setAreaOptions([]);
      setArea("");
      setCity("");
      setState("");
      setCountry("");
      return;
    }
    setIsLoading(true);

    await axios
      .get(`https://api.postalpincode.in/pincode/${pinCode}`)
      .then((res) => {
        setAreaOptions([]);
        res.data.map((item) =>
          item.PostOffice.forEach((po) => {
            setAreaOptions((prev) => {
              if (prev.indexOf(po.Name) === -1) {
                return [...prev, po.Name];
              }
              return prev;
            });
          })
        );

        setCity(res.data[0].PostOffice[0].District);
        setState(res.data[0].PostOffice[0].State);
        setCountry(res.data[0].PostOffice[0].Country);
        setIsLoading(false);
        setPincodeError("");
      })
      .catch((err) => console.error(err));
  };
  const programs = [
    { name: "Online Coaching" },
    { name: "Offline Classroom Coaching" },
    { name: "Test Series" },
  ];
  const years = [
    { name: "2023" },
    { name: "2024" },
    { name: "2025" },
    { name: "2026" },
    { name: "2027" },
  ];

  const examOptions = [
    { name: "Jangpura" },
    { name: "Mayur Vihar" },
    { name: "South Ext-II" },
    { name: "Kalka Ji" },
    { name: "Dilshad Garden" },
    { name: "Shalimar Garden" },
    { name: "Shahdara" },
    { name: "Karkardooma" },
    { name: "Lajpat Nagar" },
    { name: "Laxmi Nagar" },
    { name: "Sahibabad" },
  ];

  useEffect(() => {
    document.body.addEventListener("click", removeDropdown);
  }, []);

  const removeDropdown = (e) => {
    setRatingShow(false);
    setSortShow(false);
    setLocationShow(false);
    setClassShow(false);
    setSubjectShow(false);
    setTypeShow(false);
    setStateShow(false);
    setExamShow(false);
    e.stopPropagation();
  };

  const handleActive = (val) => {
    setActive(val);
  };

  const theme = useTheme();
  const useStyle = makeStyles({
    modalBox: {
      width: "370px",
      textAlign: "center",
      // height: "40%",
      // overflowY: "scroll!important",
      [theme.breakpoints.down("sm")]: {
        width: "80%",
        height: "50%",
        overflowY: "scroll!important",
      },
    },
  });
  const { modalBox } = useStyle();

  let [redirectLink, setRedirectLink] = useState("");
  useEffect(() => {
    setRedirectLink(
      typeof window !== "undefined" && window.location.search?.split("=")?.[1]
    );
  }, []);

  const handleOTPVerify = async () => {
    if (!isAuthenticated) {
      try {
        axios
          .get(`${host}/users/exists?phonenumber=${number}&userType=3`)
          .then(async (res) => {
            if (res?.data?.message?.usertype) {
              await axios
                .post(`${host}/users/login/phone`, {
                  otp: OTP,
                  phonenumber: parseInt(number),
                  userType: res.data.message.usertype,
                })
                .then(async ({ data }) => {
                  setIsVerified(true);
                  const { access_token, refresh_token } = data.message;
                  dispatch(addAccessToken(access_token));
                  dispatch(addRefreshToken(refresh_token));

                  const d = {
                    name: userData?.name || name,
                    email: userData?.email || email,
                    phonenumber: number,
                    address: `${area},${city},${state}`,
                    program: program,
                    year: year,
                  };
                  try {
                    const data = await axios.patch(
                      `${host}/forms/verify?phonenumber${number}`,
                      {},
                      {
                        headers: {
                          "Access-Control-Allow-Origin": "*",
                          Authorization: `Bearer ${window.localStorage.getItem(
                            "ACCESS_TOKEN"
                          )}`,
                        },
                      }
                    );

                    toast.success(
                      "Thank you, We have verified your submission"
                    );
                    setOTP("");
                    setError(false);
                    setModalOpen(false);
                    setEmail("");
                    setName("");
                    setPincode("");
                    setProgram("");
                    setYear("");
                    setCity("");
                    setArea("");
                    setState("");
                    setNumber("");
                  } catch (err) {
                    toast.error(err.message);
                  } finally {
                    // window.location.reload();
                  }
                  axios
                    .get(`${host}/users?phonenumber=${number}`, {
                      headers: {
                        "Access-Control-Allow-Origin": "*",
                        Authorization: `Bearer ${access_token}`,
                      },
                    })
                    .then(async (res) => {
                      if (res.data.message) {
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
                              res.data.message?.usertype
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
                            localStorage.setItem(
                              "OWNER_ID",
                              res.data.message.id
                            );
                          typeof window !== "undefined" &&
                            window.localStorage.setItem(
                              "USER_TYPE",
                              res.data.message?.usertype
                            );
                          setOTP("");
                          setError(false);
                        }
                      }
                    });
                })
                .catch((err) => {
                  if (err.response.status === 417) {
                    toast.error(err.response.message);
                    return;
                  }

                  toast.error(err.message);
                });
            }
          })
          .catch(async (err) => {
            console.error(err);
            //sign up with otp verify
            try {
              const data = {
                name: name,

                phonenumber: phoneNumberToNumber(number),
                location: {
                  area: area,
                  pincode: pincode,
                },
                usertype: 3,
                registrationsource: "web",
              };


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
                        setIsVerified(true);
                        const { access_token, refresh_token } = data.message;
                        dispatch(addAccessToken(access_token));
                        dispatch(addRefreshToken(refresh_token));

                        typeof window !== "undefined" &&
                          localStorage.setItem("OWNER_ID", res.data.message.id);
                        typeof window !== "undefined" &&
                          window.localStorage.setItem(
                            "USER_TYPE",
                            res.data.message?.usertype
                          );
                        //Enquiry Data submitted functions
                        const d = {
                          name: userData?.name || name,
                          email: userData?.email || email,
                          phonenumber: number,
                          address: `${area},${city},${state}`,
                          program: program,
                          year: year,
                        };
                        try {
                          const data = await axios.patch(
                            `${host}/forms/verify?phonenumber${number}`,
                            {},
                            {
                              headers: {
                                "Access-Control-Allow-Origin": "*",
                                Authorization: `Bearer ${window.localStorage.getItem(
                                  "ACCESS_TOKEN"
                                )}`,
                              },
                            }
                          );

                          toast.success(
                            "Thank you, We have verified your submission"
                          );
                          setOTP("");
                          setError(false);
                          setModalOpen(false);
                          setEmail("");
                          setName("");
                          setPincode("");
                          setProgram("");
                          setYear("");
                          setCity("");
                          setArea("");
                          setState("");
                          setNumber("");
                        } catch (err) {
                          toast.error(err.message);
                          console.error(err);
                        } finally {
                          // window.location.reload();
                        }
                        axios
                          .get(`${host}/users?phonenumber=${number}`, {
                            headers: {
                              "Access-Control-Allow-Origin": "*",
                              Authorization: `Bearer ${ACCESS_TOKEN}`,
                            },
                          })
                          .then(async (res) => {
                            dispatch(addUserData(res.data.message));
                            localStorage.setItem(
                              "OWNER_ID",
                              res.data.message.id
                            );
                          })
                          .catch((err) => {
                            console.error(err);
                          });
                      })
                      .catch((error) => {
                        toast.error(error.message);
                        console.error(error);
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
    } else {
      axios
        .get(
          `${host}/auth/otp/verify?phonenumber=${phoneNumberToNumber(
            number
          )}&otp=${OTP}`
        )
        .then(async (response) => {
          const d = {
            name: userData?.name || name,
            email: userData?.email || email,
            phonenumber: number,
            address: `${area},${city},${state}`,
            program: program,
            year: year,
          };
          try {
            const data = await axios.patch(
              `${host}/forms/verify?phonenumber${number}`,
              {},
              {
                headers: {
                  "Access-Control-Allow-Origin": "*",
                  Authorization: `Bearer ${window.localStorage.getItem(
                    "ACCESS_TOKEN"
                  )}`,
                },
              }
            );

            toast.success("Thank you, We have verified your submission");
            setOTP("");
            setError(false);
            setModalOpen(false);
            setEmail("");
            setName("");
            setPincode("");
            setProgram("");
            setYear("");

            setArea("");
            setState("");
            setNumber("");
          } catch (err) {
            toast.error(err.message);
            console.error(err);
          } finally {
            //  window.location.reload();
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
    }
  };

  return (
    <section>
      <MetaHelmet
        title="CUET Exam Preparation Coaching Institutes | Delhi | Uttar Pradesh | Haryana | Ostello"
        description="CUET Exam preparation Coaching Institutes in Delhi, Haryana, Faridabad, Uttar Pradesh at Ostello. Get best CUET Coaching Centres/Classes at Ostello."
        link="https://www.ostello.co.in/exams/cuet"
      />
      <div className=" mx-auto max-w-[1350px]">
        <div className="">
          <Navbar />
        </div>

        <div className="container max-w-[1350px] mx-auto mt-20">
          <div className="justify-center grid grid-cols-10 gap-4  items-center transition-all duration-300">
            <div className="flex md:col-span-7 col-span-10 md:mx-auto mx-5">
              <div className="">
                <h1 className=" leading-none font-bold text-2xl lg:text-4xl ">
                  Crack CUET with{" "}
                  <span className="text-primary font-bold">OSTELLO</span>
                </h1>
                <p className="lg:text-lg mb-5">
                  Choose from the best and the most suitable locations near you.
                </p>
                <div className="mb-5 px-5">
                  <Carousel
                    enableMouseSwipe={true}
                    showArrows={false}
                    itemsToShow={1}
                    className=""
                    // enableAutoPlay={true}
                    // autoPlaySpeed={1000}
                    // onNextEnd={({ index }) => {
                    //   if (index === items.length - 1) {
                    //     clearTimeout(resetTimeout);
                    //     resetTimeout = setTimeout(() => {
                    //       carouselRef?.current?.goTo(0);
                    //     }, 1000); // same time
                    //   }
                    // }}
                    pagination={true}
                    breakPoints={[
                      { width: 1, itemsToShow: 1 },
                      { width: 600, itemsToShow: 1 },
                      { width: 900, itemsToShow: 1 },
                    ]}
                  >
                    <div>
                      <img className="w-full" src={banner.src} alt="" />
                    </div>
                    <div>
                      <img className="w-full" src={banner2.src} alt="" />
                    </div>
                  </Carousel>
                </div>
                <div className=" flex justify-center items-center gap-4 mt-10">
                  <div className="py-2 md:w-[350px] text-center bg-[#F6F2FC] px-2">
                    <h1 className="md:text-4xl text-sm lg:text-6xl my-2 font-bold text-primary ">
                      431
                    </h1>
                    <h2 className=" mt-2 lg:text-lg text-xs whitespace-nowrap font-bold">
                      100%-lies in CUET
                    </h2>
                    <h2 className="lg:text-lg text-xs whitespace-nowrap font-bold">
                      2023 & counting
                    </h2>
                  </div>
                  <div className=" grid grid-cols-2 gap-2">
                    <div className="p-2 md:w-[212px] text-center bg-[#E2D0F6] rounded-md">
                      <h1 className="md:text-2xl text-sm lg:text-xl  font-bold ">
                        123
                      </h1>
                      <h2 className=" md:text-lg text-xs  md:font-bold">
                        In Commerce
                      </h2>
                    </div>
                    <div className="p-2 md:w-[212px] text-center bg-primary  rounded-md ">
                      <h1 className="md:text-2xl text-sm lg:text-xl font-bold text-white">
                        140
                      </h1>
                      <h2 className=" md:text-lg text-xs  md:font-bold text-white">
                        In Humanities
                      </h2>
                    </div>
                    <div className="p-2 md:w-[212px] text-center  bg-primary rounded-md ">
                      <h1 className="md:text-2xl text-sm lg:text-xl  font-bold text-white">
                        5
                      </h1>
                      <h2 className="md:text-lg text-xs  md:font-bold text-white">
                        in Science
                      </h2>
                    </div>
                    <div className="p-2 md:w-[212px] text-center bg-[#E2D0F6] rounded-md">
                      <h1 className="md:text-2xl text-sm lg:text-xl font-bold ">
                        163
                      </h1>
                      <h2 className="md:text-lg text-xs  md:font-bold">
                        in English + GT
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              ref={formSection}
              className="flex md:col-span-3 col-span-10 mx-3 md:mx-10 rounded-[10px] px-5 py-3 bg-white border border-[#B0B0B0]"
            >
              <form
                id="ostello-form"
                action="
              "
              >
                <div className="form-group">
                  <label
                    htmlFor="name"
                    className="block text-gray-500 md:text-[14px] font-bold"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                    placeholder="First name"
                    onChange={(e) => {
                      setName(e.target.value);
                    }}
                  />
                </div>
                <div className="form-group">
                  <label
                    htmlFor="name"
                    className="block text-gray-500 pt-2 md:text-[14px] font-bold"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none h-10"
                    placeholder="Email"
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                  />
                </div>
                <div className="form-group">
                  <label
                    htmlFor="number"
                    className="block text-gray-500 pt-2 md:text-[14px] font-bold"
                  >
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    value={number}
                    className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                    placeholder="Mobile Number"
                    onChange={(e) => {
                      setNumber(e.target.value);
                    }}
                  />
                </div>
                <div className="form-group">
                  <label
                    htmlFor="name"
                    className="block text-gray-500 pt-2 md:text-[14px] font-bold"
                  >
                    Pincode
                  </label>
                  <input
                    type="text"
                    autoFocus
                    className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                    name="pincode"
                    placeholder="Pincode"
                    onBlur={(e) => {
                      handleGenerateFromPincode(e.target.value);
                    }}
                    onChange={(e) => {
                      handleChange(e, setPincode);
                    }}
                    value={pincode}
                  />
                </div>
                <div className="flex justify-between gap-2">
                  <div className="form-group">
                    <label
                      htmlFor="name"
                      className="block text-gray-500 md:text-[14px] font-bold"
                    >
                      State
                    </label>
                    <input
                      type="text"
                      autoFocus
                      className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                      name="state"
                      placeholder="State"
                      onChange={(e) => handleChange(e, setState)}
                      value={state}
                    />
                  </div>
                  <div className="form-group">
                    <label
                      htmlFor="name"
                      className="block text-gray-500 pt-2 md:text-[14px] font-bold"
                    >
                      City
                    </label>
                    <input
                      type="text"
                      autoFocus
                      className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                      name="city"
                      placeholder="City"
                      onChange={(e) => handleChange(e, setCity)}
                      value={city}
                    />
                  </div>
                </div>
                <div className="">
                  <div className="form-group">
                    <label
                      htmlFor="name"
                      className="block text-gray-500 md:text-[14px] font-bold"
                    >
                      Area Options
                    </label>
                    <input
                      list="area-option-list"
                      id="area-choice"
                      name="area-choice"
                      type="text"
                      autoFocus
                      className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                      placeholder="Area"
                      onChange={(e) => handleChange(e, setArea)}
                      value={area}
                    />

                    <datalist id="area-option-list">
                      {areaOptions.map((category, idx) => {
                        return (
                          <option
                            key={idx}
                            value={category}
                            className="w-full text-[14px] font-normal text-black rounded-[10px] cursor-pointer"
                          />
                        );
                      })}
                    </datalist>
                  </div>
                </div>
                <div className="">
                  <div className="form-group">
                    <label
                      htmlFor="name"
                      className="block text-gray-500 pt-2 md:text-[14px] font-bold"
                    >
                      Preferred Program
                    </label>
                    <select
                      onChange={(e) => handleChange(e, setProgram)}
                      value={program}
                      className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                    >
                      <option
                        className="md:w-9/12 w-full text-slate bg-white"
                        selected
                        value=""
                        disabled
                        hidden
                      >
                        Preferred Program
                      </option>
                      {programs?.map((a, idx) => {
                        return (
                          <option
                            key={idx}
                            className="w-full text-[14px] font-normal text-black rounded-[10px] cursor-pointer"
                          >
                            {a?.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>
                <div className="">
                  <div className="form-group">
                    <label
                      htmlFor="name"
                      className="block text-gray-500 pt-2 md:text-[14px] font-bold"
                    >
                      Year of appearing XII boards exam
                    </label>
                    <select
                      onChange={(e) => handleChange(e, setYear)}
                      value={year}
                      className="form-control block w-full px-3 py-1.5 md:text-[12px] font-normal text-gray-700 bg-white bg-clip-padding border border-solid border-[#D0D5DD] rounded-[10px] transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-primary focus:outline-none"
                    >
                      <option
                        className="md:w-9/12 w-full text-slate bg-white"
                        selected
                        value=""
                        disabled
                        hidden
                      >
                        Year of appearing XII boards exam
                      </option>
                      {years.map((a, idx) => {
                        return (
                          <option
                            key={idx}
                            className="w-full md:text-[14px] text-[12px] font-normal text-black rounded-[10px] cursor-pointer"
                          >
                            {a?.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>
                <button
                  id="ostello-form-button"
                  disabled={disable}
                  onClick={() => handleSubmit()}
                  className="bg-primary text-white w-full rounded-lg mt-3 pb-2 py-1.5 xl:mb-0"
                >
                  Register Now
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="container mx-auto md:mt-10 ">
          <p
            onClick={() => {
              scrollToSection(formSection);
            }}
            className="border-2 border-primary cursor-pointer w-fit mx-auto tex-center text-primary rounded py-2 px-3 text-[17px] hover:bg-primary hover:text-white my-2"
          >
            Book a FREE Demo Class
          </p>
          <h1 className=" leading-none font-bold text-center text-xl lg:text-4xl ">
            Institutes Offering{" "}
            <span className="text-primary font-bold"> CUET Coaching</span>
          </h1>
          <div className="mt-10 md:px-0 px-5">
            {/* <Segments
              className=" "
              options={examOptions}
              onChange={(value) => 
              usingFor="examPage"
            /> */}

            <div className=" md:flex grid grid-cols-2 gap-4  items-center my-5">
              <div className="relative  my-1">
                <p
                  onClick={(e) => {
                    setSortShow(!sortShow);
                    setRatingShow(false);
                    setTypeShow(false);
                    setLocationShow(false);
                    setStateShow(false);
                    setSubjectShow(false);
                    setExamShow(false);
                    setExamShow(false);
                    setClassShow(false);
                    e.stopPropagation();
                  }}
                  className="flex w-full justify-between w-44 items-center  cursor-pointer border-4 border-solid border-primary  p-2 "
                >
                  <p className={` text-primary text-[14px] font-bold `}>
                    {sortBy ? sortBy : "Sort By"}
                  </p>
                  {sortShow ? (
                    <GoChevronDown className="ml-1 text-primary text-[14px] rotate-180" />
                  ) : (
                    <GoChevronDown className="ml-1 text-primary text-[14px]" />
                  )}
                </p>
                {sortShow ? (
                  <>
                    {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                    <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1 divide-y divide-gray/20" role="none">
                        {sortData?.map((element, idx) => {
                          return (
                            <div
                              key={idx}
                              className={`flex ${
                                sortBy === element.name
                                  ? "text-primary"
                                  : "text-[#000000]"
                              }   justify-between cursor-pointer  items-center`}
                              onClick={() => {
                                setSortBy(element.name);
                              }}
                            >
                              <p className={`  text-[14px]  px-4 py-2 `}>
                                {element.name}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </div>
              <div className="relative  my-1">
                <p
                  onClick={(e) => {
                    setStateShow(!stateShow);
                    setLocationShow(false);
                    setSortShow(false);
                    setRatingShow(false);
                    setTypeShow(false);
                    setSubjectShow(false);
                    setExamShow(false);
                    setClassShow(false);
                    e.stopPropagation();
                  }}
                  className="flex w-full justify-between  items-center  cursor-pointer border-2 border-solid border-light-gray  p-2 "
                >
                  <p className={` text-[#000000] text-[14px] `}>
                    {state ? state : "States"}
                  </p>
                  {stateShow ? (
                    <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                  ) : (
                    <GoChevronDown className="ml-1 text-[14px]" />
                  )}
                </p>
                {stateShow ? (
                  <>
                    {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                    <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div
                        className="py-1 divide-y divide-gray/20 -max-h-[400px] overflow-y-scroll"
                        role="none"
                      >
                        {states?.map((element, idx) => {
                          return (
                            <div
                              key={idx}
                              className={`flex ${
                                state === element.value
                                  ? "text-primary"
                                  : "text-[#000000]"
                              }   justify-between cursor-pointer  items-center`}
                              onClick={() => {
                                setState(element.value);

                                const json = {};
                                // filterByCategory(json, element.value);
                              }}
                            >
                              <p className={`  text-[14px]  px-4 py-2 `}>
                                {element.name}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </div>
              <div className="relative  my-1">
                {locationShow ? (
                  <input
                    className="border-2 border-solid border-light-gray outline-none md:p-2 p-2"
                    onChange={(e) => setLocationName(e.target.value)}
                    autoFocus
                    type="text"
                  />
                ) : (
                  <p
                    onClick={(e) => {
                      setLocationShow(!locationShow);
                      setSortShow(false);
                      setRatingShow(false);
                      setTypeShow(false);
                      setSubjectShow(false);
                      setExamShow(false);
                      setClassShow(false);
                      e.stopPropagation();
                    }}
                    className="flex w-full justify-between  items-center  cursor-pointer border-2 border-solid border-light-gray  md:p-2 p-2"
                  >
                    <p className={` text-[#000000] text-[14px] `}>
                      {locationBy ? locationBy : "Location"}
                    </p>
                    {locationShow ? (
                      <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                    ) : (
                      <GoChevronDown className="ml-1 text-[14px]" />
                    )}
                  </p>
                )}

                {locationShow ? (
                  <>
                    {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                    <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div
                        className="py-1 divide-y divide-gray/20 max-h-[400px] overflow-y-scroll"
                        role="none"
                      >
                        {locations?.map((element, idx) => {
                          return (
                            <div
                              key={idx}
                              className={`flex ${
                                locationBy === element.value
                                  ? "text-primary"
                                  : "text-[#000000]"
                              }   justify-between cursor-pointer  items-center`}
                              onClick={(e) => {
                                e.preventDefault();
                                setLocationBy(element.value);

                                setLocationShow(false);
                                const json = {};
                              }}
                            >
                              <p className={`  text-[14px]  px-4 py-2 `}>
                                {element.name}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </div>

              <div className="my-1">
                <input
                  type="number"
                  max={6}
                  value={pincodeSearch}
                  onKeyDown={(e) => {
                    e.stopPropagation();
                  }}
                  onChange={(e) => setPincodeSearch(e.target.value)}
                  placeholder="Search by pincode"
                  className="outline-none border-2  border-gray/20 p-2 md:w-[170px]"
                />
              </div>

              {/* <Autocomplete
                disablePortal
                id="combo-box-demo"
                options={locations}
                sx={{ width: 200 }}
                renderInput={(params) => (
                  <TextField hiddenLabel {...params} placeholder="location" />
                )}
              /> */}
              <div className="relative  my-1">
                <p
                  onClick={(e) => {
                    setTypeShow(!typeShow);
                    setRatingShow(false);
                    setLocationShow(false);
                    setStateShow(false);
                    setSubjectShow(false);
                    setExamShow(false);
                    setExamShow(false);
                    setClassShow(false);
                    setSortShow(false);
                    e.stopPropagation();
                  }}
                  className="flex w-full justify-between w-44 items-center  cursor-pointer border-2 border-solid border-light-gray  p-2 "
                >
                  <p className={` text-[#000000] text-[14px] `}>
                    {type
                      ? type === 3
                        ? "Hybrid"
                        : type === 2
                        ? "Offline"
                        : "Online"
                      : "Select Type"}
                  </p>
                  {typeShow ? (
                    <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                  ) : (
                    <GoChevronDown className="ml-1 text-[14px]" />
                  )}
                </p>
                {typeShow ? (
                  <>
                    {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                    <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1 divide-y divide-gray/20" role="none">
                        {modeData?.map((element, idx) => {
                          return (
                            <div
                              key={idx}
                              className={`flex ${
                                type === element.value
                                  ? "text-primary"
                                  : "text-[#000000]"
                              }   justify-between cursor-pointer  items-center`}
                              onClick={() => {
                                setType(element.value);
                              }}
                            >
                              <p className={`  text-[14px]  px-4 py-2 `}>
                                {element.name}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </div>

              <div className="relative">
                <p
                  onClick={(e) => {
                    setRatingShow(!ratingShow);
                    setTypeShow(false);
                    setLocationShow(false);
                    setStateShow(false);
                    setSubjectShow(false);
                    setExamShow(false);
                    setClassShow(false);
                    setSortShow(false);
                    e.stopPropagation();
                  }}
                  className="flex w-full justify-between items-center w-44 cursor-pointer border-2 border-solid border-light-gray  p-2"
                >
                  <p className={` text-[#000000] text-[14px] `}>
                    {rating ? `${rating} Star` : "Ratings"}
                  </p>
                  {ratingShow ? (
                    <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                  ) : (
                    <GoChevronDown className="ml-1 text-[14px]" />
                  )}
                </p>
                {ratingShow ? (
                  <>
                    {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                    <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1 divide-y divide-gray/20" role="none">
                        <div
                          className={`flex  ${
                            rating === 5 ? "text-primary" : "text-[#000000]"
                          } justify-between cursor-pointer  items-center`}
                          onClick={() => {
                            setRating(5);
                          }}
                        >
                          <p className={`  text-[14px]  px-4 py-2 `}>5 star</p>
                          <Rating
                            className={`mr-2`}
                            name="read-only"
                            value={5}
                            size="small"
                            readOnly
                          />
                        </div>
                        <div
                          onClick={() => {
                            setRating(4);
                          }}
                          className={`flex   ${
                            rating === 4 ? "text-primary" : "text-[#000000]"
                          } justify-between cursor-pointer  items-center`}
                        >
                          <p className={`  text-[14px]  px-4 py-2 `}>4 star</p>
                          <Rating
                            className={`mr-2`}
                            name="read-only"
                            value={4}
                            size="small"
                            readOnly
                          />
                        </div>
                        <div
                          onClick={() => {
                            setRating(3);
                          }}
                          className={`flex   ${
                            rating === 3 ? "text-primary" : "text-[#000000]"
                          } justify-between cursor-pointer  items-center`}
                        >
                          <p className={`  text-[14px]  px-4 py-2 `}>3 star</p>
                          <Rating
                            className={`mr-2`}
                            name="read-only"
                            value={3}
                            size="small"
                            readOnly
                          />
                        </div>
                        <div
                          onClick={() => {
                            setRating(2);
                          }}
                          className={`flex   ${
                            rating === 2 ? "text-primary" : "text-[#000000]"
                          } justify-between cursor-pointer  items-center`}
                        >
                          <p className={`  text-[14px]  px-4 py-2 `}>2 star</p>
                          <Rating
                            className={`mr-2`}
                            name="read-only"
                            value={2}
                            size="small"
                            readOnly
                          />
                        </div>
                        <div
                          onClick={() => {
                            setRating(1);
                          }}
                          className={`flex   ${
                            rating === 1 ? "text-primary" : "text-[#000000]"
                          } justify-between cursor-pointer  items-center`}
                        >
                          <p className={`  text-[14px]  px-4 py-2 `}>1 star</p>
                          <Rating
                            className={`mr-2`}
                            name="read-only"
                            value={1}
                            size="small"
                            readOnly
                          />
                        </div>
                        <div
                          onClick={() => {
                            setRating("");
                          }}
                          className={`flex   ${
                            rating === "" ? "text-primary" : "text-[#000000]"
                          } justify-between cursor-pointer  items-center`}
                        >
                          <p className={`  text-[14px]  px-4 py-2 `}>
                            Clear All
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
          <div className="grid xl:grid-cols-3 grid-cols-1 md-mx-auto gap-x-[50px] gap-y-[25px] my-10">
            {institutes?.length > 0 ? (
              institutes?.map((item, key) => (
                <div className="px-5" key={key}>
                  <InstituteCard {...item} />
                </div>
              ))
            ) : (
              <div>
                <p className="text-[#FF0000] text-3xl ">No Result Found </p>
              </div>
            )}
          </div>
          <Link legacyBehavior prefetch={false} href="/search/">
            <p className="text-center mt-10 mb-20 underline hover:text-primary cursor-pointer font-bold text-[18px]">
              ...view more institutes
            </p>
          </Link>
        </div>
        <div className="bg-[#F4EBFF] mt-10">
          <ExamReviews />
        </div>
        {/* <ExamsMentor /> */}
        <ExamPreparation />
        <div className="bg-[#F4EBFF] md:py-0 py-1">
          <OstelloCuetExplore
            header={"CUET ka king kaun?"}
            usingFor={"examPage"}
          />
        </div>
        <OstelloFAQ usingFor={"examPage"} />
      </div>

      <div className="md:p-10 p-5 container mx-auto">
        <AboutExam />
        <OstelloSubscribe />
        <Footer />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => handleClose()}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className={modalBox} id="ostello-form">
          <>
            {/* <Panel className='shadow'> */}
            <Heading content="send OTP" />
            <Paragraph
              content={`We have sent an OTP to your registered mobile number xxxxxxx${number?.substr(
                number.length - 3,
                number.length
              )}`}
            />

            <div className="flex justify-center items-center mt-10 mb-7">
              <OTPInput
                className={error ? "OTP-input" : "OTP-input-2"}
                value={OTP}
                onChange={setOTP}
                autoFocus
                OTPLength={4}
                otpType="any"
                disabled={false}
                secure={false}
              />
            </div>

            <div className="flex justify-center items-center font-dm-sans mb-5">
              <span style={{ color: "#F2747F" }}>
                {error ? <TiWarningOutline /> : ""}
              </span>
              <span style={{ color: "#F2747F" }}>{error}</span>
            </div>

            {/* <VioletParagrapgh
          onClick={() => handleActive('changenumber')}
          content='Change mobile number?'
        /> */}

            <button
              disabled={OTP?.length === 4 ? false : true}
              id="ostello-form-button"
              className="bg-primary rounded text-center text-white px-2 py-1"
              onClick={() => {
                handleOTPVerify();
              }}
            >
              Verify OTP
            </button>

            <Flex>
              {otpSec === 1 && (
                <button
                  className={`  w-full lg:py-2 m-auto py-1 pb-3 text-base flex justify-center items-center lg:space-x-2  `}
                >
                  <p>Didn’t receive the OTP?</p>
                  <p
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
                    className=" font-bold text-primary"
                  >
                    Click to resend
                  </p>
                </button>
              )}

              {otpSec !== 30 && otpSent === true && otpSec !== 1 && (
                <p className="text-gray text-sm flex justify-center items-center mt-3  m-auto mb-3">
                  Resend OTP in{" "}
                  <span className="font-medium pl-2"> {otpSec}</span>s
                </p>
              )}
              {/* <ResendOTP
                className="mb-5 border-primary text-primary"
                renderTime={renderTime}
                renderButton={renderButton}
                onResendClick={() => {}}
              /> */}
            </Flex>
            {/* <div className='hidden md:block absolute bottom-0 md:mb-5 font-dm-sans text-light-black text-sm  w-11/12 mx-auto'>
          Having trouble? please contact{' '}
          <span className='text-primary' to='/'>
            <a href='mailto:support@ostello.co.in'>support@ostello.co.in</a>
          </span>{' '}
          for further support
        </div> */}
            {/* </Panel> */}
            {/* <div className='md:hidden absolute bottom-0 px-2 md:mb-5 font-dm-sans text-light-black text-sm w-full'>
        Having trouble? please contact{' '}
        <span className='text-primary' to='/'>
          <a href='mailto:support@ostello.co.in'>support@ostello.co.in</a>
        </span>{' '}
        for further support
      </div> */}
          </>
        </Box>
      </Modal>
    </section>
  );
};

export default Exams;
