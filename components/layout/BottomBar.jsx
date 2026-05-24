import {
  HomeOutlined,
  ImportOutlined,
  UserAddOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/router";
import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  authSelector,
  getUser,
  setAuthModalState,
} from "../../redux/slices/authSlice";
import {
  setLogoForBottomMenu,
  setShowSideBar,
} from "../../redux/slices/UserProfileSidePopUp";
import AuthModal from "../pages/HomeLanding/Header/Navbar/AuthModal";

const BottomBar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const dispatch = useDispatch();
  const [activeUrl, setActiveUrl] = useState("/");
  const [open, setOpen] = useState(false);
  const { isAuthenticated, userData } = useSelector(authSelector);
  const router = useRouter();

  let userName = userData?.name;

  useEffect(() => {
    if (!isAuthenticated) {
      dispatch(getUser());
    }
  }, [isAuthenticated, dispatch]);

  const [scrollPosition, setScrollPosition] = useState(0);
  const [visibleBar, setVisibleBar] = useState(true);

  const handleScroll = useCallback(() => {
    const position = window.pageYOffset;
    setScrollPosition((prev) => {
      setVisibleBar(prev >= position);
      return position;
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  const bottomNavs = [
    {
      title: "Home",
      url: "/",
      icon: <HomeOutlined className="text-xl" />,
    },
    {
      title: "Invite & Earn",
      url: "/profile/invite&earns",
      icon: <UserAddOutlined className="text-xl" />,
    },
  ];

  const handleClose = () => setOpen(false);
  const handleOpen = () => setOpen(true);

  const handleNavigation = (item) => {
    if (
      item.url === "/profile/invite&earns" &&
      (!isAuthenticated || userData.usertype !== 3)
    ) {
      setOpen(true);
      dispatch(setAuthModalState(2));
      return;
    }
    router.push(item.url);
    setActiveUrl(item.url);
    dispatch(setShowSideBar(item.sidebar));
    dispatch(setLogoForBottomMenu(item.logoBottomMenu));
  };

  const handleAccountNavigation = () => {
    const accountUrl =
      userData.usertype === 3
        ? "/profile"
        : userData.usertype === 1
        ? "/admin-dashboard/overview"
        : "merchant/dashboard/profile";
    router.push(accountUrl);
    setActiveUrl(accountUrl);
    dispatch(setShowSideBar(true));
    dispatch(setLogoForBottomMenu(false));
  };

  const handleLoginClick = () => {
    setOpen(true);
    dispatch(setAuthModalState(2));
  };

  console.log(router.pathname);

  return (
    <div
      className={`md:hidden ${visibleBar ? "" : "hidden"} ${
        router.pathname.includes("/branded-app") ? "hidden" : ""
      }
        ${router.pathname.includes("/integration") ? "hidden" : ""}`}
    >
      <AuthModal
        handleClose={handleClose}
        handleOpen={handleOpen}
        open={open}
      />
      <div className="fixed bottom-0 w-full hidden">
        <div className="bg-white flex justify-around py-1 rounded-xl rounded-b-none w-full">
          {bottomNavs.map((item, i) => (
            <div
              onClick={() => handleNavigation(item)}
              key={i}
              className={`flex items-center justify-center flex-col mx-2 font-medium cursor-pointer ${
                activeUrl === item.url ? "text-[#7D23E0]" : "text-gray-400"
              }`}
            >
              {item.icon}
              <p>{item.title}</p>
            </div>
          ))}
          {isAuthenticated ? (
            <div
              onClick={handleAccountNavigation}
              className={`flex items-center justify-center flex-col mx-2 font-medium cursor-pointer ${
                activeUrl.includes("/profile")
                  ? "text-[#7D23E0]"
                  : "text-gray-400"
              }`}
            >
              <UserOutlined className="text-xl" />
              <p>Account</p>
            </div>
          ) : (
            <div
              onClick={handleLoginClick}
              className={`flex items-center justify-center flex-col mx-2 font-medium cursor-pointer ${
                activeUrl === "/login" ? "text-[#7D23E0]" : "text-gray-400"
              }`}
            >
              <ImportOutlined className="text-xl" />
              <p>Login</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BottomBar;
