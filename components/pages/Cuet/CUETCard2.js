import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { authSelector, getUser } from "../../../redux/slices/authSlice";
import { ACCESS_TOKEN, host } from "../../../utils/constant";
import { cashfree } from "../../cashfree/utils";
import StudentLogin from "../../StudentLogin";
import { IoLanguageOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import image1 from "../../../assets/Pages/Cuet/online.webp";
import image2 from "../../../assets/Pages/Cuet/offline.png";
import image3 from "../../../assets/Pages/Cuet/hybrid.png";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import DiscountButton from "../../../assets/Pages/PurchaseCourse/DiscountButton.png";
import Image from "next/image";

const CUETCard = ({ batch, type = "online" }) => {
  const { isAuthenticated } = useSelector(authSelector);
  const dispatch = useDispatch();
  const router = useRouter();
  const [loginPopUp, setLoginPopUp] = useState(false);
  const [userDetails, setUserDetails] = useState({
    login: isAuthenticated,
  });

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  const handlePayment = (id, orderId, courseId) => {
    const checkoutOptions = {
      paymentSessionId: id,
      returnUrl: `https://www.ostello.co.in/payment/status/${orderId}?courseId=${courseId}`,
    };
    cashfree.checkout(checkoutOptions).then((result) => {
      if (result.error) {
        alert(result.error.message);
        router.push(`https://www.ostello.co.in/purchase-course/${courseId}`);
      }
    });
  };

  const getOrderID = async ({ courseId }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${
            typeof window !== "undefined" &&
            window.localStorage.getItem("ACCESS_TOKEN")
          }`,
        },
      };
      const { data } = await axios.post(
        `${host}/payments/order/student/purchaseCourseTrial/cashfree`,
        { online_course_id: courseId },
        config
      );
      if (data) {
        handlePayment(data?.payment_session_id, data?.order_id, courseId);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLoginSuccess = () => {
    setLoginPopUp(false); // Close the login modal
    // Check if the user is now authenticated and re-run the payment logic
    // We use setTimeout to ensure the Redux state update for 'isAuthenticated'
    // has propagated fully before checking it again.
    setTimeout(() => {
      if (window.localStorage.getItem("ACCESS_TOKEN")) {
        // Assuming ACCESS_TOKEN is set on successful login
        getOrderID({ courseId: batch?.id });
      }
    }, 100);
  };

  const grossPrice = batch?.one_time_pricing_details?.gross_price || 0;
  const discount = batch?.one_time_pricing_details?.discount_percentage || 0;
  const discountedPrice = Math.floor(
    grossPrice - (grossPrice * discount) / 100
  );

  console.log(batch);

  return (
    <div className="relative bg-white rounded-2xl border border-gray/20 shadow-md hover:shadow-lg transition-all  h-fit">
      {/* Image Section */}
      <div className="relative">
        <img
          src={batch?.image?.url}
          alt={batch?.name}
          className="w-full mi-h-full max-h-[300px] object-cover"
        />

        {/* --- Diagonal Blue ONLINE Ribbon --- */}

        <div className="absolute top-[-10px] left-[-10px] ">
          <img
            src={
              batch?.course_type === "online"
                ? image1.src
                : batch?.course_type === "offline"
                ? image2.src
                : image3.src
            }
            alt=""
            className="h-[50px]"
          />
        </div>

        {/* --- Orange Hinglish Tag (Top-Right) --- */}
        {batch?.language?.[0] === "Hinglish" && (
          <div className="absolute top-4 right-4 bg-[#F97316] text-white text-[11px] font-semibold px-3 py-[3px] rounded-md shadow-md">
            Hinglish
          </div>
        )}

        {/* Discount Label */}
        <div className="absolute bottom-3 left-3 bg-[#EA3D05] text-white text-sm font-bold px-3 py-1 rounded-md shadow">
          <span className="line-through opacity-80 text-[13px] mr-1">
            ₹{grossPrice.toLocaleString()}
          </span>
          ₹{discountedPrice.toLocaleString()}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h2 className="text-[17px] font-bold text-gray-900 mb-1 leading-tight">
          {batch?.name || "Arjuna NEET 4.0 2026"}
        </h2>

        {/* Tags Row */}
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-[#FFD967] text-[#5A4500] text-[10px] font-semibold px-2 py-[2px] rounded-md">
            NEW
          </span>

          <IoLanguageOutline className="text-xs" />
          {batch?.language?.map((l) => {
            return (
              <span
                key={l}
                className="bg-[#F3F4F6] text-[#111827] text-[10px] font-medium px-2 py-[2px] rounded-md flex items-center gap-1 capitalize"
              >
                {l || "Hinglish"}
              </span>
            );
          })}

          {/* <FaWhatsapp className="text-[#25D366] text-[15px]" /> */}
        </div>

        <p className="text-[12px] text-gray-600 mb-[2px]">
          🎯 For CUET Aspirants
        </p>
        <p className="text-[12px] text-gray-600 mb-3">
          Starts on{" "}
          <span className="font-semibold">
            {new Date(batch.start_date).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>{" "}
          • Ends on{" "}
          <span className="font-semibold">
            {new Date(batch.end_date).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </p>

        {/* Plans */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="bg-[#FFF6E5] text-[#6B4E00] border border-[#F5D59C] text-[12px] font-medium px-2.5 py-1 rounded-md">
            More plans inside
          </span>
          <span className="bg-[#FFE89A] text-[#503D00] text-[12px] font-semibold px-2.5 py-1 rounded-md">
            Udaan Pro
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-1">
          <p className="text-[#EA3D05] text-xl font-bold">
            ₹{discountedPrice.toLocaleString()}
          </p>
          <p className="text-gray-400 text-sm line-through">
            ₹{grossPrice.toLocaleString()}
          </p>
        </div>

        {/* Discount */}
        <div className="text-[12px] text-green-700 bg-green-50 border border-green-200 px-3 py-[4px] rounded-md w-fit mb-3">
          Discount of {discount}% applied
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-2">
          <button
            className="w-full border border-[#3B4EFF] text-[#3B4EFF] font-semibold text-[14px] py-2 rounded-lg hover:bg-indigo-50 transition"
            onClick={() => router.push(`/purchase-course/${batch?.id}`)}
          >
            EXPLORE
          </button>

          {batch?.pricing_type?.includes("trial") && (
            <button
              className="w-full bg-[#3B4EFF] text-white font-semibold text-[14px] py-2 rounded-lg hover:bg-[#2F3BD7] transition px-2"
              onClick={() => {
                isAuthenticated
                  ? getOrderID({ courseId: batch?.id })
                  : setLoginPopUp(true);
              }}
            >
              <div className="flex items-center justify-center">
                {/* <Image
                  src={DiscountButton}
                  height={0}
                  width={0}
                  alt="DiscountButton"
                  className="w-8 h-8"
                /> */}
                <div className="text-start p-1 py-2">
                  <p className="text-[14px] text-white">
                    Book your live trial class for just{" "}
                    {/* <span className="font-bold">
                      {batch?.trial_pricing_details?.duration}
                    </span>{" "}
                    Days at  */}
                    <span className="font-bold">
                      ₹ {Math.floor(batch?.trial_pricing_details?.gross_price)}
                    </span>
                  </p>
                </div>
                {/* <MdOutlineKeyboardArrowRight className="text-xl text-white" /> */}
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Login Popup */}
      {loginPopUp && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
          onClick={() => setLoginPopUp(false)}
        >
          <div
            className="p-6 rounded-lg shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <StudentLogin
              onClose={() => {
                setLoginPopUp(false);
              }}
              // --- 5. Pass the new callback to StudentLogin ---
              onLoginSuccess={handleLoginSuccess}
              // ------------------------------------------------
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CUETCard;
