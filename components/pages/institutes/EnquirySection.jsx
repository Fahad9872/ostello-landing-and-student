import { Box, Modal } from "@mui/material";
import React, { useRef, useState } from "react";

import { TbChecks } from "react-icons/tb";
import toast from "react-hot-toast";
import axios from "axios";
import { host } from "../../../utils/constant";
import { useEffect } from "react";
import {
  authSelector,
  setAuthModalState,
} from "../../../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import AuthModal from "../HomeLanding/Header/Navbar/AuthModal";
import { addRegisterData } from "../../../redux/slices/signUpSlice";
import {
  Flex,
  Heading,
  Paragraph,
} from "../../auth/student/sub-components/layout";
import { phoneNumberToNumber } from "../../utils";
import { TiWarningOutline } from "react-icons/ti";
import dynamic from "next/dynamic";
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
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/system";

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
const EnquirySection = ({ currentInstitute, currentCourse }) => {
  const {
    isAuthenticated,
    percentage,
    userData,
    isUploading,
    activeReview,
    editReview,
  } = useSelector(authSelector);
  const [name, setName] = useState(userData.name || "New User");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [pincode, setPincode] = useState(
    userData?.location?.pincode || "110014"
  );

  console.log(userData);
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

  const [number, setNumber] = useState("");
  const [description, setDescription] = useState("");

  const dispatch = useDispatch();
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [addressError, setAddressError] = useState("");
  const [numberError, setNumberError] = useState("");

  const handleChange = (event, setFunction) => {
    setFunction(event.target.value);
  };
  const [submitted, setSubmitted] = useState(false);
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };

  const [modalOpen, setModalOpen] = useState(false);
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

  console.log("otpSec:", otpSec);

  const handleModalClose = () => {
    setModalOpen(false);
    setOTP("");
    setError(false);
  };
  const changeHandle = async () => {
    setSubmitted(false);

    // if (!isAuthenticated) {
    //   dispatch(setAuthModalState(2));
    //   setOpen(true);
    //   return;
    // }

    if (!name.length || !pincode.length || !number.length) {
      toast.error("Please fill the fields");
      return;
    }

    dispatch(addRegisterData({ name: name }));
    dispatch(
      addRegisterData({
        area: area,
      })
    );
    dispatch(
      addRegisterData({
        pincode: pincode,
      })
    );
    dispatch(addRegisterData({ phonenumber: number }));
    // dispatch(addRegisterData({ email: email }));
    dispatch(addRegisterData({ description: description }));
    dispatch(addRegisterData({ course: currentCourse }));
    dispatch(addRegisterData({ institute: currentInstitute }));
    dispatch(addRegisterData({ institute: currentInstitute }));

    if (!isAuthenticated) {
      axios
        .get(`${host}/users/exists?phonenumber=${number}&userType=3`)
        .then(async (res) => {
          setOpen(true);
          dispatch(setAuthModalState(3));
        })
        .catch((err) => {
          dispatch(setAuthModalState(7));
          setOpen(true);
        });
      return;
    } else {
      const d = {
        name,
        phonenumber: number,
        pincode,
        description,
        courseid: currentCourse?.id,
        instituteid: currentInstitute?.id,
        institutename: currentInstitute?.name,
        coursename: currentCourse?.name,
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

        // toast.success(data.data.message);
        setSubmitted(true);

        setName("");
        setDescription("");
        setArea("");
        setPincode("");
        setNumber("");
      } catch (err) {
        if (err?.response?.status === 400) {
          // toast.error("Enquiry already Filled!");
          toast.error(err?.message);
        } else {
          toast.error(err.message);
        }
      } finally {
        // window.location.reload();
      }
    }
  };

  return (
    <div id="enquireSection" className="md:px-8 px-4  md:py-10 py-5">
      <AuthModal handleClose={handleClose} open={open} />

      <div className=" md:mb-10 mb-5">
        <p className="text-2xl md:text-4xl font-bold mb-3">Enquire Form</p>
        <p className="text-[#333333] text-[17px]">
          If you have any queries kindly take a moment to fill up this form, Our
          representatives will contact you shortly.
        </p>
      </div>

      <div id="ostello-form">
        <div className="md:flex justify-between md:mb-3">
          <div className="shrink md:pr-3 md:w-3/4 w-full   text-base font-normal text-slate  first-letter:transition ease-in-out m-0 focus:outline-none mt-1 mr-2">
            <p className="text-base mb-1 text-[#333333] font-semibold">
              Your Name
            </p>
            <input
              type="text"
              className="text-base bg-[#F6F6F6] p-3 focus:outline-none border-2 border-solid border-light-gray  w-full"
              placeholder="Enter your name"
              onChange={(e) => handleChange(e, setName)}
              value={name}
            />
          </div>
          <div className="shrink   md:w-3/4 w-full   text-base font-normal text-slate  first-letter:transition ease-in-out m-0 focus:outline-none mt-1 mr-2">
            <p className="text-base mb-1 text-[#333333] font-semibold">
              Phone Number
            </p>
            <input
              type="text"
              className="text-base bg-[#F6F6F6] p-3 focus:outline-none border-2 border-solid border-light-gray  w-full"
              placeholder="Enter your phone number"
              onChange={(e) => handleChange(e, setNumber)}
              value={number}
            />
          </div>
        </div>
        <div className="md:flex justify-between md:mb-3">
          {/* <div className="shrink md:pr-3  md:w-3/4 w-full   text-base font-normal text-slate  first-letter:transition ease-in-out m-0 focus:outline-none mt-1 mr-2">
          <p className="text-base mb-1 text-[#333333] font-semibold">Email</p>
          <input
            type="text"
            className="text-base bg-[#F6F6F6] p-3 focus:outline-none border-2 border-solid border-light-gray  w-full"
            placeholder="Enter your email"
            onChange={(e) => handleChange(e, setEmail)}
            value={email}
          />
        </div> */}
          <div className="shrink  md:w-3/4 w-full   text-base font-normal text-slate  first-letter:transition ease-in-out m-0 focus:outline-none mt-1 mr-2">
            <p className="text-base mb-1 text-[#333333] font-semibold">
              Pincode
            </p>
            <input
              type="text"
              className="text-base bg-[#F6F6F6] p-3 focus:outline-none border-2 border-solid border-light-gray  w-full"
              placeholder="Enter your pincode"
              onChange={(e) => handleChange(e, setPincode)}
              value={pincode}
            />
          </div>
        </div>
        <div className="md:flex justify-between md:mb-3">
          {/* <div className="shrink md:pr-3  md:w-3/4 w-full   text-base font-normal text-slate  first-letter:transition ease-in-out m-0 focus:outline-none mt-1 mr-2">
          <p className="text-base mb-1 text-[#333333] font-semibold">Area</p>
          <input
            type="text"
            className="text-base bg-[#F6F6F6] p-3 focus:outline-none border-2 border-solid border-light-gray  w-full"
            placeholder="Enter your area"
            onChange={(e) => handleChange(e, setArea)}
            value={area}
          />
        </div> */}
        </div>
        {/* <div className="md:flex justify-between">
        <div className="shrink  w-full   text-base font-normal text-slate  first-letter:transition ease-in-out m-0 focus:outline-none mt-1 mr-2">
          <p className="text-base mb-1 text-[#333333] font-semibold">
            Description
          </p>
          <textarea
            rows={5}
            type="text"
            className="text-base bg-[#F6F6F6] p-3 focus:outline-none border-2 border-solid border-light-gray  w-full"
            placeholder="How can Ostello help you ?"
            onChange={(e) => handleChange(e, setDescription)}
            value={description}
          />
        </div>
      </div> */}
        <div className="md:flex md:float-right items-center">
          {submitted ? (
            <div className="text-[19px] mr-3 flex items-center">
              {" "}
              <TbChecks className="mr-2" />{" "}
              <p>
                <span className="font-bold">Thank you</span>, We have recieved
                your submission successfully.
              </p>
            </div>
          ) : (
            ""
          )}
          <button
            id="ostello-form-button"
            onClick={() => {
              changeHandle();
            }}
            className="  mr-2  px-5 py-2 bg-black rounded-md my-3 text-white active:opacity-80 text-[18px]"
          >
            Send Enquiry
          </button>
        </div>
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
                isInputNum={true}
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
    </div>
  );
};

export default EnquirySection;
