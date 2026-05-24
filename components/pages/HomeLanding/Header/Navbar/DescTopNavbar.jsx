import Link from "next/link";
import React, { useEffect, useState } from "react";
import { GoChevronDown } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import {
  authSelector,
  getUser,
  setAuthModalState,
} from "../../../../../redux/slices/authSlice";
import { useRouter } from "next/router";
import { assets } from "../../../../../utils/assets";
import { capitalizeFirstLetter, isEmpty } from "../../../../../utils/utils";
import { IoIosArrowBack } from "react-icons/io";
import Image from "next/image";
import dynamic from "next/dynamic";

const CoursesDropDown = dynamic(
  () => {
    return import("./CoursesDropDown");
  },
  { ssr: false }
);

const DescTopNavbar = ({ usingFor, bg, setOpen }) => {
  const text = `hover:text-primary`;
  const ostelloLogo = assets.images.ostello_titled_logo;
  const { isAuthenticated, userData } = useSelector(authSelector);
  const { usertype } = userData;
  const router = useRouter();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!isAuthenticated) {
      dispatch(getUser());
    }
  }, [isAuthenticated, dispatch]);

  console.log(isAuthenticated, userData);

  let userName =
    userData?.name?.split(" ")[0] ||
    userData?.name ||
    userData?.institute?.name;

  const [topLocationBar, setTopLocationBar] = useState(false);
  const [courseBar, setCourseBar] = useState(false);

  useEffect(() => {
    document.body.addEventListener("click", removeDropdown);
    document.addEventListener("scroll", removeDropdown);
  }, []);

  const removeDropdown = (e) => {
    e.preventDefault();
    setTopLocationBar(false);
    setCourseBar(false);
    e.stopPropagation();
  };

  return (
    <div className="">
      <div
        className={`flex justify-between items-center md:px-10 py-3  ${text} ${bg}`}
      >
        <Link legacyBehavior prefetch={false} href={"/"}>
          <Image
            width="0"
            height="0"
            sizes="100vw"
            src={ostelloLogo}
            alt=""
            className="w-40 h-[45px]"
          />
        </Link>

        {usingFor === "merchant" ? (
          ""
        ) : (
          <nav className="flex">
            <Link legacyBehavior prefetch={false} href="/about-us">
              <p
                className={`${text} text-[#000000] text-[16px] mx-3 cursor-pointer`}
              >
                About Us
              </p>
            </Link>

            <CoursesDropDown
              setCourseBar={setCourseBar}
              courseBar={courseBar}
              setTopLocationBar={setTopLocationBar}
              text={text}
            />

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
                <p className={`${text} text-[#000000] text-[16px] `}>
                  Top Locations
                </p>
                {topLocationBar ? (
                  <GoChevronDown className="ml-1 text-[16px] rotate-180" />
                ) : (
                  <GoChevronDown className="ml-1 text-[16px]" />
                )}
              </div>
              {topLocationBar ? (
                <div className="absolute left-0 z-10 mt-6 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1" role="none">
                    <div
                      className={`flex ${text} text-[#000000] justify-between cursor-pointer  items-center`}
                      onClick={() => {
                        router.push("/toplocation/delhi");
                      }}
                    >
                      <p className={`  text-[16px]  px-4 py-2 `}>Delhi</p>
                      <IoIosArrowBack
                        className={`mr-2   text-[16px] rotate-180`}
                      />
                    </div>
                    <div
                      onClick={() => {
                        router.push("/toplocation/haryana");
                      }}
                      className={`flex ${text} text-[#000000] justify-between cursor-pointer  items-center`}
                    >
                      <p className={`  text-[16px]  px-4 py-2 `}>Haryana</p>
                      <IoIosArrowBack
                        className={`mr-2   text-[16px] rotate-180`}
                      />
                    </div>
                    <div
                      className={`flex ${text} text-[#000000] justify-between cursor-pointer  items-center`}
                      onClick={() => {
                        router.push("/toplocation/uttar-pradesh");
                      }}
                    >
                      <p className={`  text-[16px]  px-4 py-2 `}>
                        Uttar Pradesh
                      </p>
                      <IoIosArrowBack
                        className={`mr-2   text-[16px] rotate-180`}
                      />
                    </div>
                    <div
                      className={`flex ${text} text-[#000000] justify-between cursor-pointer  items-center`}
                      onClick={() => {
                        router.push("/toplocation/jharkhand");
                      }}
                    >
                      <p className={`  text-[16px]  px-4 py-2 `}>Jharkhand</p>
                      <IoIosArrowBack
                        className={`mr-2   text-[16px] rotate-180`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>

            <Link legacyBehavior prefetch={false} href="/blogs">
              <p
                className={`${text} text-[#000000] text-[16px] mx-3 cursor-pointer`}
              >
                Blogs
              </p>
            </Link>
          </nav>
        )}

        {usingFor === "blog" ? (
          <div className="flex space-x-4">
            <button
              onClick={() => {
                setOpen(true);
                dispatch(setAuthModalState(2));
              }}
              className="py-2 px-4 border border-gray/20 rounded-md"
            >
              Log In
            </button>
            <button
              onClick={() => {
                setOpen(true);
                dispatch(setAuthModalState(4));
              }}
              className="py-2 px-4 border border-primary rounded-md bg-primary text-white"
            >
              Sign up
            </button>
          </div>
        ) : usingFor === "merchant" ? (
          !isAuthenticated ||
          (typeof window !== "undefined" &&
            window.localStorage.getItem("USER_TYPE") === "2") ? (
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  router.push("https://institute.ostello.co.in/login");
                }}
                className="py-2 px-4 border border-primary bg-primary text-white rounded-md"
              >
                Log In
              </button>
            </div>
          ) : (
            <div className="flex justify-center text-black space-x-2">
              <div
                className="flex items-center"
                onClick={() =>
                  router.push(
                    typeof window !== "undefined" &&
                      window.localStorage.getItem("USER_TYPE") === "1"
                      ? "/admin-dashboard/overview"
                      : typeof window !== "undefined" &&
                        window.localStorage.getItem("USER_TYPE") === "3"
                      ? "/profile"
                      : typeof window !== "undefined" &&
                        window.localStorage.getItem("USER_TYPE") === "6"
                      ? "/caller-dashboard/search"
                      : typeof window !== "undefined" &&
                        window.localStorage.getItem("USER_TYPE") === "7"
                      ? "/caller-dashboard/search"
                      : "/"
                  )
                }
              >
                <div className="bg-primary h-10 w-10 rounded-full flex items-center justify-center p-1 text-white cursor-pointer ">
                  {userName?.slice(0, 1).toUpperCase()}
                </div>
                <p className="text-primary text-lg ml-2 cursor-pointer">
                  {!isEmpty(userName) && capitalizeFirstLetter(userName)}
                </p>
              </div>
            </div>
          )
        ) : (
          <div className="flex justify-center items-center space-x-5">
            {!isAuthenticated ||
            (typeof window !== "undefined" &&
              window.localStorage.getItem("USER_TYPE") === "2") ? (
              <button
                onClick={() => {
                  setOpen(true);
                  dispatch(setAuthModalState(2));
                }}
                className="py-2 text-[16px] hover:bg-primary hover:text-white rounded-2xl text-primary px-4 border border-gray/20 rounded-md"
              >
                Get Started
              </button>
            ) : (
              <div className="flex justify-center text-black space-x-2">
                <div
                  className="flex items-center"
                  onClick={() =>
                    router.push(
                      typeof window !== "undefined" &&
                        window.localStorage.getItem("USER_TYPE") === "1"
                        ? "/admin-dashboard/overview"
                        : typeof window !== "undefined" &&
                          window.localStorage.getItem("USER_TYPE") === "3"
                        ? "/profile"
                        : "/caller-dashboard/search"
                    )
                  }
                >
                  {userData?.avatar?.url ? (
                    <Image
                      src={`https://cdn.ostello.co.in/${userData?.avatar?.key}`}
                      className="mx-auto h-10 w-10 cursor-pointer"
                      height={10}
                      width={10}
                      style={{
                        // height: "200px",
                        // width: "200px",
                        borderRadius: "50%",
                      }}
                      alt=""
                    />
                  ) : (
                    <div className="bg-primary h-10 w-10 rounded-full flex items-center justify-center p-1 text-white cursor-pointer ">
                      {userName?.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <p className="text-primary text-lg ml-2 cursor-pointer">
                    {!isEmpty(userName) && capitalizeFirstLetter(userName)}
                  </p>
                </div>
              </div>
            )}

            {usingFor === "chat" ? (
              ""
            ) : (
              <Link legacyBehavior prefetch={false} href="/branded-app">
                <p
                  className={`${
                    (typeof window !== "undefined" &&
                      window.localStorage.getItem("USER_TYPE") === "1") ||
                    (typeof window !== "undefined" &&
                      window.localStorage.getItem("USER_TYPE") === "2") ||
                    (typeof window !== "undefined" &&
                      window.localStorage.getItem("USER_TYPE") === "3") ||
                    (typeof window !== "undefined" &&
                      window.localStorage.getItem("USER_TYPE") === "7") ||
                    (typeof window !== "undefined" &&
                      window.localStorage.getItem("USER_TYPE") === "8")
                      ? "hidden"
                      : "block"
                  } text-white text-[16px] bg-primary hover:text-primary border border-primary  hover:bg-white rounded-md px-4 py-2 duration-300`}
                >
                  List your institute
                </p>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DescTopNavbar;
