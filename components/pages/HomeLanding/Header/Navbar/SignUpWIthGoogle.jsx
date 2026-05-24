import PhoneInput from "react-phone-number-input";
import google from "../../../../../assets/google.svg";
import toast from "react-hot-toast";
import axios from "axios";
import { phoneNumberToNumber } from "../../../../../utils/utils";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { TiWarningOutline } from "react-icons/ti";
import { VioletParagrapgh } from "../../../../auth/student/sub-components/layout";
import { LeftOutlined } from "@ant-design/icons/lib/icons";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addAccessToken,
  addRefreshToken,
  addUserData,
  setAuthModalState,
} from "../../../../../redux/slices/authSlice";
import { selectSignUp } from "../../../../../redux/slices/signUpSlice";
import { ACCESS_TOKEN, host } from "../../../../../utils/constant";
import useGeoLocation from "../../../../hooks/useGeoLocation";
const OTPInput = dynamic(
  () => {
    return import("otp-input-react");
  },
  { ssr: false },
);
const ResendOTP = dynamic(
  () => {
    return import("otp-input-react");
  },
  { ssr: false },
);
export default function SignUpWithGoogle({
  handleClose,
  handleActive,
  handleNumber,
  handleGoogleSignIn,
  mobilenumber,
}) {
  const [value, setValue] = useState("+91");
  const mobileNumRef = useRef(null);
  const router = useRouter();

  const [OTP, setOTP] = useState("");
  const [otpSec, setOtpSec] = useState(30);
  const [otpSent, setOtpSent] = useState(true);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  mobilenumber = mobilenumber?.toString();
  const [isVerified, setIsVerified] = useState(false);
  const [otpSentOnce, setOtpSentOnce] = useState(false);
  const { registerData } = useSelector(selectSignUp);
  const location = useGeoLocation();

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

  console.log("otpSec:", otpSec);

  const handleOTPSend = (e) => {
    e.preventDefault();
    setOtpSent(true);
    setOtpSec(30);
    axios({
      method: "get",
      url: `${host}/auth/otp/resend`,
      params: {
        phonenumber:
          phoneNumberToNumber(mobilenumber) || registerData?.phonenumber,
        retrytype: "text",
      },
    })
      .then((res) => {
        res && setOtpSentOnce(true);
      })

      .catch((err) => {});
  };

  const [otpError, setOtpError] = useState(false);

  const handleKeyDown = (evt) => {
    if (["e", "E", "+", "-"].includes(evt.key)) {
      evt.preventDefault();
    }
  };

  const handleInput = (evt) => {
    const value = evt.target.value;

    // Remove any non-numeric characters
    const cleanedValue = value.replace(/\D/g, "");

    // Ensure the length does not exceed 10 digits
    if (cleanedValue.length > 10) {
      evt.target.value = cleanedValue.slice(0, 10); // Limit to 10 digits
    }
    if (cleanedValue.length === 10) {
      setError("");
    }
  };

  const [otpShow, setOtpShow] = useState(false);

  return (
    <div className=" rounded-[10px] md:w-[370px] w-[300px]">
      {!otpShow ? (
        <div>
          <div className="flex text-white rounded-t-[5px] bg-primary h-[80px] justify-center items-center">
            <div className="text-center flex flex-col w-full">
              <div className="flex justify-around mt-3">
                {/* <LeftOutlined
              onClick={() => {
                dispatch(setAuthModalState(1));
              }}
              className="pl-3 text-[14px] font-bold"
            /> */}

                <span className="text-[14px] pl-3 font-bold ml-20">
                  You are not registered in our website
                </span>
                <p
                  className="cursor-pointer text-[16px] font-bold ml-[80px] mr-[20px]"
                  onClick={handleClose}
                >
                  x
                </p>
              </div>
              <p className="text-[12px] pr-3 pl-3">
                Add your phonenumber for the verification
              </p>
            </div>
          </div>
          <div className="bg-white pt-5 rounded-b-[10px]">
            <div className="flex flex-col gap-4 p-3 items-center ">
              <div className="h-10 px-4 border-b border-[#D0D5DD] lg:w-5/5 flex items-center text-lg w-full">
                <PhoneInput
                  className="w-10"
                  placeholder="Enter your mobile number"
                  defaultCountry="IN"
                  value={value}
                  onChange={setValue}
                  international
                />
                <p className="py-2">{value}</p>
                <p className="px-2 text-3xl text-gray">|</p>
                <input
                  onKeyDown={handleKeyDown}
                  onInput={handleInput}
                  ref={mobileNumRef}
                  type="text"
                  className="form-control
          block
          w-full
          py-1.5
          text-lg
          font-normal
          text-gray-700
          transition
          ease-in-out
          m-0
          focus:text-gray-700 focus:bg-white focus:outline-none"
                  placeholder="Mobile No."
                />
              </div>

              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                id="ostello-done-button"
                onClick={() => {
                  if (
                    phoneNumberToNumber(mobileNumRef.current.value).toString()
                      .length === 10
                  ) {
                    handleNumber(mobileNumRef.current.value);
                    axios
                      .get(
                        `${host}/users/exists?phonenumber=${phoneNumberToNumber(
                          mobileNumRef.current.value,
                        )}&userType=3`,
                      )
                      .then(async (res) => {
                        if (res.data.message.usertype !== 2) {
                          await axios({
                            method: "get",
                            url: `${host}/auth/otp/generate`,
                            params: {
                              phonenumber: phoneNumberToNumber(
                                mobileNumRef.current.value,
                              ),
                              // email: emailRef.current.value,
                            },
                            headers: {
                              "Access-Control-Allow-Origin": "*",
                            },
                          }).then(() => {
                            handleActive("otp");
                            setOtpShow(true);
                          });
                        } else {
                          toast.error(
                            "You are not student. Login with this page !",
                          );
                          handleClose();
                          return router.push(
                            "https://institute.ostello.co.in/login",
                          );
                        }
                      })
                      .catch((err) => {
                        console.error(err);
                        if (err.message === "Network Error") {
                          toast.error("Server is under maintainence");
                        } else {
                          handleActive("otp");
                          setOtpShow(true);
                        }
                      });
                  } else {
                    // Check if the value is 10 digits
                    if (
                      phoneNumberToNumber(mobileNumRef.current.value).toString()
                        .length === 10
                    ) {
                      setError(""); // Reset error message when the input is exactly 10 digits
                    } else {
                      setError("Mobile number must be exactly 10 digits.");
                    }
                  }
                }}
                className="font-lg w-full ml-3 mr-3 px-2 py-2 text-white bg-primary border border-[#D0D5DD] rounded-[10px] active:opacity-75"
              >
                Continue
              </button>
            </div>

            <div className="relative flex p-5 items-center">
              <div className="flex-grow border-t border-[#D0D5DD]"></div>
              <span className="flex-shrink mx-4 text-[#333232]">or</span>
              <div className="flex-grow border-t border-[#D0D5DD]"></div>
            </div>
            <div className="flex flex-row items-center pb-5">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  handleGoogleSignIn();
                }}
                className="font-lg w-full ml-3 mr-3 px-2 py-2 text-[#333232] bg-white border border-[#D0D5DD] flex justify-start rounded-[10px] active:opacity-75"
              >
                <span className="text-left">
                  <img className="w-[20px] md:mr-10" src={google.src} alt="" />
                </span>
                <span className="ml-[80px]">GOOGLE</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex text-white rounded-t-[5px] bg-primary h-[80px] justify-center items-center">
            <div className="text-center flex flex-col w-full">
              <div className="flex justify-between items-center mt-3">
                <LeftOutlined
                  onClick={() => setOtpShow(false)}
                  className="pl-3 text-[14px] font-bold"
                />
                <span className="text-[18px] font-bold">Verify</span>
                <p
                  className="cursor-pointer text-[18px] w-[30px] h-[30px] font-bold pr-3"
                  onClick={() => {
                    handleClose();
                  }}
                >
                  x
                </p>
              </div>
              <p className="text-[12px] pr-3 pl-3 ">
                You’re just one step away from signing in
              </p>
              <p className="text-[13px] pr-3 pl-3 pb-5 font-bold">
                Sign up and get Cashback!
              </p>
            </div>
          </div>
          <div className="bg-white pt-5 rounded-b-[10px]">
            <div
              id="ostello-form"
              className="flex flex-col items-center w-full"
            >
              <h2 className="text-[#333232] font-bold text-center mt-5">
                OTP Verification
              </h2>
              <p className="text-[#333232] text-center mt-5">
                We have sent you an OTP on your mobile number XXXXXXXX
                {mobilenumber?.length
                  ? mobilenumber.slice(-4)
                  : registerData?.phonenumber?.toString()?.slice(-4)}
              </p>
              <div className="flex justify-center items-center mt-10 mb-7">
                <OTPInput
                  className={otpError ? "OTP-input" : "OTP-input-2"}
                  value={OTP}
                  onChange={setOTP}
                  autoFocus
                  OTPLength={4}
                  otpType="any"
                  disabled={false}
                  isInputNum={true}
                />
              </div>
              <div className="flex justify-center items-center font-dm-sans mb-5">
                <span style={{ color: "#F2747F" }}>
                  {otpError ? <TiWarningOutline /> : ""}
                </span>
                <span style={{ color: "#F2747F" }}>{otpError}</span>
              </div>

              <VioletParagrapgh
                onClick={() => {
                  dispatch(setAuthModalState(2));
                  handleActive("changenumber");
                }}
                content="Change mobile number?"
              />
              <div className="flex flex-row items-center w-full">
                <button
                  id="ostello-form-button"
                  disabled={OTP?.length === 4 ? false : true}
                  onClick={() => {
                    axios
                      .get(
                        `${host}/users/exists?phonenumber=${
                          mobilenumber || registerData?.phonenumber
                        }&userType=3`,
                      )
                      .then(async (res) => {
                        if (res.data.message.usertype !== 2) {
                          await axios
                            .post(`${host}/users/login/phone`, {
                              otp: OTP,
                              phonenumber: parseInt(
                                mobilenumber || registerData?.phonenumber,
                              ),
                              userType: res.data.message.usertype,
                            })
                            .then(({ data }) => {
                              setIsVerified(true);
                              const { access_token, refresh_token } =
                                data?.message;
                              dispatch(addAccessToken(access_token));
                              dispatch(addRefreshToken(refresh_token));
                              axios
                                .get(
                                  `${host}/users?phonenumber=${
                                    mobilenumber || registerData?.phonenumber
                                  }`,
                                  {
                                    headers: {
                                      "Access-Control-Allow-Origin": "*",
                                      Authorization: `Bearer ${ACCESS_TOKEN}`,
                                    },
                                  },
                                )
                                .then(async (res) => {
                                  if (res?.data?.message) {
                                    if (res?.data?.message?.usertype === 1) {
                                      dispatch(addUserData(res?.data?.message));
                                      const { usertype, institute } =
                                        res.data.message;
                                      typeof window !== "undefined" &&
                                        window.localStorage.setItem(
                                          "OWNER_ID",
                                          res.data.message?.id,
                                        );
                                      typeof window !== "undefined" &&
                                        window.localStorage.setItem(
                                          "OWNER_PHONE",
                                          res.data.message?.phonenumber,
                                        );
                                      typeof window !== "undefined" &&
                                        window.localStorage.setItem(
                                          "USER_TYPE",
                                          res.data.message?.usertype,
                                        );

                                      // redirecting user after successfully logged in...

                                      router.push("/admin-dashboard/overview");
                                    } else {
                                      dispatch(addUserData(res.data.message));
                                      typeof window !== "undefined" &&
                                        window.localStorage.setItem(
                                          "OWNER_ID",
                                          res.data.message.id,
                                        );
                                      typeof window !== "undefined" &&
                                        window.localStorage.setItem(
                                          "USER_TYPE",
                                          res.data.message.usertype,
                                        );

                                      //Enquiry Data submitted functions
                                      if (
                                        !registerData?.course &&
                                        !registerData?.institute
                                      ) {
                                        toast.success("Logged in Successfully");
                                        setTimeout(() => {
                                          typeof window !== "undefined" &&
                                            window.location.reload();
                                        }, 1000);
                                        handleClose();
                                      } else {
                                        const d = {
                                          name: registerData?.name,
                                          email: registerData?.email,
                                          phonenumber:
                                            phoneNumberToNumber(mobilenumber) ||
                                            registerData?.phonenumber,
                                          address: `${registerData?.area} , ${registerData?.pincode}`,
                                          description: registerData.description,
                                          courseid: registerData?.course?.id,
                                          instituteid:
                                            registerData?.institute?.id,
                                          institutename:
                                            registerData?.institute?.name,
                                          coursename:
                                            registerData?.course?.name,
                                        };

                                        try {
                                          const data = await axios.post(
                                            `${host}/forms/`,
                                            d,
                                            {
                                              headers: {
                                                "Access-Control-Allow-Origin":
                                                  "*",
                                                Authorization: `Bearer ${window.localStorage.getItem(
                                                  "ACCESS_TOKEN",
                                                )}`,
                                              },
                                            },
                                          );

                                          // toast.success(data.data.message)
                                          toast.success(
                                            "Enquiry data submitted!",
                                          );
                                          handleClose();
                                        } catch (err) {
                                          if (err?.response?.status === 400) {
                                            toast.error(
                                              "Enquiry already Filled!",
                                            );
                                          } else {
                                            toast.error(err.message);
                                          }
                                        } finally {
                                          // window.location.reload();
                                        }
                                      }
                                    }
                                  }
                                });
                            })
                            .catch((err) => {
                              if (err.response.status === 417) {
                                toast.error("OTP is wrong, Check your OTP");
                                setOtpError(true);
                                return;
                              }

                              toast.error(err.message);
                            });
                        }
                      })
                      .catch(async (err) => {
                        handleActive("otp");
                        //sign up with otp verify
                        axios
                          .get(
                            `${host}/auth/otp/verify?phonenumber=${mobilenumber}&otp=${OTP}`,
                            {
                              headers: {
                                "Access-Control-Allow-Origin": "*",
                                Authorization: `Bearer ${ACCESS_TOKEN}`,
                              },
                            },
                          )
                          .then(async (res) => {
                            const config = {
                              headers: {
                                "Access-Control-Allow-Origin": "*",
                              },
                            };
                            try {
                              const data = {
                                name: registerData.name,
                                email: registerData.email,
                                phonenumber:
                                  phoneNumberToNumber(mobilenumber) ||
                                  registerData?.phonenumber,
                                registrationsource: "web",
                                schoolname:
                                  registerData.customertype === "student"
                                    ? registerData.schoolname
                                    : "",
                                location: {
                                  area:
                                    registerData?.area?.length > 0
                                      ? registerData?.area
                                      : location?.area,
                                  pincode: registerData?.pincode,
                                },
                                grade:
                                  registerData.customertype === "student"
                                    ? registerData.classes
                                    : "",
                                stream:
                                  registerData.customertype === "student"
                                    ? registerData.stream
                                    : "",
                                usertype: 3,
                                customertype: registerData?.customertype,
                                referralCode: registerData?.referral,
                              };

                              await axios
                                .post(`${host}/users/register`, data, config)
                                .then(({ data }) => {
                                  setIsVerified(true);
                                  const { access_token, refresh_token } =
                                    data.message;
                                  dispatch(addAccessToken(access_token));
                                  dispatch(addRefreshToken(refresh_token));
                                  if (
                                    !registerData?.course &&
                                    !registerData?.institute
                                  ) {
                                    toast.success("Signed Up Successfully");
                                  }

                                  axios
                                    .get(
                                      `${host}/users?phonenumber=${
                                        mobilenumber ||
                                        registerData?.phonenumber
                                      }`,
                                      {
                                        headers: {
                                          "Access-Control-Allow-Origin": "*",
                                          Authorization: `Bearer ${access_token}`,
                                        },
                                      },
                                    )
                                    .then(async (res) => {
                                      dispatch(addUserData(res.data.message));
                                      localStorage.setItem(
                                        "OWNER_ID",
                                        res.data.message.id,
                                      );
                                      localStorage.setItem(
                                        "USER_TYPE",
                                        res.data.message.usertype,
                                      );

                                      //Enquiry Data submitted functions
                                      if (
                                        !registerData?.course &&
                                        !registerData?.institute
                                      ) {
                                        typeof window !== "undefined" &&
                                          window.location.reload();
                                        handleClose();
                                      } else {
                                        const d = {
                                          name: registerData?.name,
                                          email: registerData?.email,
                                          phonenumber:
                                            phoneNumberToNumber(mobilenumber) ||
                                            registerData?.phonenumber,
                                          address: `${registerData?.area} , ${registerData?.pincode}`,
                                          description: registerData.description,
                                          courseid: registerData?.course?.id,
                                          instituteid:
                                            registerData?.institute?.id,
                                          institutename:
                                            registerData?.institute?.name,
                                          coursename:
                                            registerData?.course?.name,
                                        };

                                        try {
                                          const data = await axios.post(
                                            `${host}/forms/`,
                                            d,
                                            {
                                              headers: {
                                                "Access-Control-Allow-Origin":
                                                  "*",
                                                Authorization: `Bearer ${window.localStorage.getItem(
                                                  "ACCESS_TOKEN",
                                                )}`,
                                              },
                                            },
                                          );

                                          // toast.success(data.data.message)
                                          toast.success(
                                            "Enquiry data submitted!",
                                          );
                                          handleClose();
                                        } catch (err) {
                                          if (err?.response?.status === 400) {
                                            toast.error(
                                              "Enquiry already Filled!",
                                            );
                                          } else {
                                            toast.error(err.message);
                                          }
                                        } finally {
                                          // window.location.reload();
                                        }
                                      }
                                    });
                                })
                                .catch((err) => {
                                  toast.error(err.message);
                                });

                              //After signup login functions
                            } catch (error) {}
                          })
                          .catch((err) => {
                            if (err.response.status === 417) {
                              toast.error("OTP is wrong, Check your OTP");
                              setOtpError(true);
                              return;
                            }

                            toast.error(err.message);
                          });
                      });
                  }}
                  className={`font-lg w-full ml-3 mr-3 px-2 py-2 mt-5 ${
                    OTP?.length
                      ? "text-white bg-primary border border-[#D0D5DD] cursor-pointer"
                      : "bg-gray/40 text-gray"
                  } rounded-[10px] active:opacity-75 `}
                >
                  Verify OTP
                </button>
              </div>
              {otpSec === 1 && (
                <button
                  className={`  w-full lg:py-2 m-auto py-1 pb-3 text-base flex justify-center items-center lg:space-x-2  `}
                >
                  <p>Didn’t receive the OTP?</p>
                  <p
                    onClick={(e) => handleOTPSend(e)}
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
              <ResendOTP
                className="mb-5 border-primary text-primary"
                renderTime={renderTime}
                renderButton={renderButton}
                onResendClick={() => {}}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
const renderButton = (buttonProps) => {
  return (
    <button {...buttonProps}>
      {buttonProps.remainingTime !== 0
        ? `Resend OTP in ${buttonProps.remainingTime}`
        : "Resend OTP"}
    </button>
  );
};

const renderTime = (remainingTime) => {
  return <span className="">{remainingTime} seconds remaining</span>;
};
