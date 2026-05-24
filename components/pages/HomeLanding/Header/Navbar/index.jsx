import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import ostelloLogo from "../../../../../assets/Pages/Home/images/ostello_logo.png";

// ✅ CORRECT: Specific set imports (Performance friendly)
import { AiOutlineMenu } from "react-icons/ai/index.js";
import { GiCancel } from "react-icons/gi/index.js";
import { GoChevronDown } from "react-icons/go/index.js";
import { FiArrowRight } from "react-icons/fi/index.js";

import { useDispatch, useSelector } from "react-redux";
import { authSelector, getUser } from "../../../../../redux/slices/authSlice";
import { capitalizeFirstLetter, isEmpty } from "../../../../utils";
import StudentLogin from "../../../../StudentLogin";

const NavBar = () => {
  const text = `hover:text-primary`;

  const router = useRouter();

  const [topLocationBar, setTopLocationBar] = useState(false);
  const [courseBar, setCourseBar] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, userData } = useSelector(authSelector);
  const { usertype } = userData;

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getUser());

    if (!isAuthenticated) {
      dispatch(getUser());
    }
  }, [isAuthenticated, dispatch]);

  const [loginPopUp, setLoginPopUp] = useState(false);

  let userName =
    userData?.name?.split(" ")[0] ||
    userData?.name ||
    userData?.institute?.name;

  const examData = [
    {
      title: "English",
      description: "Spoken English, IELTS, TOEFL, PTE",
      link: "/english",
    },
    // {
    //   title: "CUET Exam",
    //   description: "For UG, PG, Research Programs",
    //   link: "/cuet",
    // },
    {
      title: "School Preparation",
      description: "for 9th to 12th exam",
      link: "/academics",
    },
    {
      title: "Languages",
      description: "Global 1-on-1 immersion.",
      link: "/languages", // Keeps the 'Coming Soon' state by not providing a link
    },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById("app-download");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setTopLocationBar(false);
    }
  };

  const examDataMobile = [
    { title: "CUET ", description: "For UG, PG, Research Programs" },
    { title: "IIT-JEE ", description: "UG Engineering Exam" },
    { title: "School Preparation", description: "for 9th to 12th exam" },
    { title: "NEET ", description: "UG medical admissions." },
    { title: "CLAT ", description: "Law entrance exam" },
    { title: "CLAT ", description: "Law entrance exam" },
  ];

  // Performance Update: Added cleanup to prevent memory leaks
  useEffect(() => {
    const removeDropdown = (e) => {
      setTopLocationBar(false);
    };
    document.body.addEventListener("click", removeDropdown);
    return () => document.body.removeEventListener("click", removeDropdown);
  }, []);

  return (
    <div className="min-h-[60px] md:min-h-[70px]">
      {" "}
      {/* Reserved space to prevent CLS */}
      <div
        className={`flex justify-between items-center md:px-10 px-3 py-3 bg-white w-full sticky top-0 z-[100]`}
      >
        <Link legacyBehavior prefetch={false} href={"/"}>
          <a className="flex items-center">
            <Image
              width={180} // Explicit width for performance
              height={45} // Explicit height for performance
              src={ostelloLogo}
              alt="Ostello"
              priority // Preloads image for LCP improvement
              className="md:w-[180px] w-[120px] h-auto object-contain"
            />
          </a>
        </Link>

        {router.route !== "/english" && (
          <div>
            <nav className="md:flex hidden">
              <Link legacyBehavior prefetch={false} href="/">
                <p
                  className={`${text}  text-[16px] font-semibold text-primary mx-3 cursor-pointer`}
                >
                  Home
                </p>
              </Link>

              <div className="relative">
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    setTopLocationBar(!topLocationBar);
                    setCourseBar(false);
                    e.stopPropagation();
                  }}
                  className="flex items-center mx-3 cursor-pointer"
                >
                  <p className="text-[#000000] text-[16px]">Choose Your Goal</p>
                  <GoChevronDown
                    className={`ml-1 text-[16px] transition-transform duration-200 ${topLocationBar ? "rotate-180" : ""}`}
                  />
                </div>

                {topLocationBar && (
                  <div className="absolute top-12 right-0 w-[600px] bg-white shadow-lg rounded-[10px] p-6 z-50 animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="grid grid-cols-2 gap-x-5">
                      {examData.map((exam, index) => (
                        <div
                          key={index}
                          onClick={(e) => {
                            if (exam.link) {
                              router.push(exam.link);
                            } else {
                              scrollToSection(exam.id);
                            }
                            e.stopPropagation();
                          }}
                          className="flex flex-col cursor-pointer pb-4 hover:bg-slate-50 rounded-lg p-2 transition-colors"
                        >
                          <div className="flex items-center justify-between w-full">
                            <h3 className="text-[18px] font-semibold text-black">
                              {exam.title}
                            </h3>
                            <FiArrowRight
                              size={20}
                              className="text-purple-500"
                            />
                          </div>
                          <p className="text-[14px] text-[#787878]">
                            {exam.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {router.pathname !== "/" && (
                <Link legacyBehavior prefetch={false} href="/blogs">
                  <p
                    className={`${text} text-[#000000] text-[16px] mx-3 cursor-pointer`}
                  >
                    Blog
                  </p>
                </Link>
              )}
            </nav>
          </div>
        )}

        {!isAuthenticated ||
        (typeof window !== "undefined" &&
          window.localStorage.getItem("USER_TYPE") === "2") ? (
          <div className=" md:flex hidden flex-row items-center gap-5">
            {router.pathname === "/educators" ? (
              <button
                onClick={() => {
                  router.push("https://institute.ostello.co.in/login");
                }}
                className="border-2 border-[#7D23E0] text-[#7D23E0] px-5 py-3 font-medium rounded-[20px] hover:bg-purple-50 transition-colors"
              >
                Login as an Educator
              </button>
            ) : (
              <div>
                {router.route !== "/english" ? (
                  <button
                    onClick={() => {
                      router.push("/educators");
                    }}
                    className="border-2 border-[#7D23E0] text-[#7D23E0] px-5 py-3 font-medium rounded-[20px] hover:bg-purple-50 transition-colors"
                  >
                    Become a Tutor
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      document
                        .getElementById("educators")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-primary hover:opacity-90 text-white px-6 py-3 rounded-full font-medium shadow-lg shadow-primary/30 transition-all"
                  >
                    Book Your Trial →
                  </button>
                )}
              </div>
            )}

            <button
              onClick={() => {
                setLoginPopUp(true);
              }}
              className="bg-[#7D23E0] text-white px-5 py-3 font-medium rounded-[20px] hover:opacity-90 transition-all"
            >
              Login as a Student
            </button>
          </div>
        ) : (
          <div className="md:flex hidden justify-center text-black space-x-2">
            <div
              className="flex items-center cursor-pointer"
              onClick={() => {
                const userType = window.localStorage.getItem("USER_TYPE");
                if (userType === "1") router.push("/admin-dashboard/overview");
                else if (userType === "3") router.push("/student/my-batches");
                else if (["6", "7"].includes(userType))
                  router.push("/caller-dashboard/search");
                else router.push("/");
              }}
            >
              {userData?.avatar ? (
                <div className="h-10 w-10 rounded-full flex items-center justify-center p-1">
                  <Image
                    src={userData?.avatar?.url}
                    height={40}
                    width={40}
                    className="h-10 w-10 rounded-full object-cover"
                    alt="avatar"
                  />
                </div>
              ) : (
                <div className="bg-primary h-10 w-10 rounded-full flex items-center justify-center p-1 text-white cursor-pointer ">
                  {userName?.slice(0, 1).toUpperCase()}
                </div>
              )}
              <p className="text-primary text-lg ml-2 cursor-pointer font-bold">
                {!isEmpty(userName) && capitalizeFirstLetter(userName)}
              </p>
            </div>
          </div>
        )}

        {loginPopUp && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[200] backdrop-blur-sm"
            onClick={() => setLoginPopUp(false)}
          >
            <div
              className="p-6 rounded-lg animate-in zoom-in duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <StudentLogin
                onClose={() => {
                  setLoginPopUp(false);
                }}
              />
            </div>
          </div>
        )}

        <div className="md:hidden block">
          <div
            className="bg-primary rounded px-3 py-2 active:scale-95 transition-transform"
            onClick={() => setIsMenuOpen(true)}
          >
            <AiOutlineMenu className="text-white" size={20} />
          </div>

          <div
            className={`transition-transform duration-300 transform-gpu will-change-transform ${
              !isMenuOpen ? "translate-x-full" : "translate-x-0"
            } w-[80vw] md:w-[48vh] h-screen bg-white shadow-4xl right-0 top-0 p-5 z-[250] fixed`}
          >
            <div className="flex justify-between items-center  pb-4 mb-4">
              <Link legacyBehavior prefetch={false} href={"/"}>
                <Image
                  width={120}
                  height={30}
                  src={ostelloLogo}
                  alt="Ostello"
                  className="w-[120px] h-auto"
                />
              </Link>
              <GiCancel
                onClick={() => {
                  setIsMenuOpen(false);
                }}
                className="text-2xl text-[#FF0000] cursor-pointer"
              />
            </div>

            {!isAuthenticated ||
            (typeof window !== "undefined" &&
              window.localStorage.getItem("USER_TYPE") === "2") ? (
              <div className="mt-3 flex flex-col gap-3">
                <button
                  onClick={() =>
                    router.push(
                      router.pathname === "/educators"
                        ? "https://institute.ostello.co.in/login"
                        : "/educators",
                    )
                  }
                  className="border-2 border-[#7D23E0] text-[#7D23E0] px-5 py-3 font-bold rounded-[20px] w-full"
                >
                  {router.pathname === "/educators"
                    ? "Educator Login"
                    : "Instructor Login"}
                </button>

                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setLoginPopUp(true);
                  }}
                  className="bg-[#7D23E0] text-white px-5 py-3 font-bold rounded-[20px] w-full"
                >
                  Student Login
                </button>
              </div>
            ) : (
              <div
                onClick={() => {
                  const userType = window.localStorage.getItem("USER_TYPE");
                  if (userType === "1")
                    router.push("/admin-dashboard/overview");
                  else if (userType === "3") router.push("/student/my-batches");
                  else if (["6", "7"].includes(userType))
                    router.push("/caller-dashboard/search");
                  else router.push("/");
                }}
                className="flex items-center space-x-2 py-1 "
              >
                <div className="bg-primary h-10 w-10 rounded-full flex items-center justify-center text-white font-bold">
                  {userName?.slice(0, 1).toUpperCase()}
                </div>
                <p className="text-primary font-bold text-lg">
                  {capitalizeFirstLetter(userName || "")}
                </p>
              </div>
            )}

            <div className="flex flex-col gap-4 mt-6">
              <Link href="/">
                <p
                  className="text-[20px] font-bold text-slate-800"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </p>
              </Link>
              <div className="relative my-1">
                {/* Toggle Button */}
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    setTopLocationBar(!topLocationBar);
                    setCourseBar(false);
                    e.stopPropagation();
                  }}
                  className="flex items-center font-bold cursor-pointer"
                >
                  <p className="text-[#000000] text-[20px]">Choose Your Goal</p>
                  {topLocationBar ? (
                    <GoChevronDown className="ml-1 text-[16px] rotate-180" />
                  ) : (
                    <GoChevronDown className="ml-1 text-[16px]" />
                  )}
                </div>

                {/* Dropdown Content */}
                {topLocationBar && (
                  <div className="absolute top-7 left-0 w-fit bg-white shadow-lg rounded-[10px] p-6 z-50 ">
                    <div className="">
                      {examData.map((exam, index) => (
                        <div
                          key={index}
                          onClick={(e) => {
                            if (exam.link) {
                              router.push(exam.link);
                            } else {
                              scrollToSection(exam.id);
                            }
                            e.stopPropagation();
                          }}
                          className="flex flex-col cursor-pointer pb-2"
                        >
                          <div className="flex items-center justify-between w-full">
                            <h3 className="text-[16px] font-semibold text-black">
                              {exam.title}
                            </h3>
                            <FiArrowRight
                              size={16}
                              className="text-purple-500"
                            />
                          </div>
                          <p className="text-[14px] text-[#787878]">
                            {exam.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {router.pathname !== "/" && (
                <Link href="/blogs">
                  <p
                    className="text-[20px] font-bold text-slate-800"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Blog
                  </p>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
