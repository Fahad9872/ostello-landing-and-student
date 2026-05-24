import React, { useEffect, useState } from "react";

import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import {
  addAccessToken,
  addRefreshToken,
  authSelector,
  setAuthModalState,
} from "../../../../../redux/slices/authSlice";
import axios from "axios";
import { host } from "../../../../../utils/constant";
import { useGoogleLogin } from "@react-oauth/google";
import { addRegisterData } from "../../../../../redux/slices/signUpSlice";
import dynamic from "next/dynamic";
import toast from "react-hot-toast";

const Modal = dynamic(
  () => {
    return import("../../../../UI/Modal/Modal");
  },
  { ssr: false }
);
const ProfileAndPin = dynamic(
  () => {
    return import("./ProfileAndPin");
  },
  { ssr: false }
);
const SignUpWithGoogle = dynamic(
  () => {
    return import("./SignUpWIthGoogle");
  },
  { ssr: false }
);
const SignInDefault = dynamic(
  () => {
    return import("./SignInDefault");
  },
  { ssr: false }
);
const SignInNumber = dynamic(
  () => {
    return import("./SignInNumber");
  },
  { ssr: false }
);
const SignInOTP = dynamic(
  () => {
    return import("./SignInOTP");
  },
  { ssr: false }
);
const SignUpDefault = dynamic(
  () => {
    return import("./SignUpDefault");
  },
  { ssr: false }
);
const SignUpNumber = dynamic(
  () => {
    return import("./SignUpNumber");
  },
  { ssr: false }
);
const SignUpOTP = dynamic(
  () => {
    return import("./SignUpOTP");
  },
  { ssr: false }
);
const SignUpComplete = dynamic(
  () => {
    return import("./SignUpComplete");
  },
  { ssr: false }
);

const AuthModal = ({ handleClose, open, handleOpen }) => {
  const [mobilenumber, setmobilenumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState("default");
  const { isAuthenticated, authModalState } = useSelector(authSelector);
  const [referral, setReferral] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();
  const [otpSent, setOtpSent] = useState(false);
  const handleOtpSent = () => {
    setOtpSent(true);
  };

  const handleLoading = () => {
    setLoading(!loading);
  };

  const handleMobileNumber = (val) => {
    setmobilenumber(val);
  };
  const handleActive = (val) => {
    setActive(val);
  };

  const serverLogin = async (postBody, response) => {
    console.log(postBody, response, "google login");
    const config = {
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    };
    try {
      const response = await axios.post(
        `${host}/auth/google`,
        {
          access_token: JSON.stringify(postBody),
        },
        config
      );

      console.log(response, "google login");
      const email = response?.data?.user?.email;
      const name = response?.data?.user?.name;
      typeof window !== "undefined" && window.localStorage.clear();

      // getting the user data.. and saving it to localStorage ..
      axios
        .get(`${host}/users?email=${email}`, {
          headers: {
            "Access-Control-Allow-Origin": "*",
          },
        })
        .then(async (userRes) => {
          try {
            const tokens = await axios.post(
              `${host}/users/login/google`,
              {
                access_token: JSON.stringify(postBody),
                email: email,
                usertype: 3,
              },
              config
            );

            console.log(tokens, "tokens");
            const { access_token, refresh_token } = tokens?.data?.message;
            dispatch(addAccessToken(access_token));
            dispatch(addRefreshToken(refresh_token));

            const { usertype, institute } = userRes.data.message;
            typeof window !== "undefined" &&
              window.localStorage.setItem("OWNER_ID", userRes.data.message.id);
            localStorage.setItem("USER_TYPE", userRes.data.message.usertype);
            // redirecting user after successfully logged in...
            if (usertype === 1) router.push("/admin-dashboard/overview");
            else if (usertype === 2) {
              if (institute === null) router.push("/merchant/details");
              else {
                typeof window !== "undefined" &&
                  window.localStorage.setItem("INSTITUTE_ID", institute.id);
                typeof window !== "undefined" &&
                  window.localStorage.setItem(
                    "OWNER_PHONE",
                    institute.phonenumber
                  );

                router.push("/merchant/dashboard");
              }
            } else {
              toast.success("Login Successfully");
              typeof window !== "undefined" && window.location.reload();
              handleClose();
            }
          } catch (error) {
            console.log(error, "tokens");
          }
        })
        .catch((err) => {
          console.error(err);
          dispatch(addRegisterData({ email: email }));
          dispatch(addRegisterData({ name: name }));
          dispatch(setAuthModalState(9));
        });
    } catch (err) {}
  };

  const handleGoogleSignIn = useGoogleLogin({
    flow: "implicit",
    scope: [
      "openid",
      "https://www.googleapis.com/auth/userinfo.profile",
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/user.phonenumbers.read",
    ].join(" "),
    onSuccess: (response) => {
      console.log(response, "google login");
      //
      // setOpen(true);
      // dispatch(googleLoginSuccess(response.tokenObj));
      serverLogin(response.access_token, response);
    },

    onError: (err) => {
      console.error(err);
    },
  });

  useEffect(() => {
    if (authModalState === 0) {
      handleClose();
    }
  }, [authModalState]);

  return (
    <div className=" bg-white rounded-[10px] md:max-md:w-[370px] w-[300px]">
      <Modal closeOnOutsideClick={false} onClose={handleClose} open={open}>
        {authModalState === 1 ? (
          <SignInDefault {...{ handleClose, handleGoogleSignIn }} />
        ) : authModalState === 2 ? (
          <SignInNumber
            {...{
              handleActive,
              handleClose,
              handleNumber: handleMobileNumber,
              handleGoogleSignIn,
              loading,
              handleLoading,
              handleOtpSent,
              otpSent,
            }}
          />
        ) : authModalState === 3 ? (
          <SignInOTP
            {...{
              handleActive,
              handleOtpSent,
              otpSent,
              handleClose,
              mobilenumber,
              loading,
              handleLoading,
            }}
          />
        ) : authModalState === 4 ? (
          <SignUpDefault {...{ handleClose, handleGoogleSignIn }} />
        ) : authModalState === 5 ? (
          <SignUpNumber
            {...{
              referral,
              setReferral,
              handleActive,
              handleClose,
              handleNumber: handleMobileNumber,
              handleGoogleSignIn,
              loading,
              handleLoading,
              mobilenumber,
              handleOtpSent,
              otpSent,
            }}
          />
        ) : authModalState === 6 ? (
          <SignUpOTP
            {...{
              handleActive,
              handleClose,
              handleOtpSent,
              otpSent,
              mobilenumber,
              loading,
              handleLoading,
            }}
          />
        ) : authModalState === 7 ? (
          <SignUpComplete
            {...{
              handleClose,
              mobilenumber,
              loading,
              handleLoading,
              referral,
              handleOpen,
            }}
          />
        ) : authModalState === 8 ? (
          <ProfileAndPin
            {...{
              handleClose,
            }}
          />
        ) : authModalState === 9 ? (
          <SignUpWithGoogle
            {...{
              handleClose,
              handleActive,
              handleNumber: handleMobileNumber,
              handleGoogleSignIn,
              mobilenumber,
            }}
          />
        ) : null}
      </Modal>
    </div>
  );
};
export default AuthModal;
