import React, { useEffect, useState } from "react";
import { MessageCircle, Rocket } from "lucide-react";
import axios from "axios";
import { host } from "utils/constant";
import { authSelector, getUser } from "redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import StudentLogin from "components/StudentLogin";
import { analytics, logEvent } from "lib/firebaseConfig";
import { cashfree } from "components/cashfree/utils";
import { FaWhatsapp } from "react-icons/fa";

const FinalCTA = () => {
  const checkItems = [
    "Science, Commerce & Humanities",
    "Live + Recorded classes",
    "₹99 trial first",
    "Hinglish medium",
    "Valid till May 31, 2026",
  ];

  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector(authSelector);
  const [loginPopUp, setLoginPopUp] = useState(false);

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
      if (typeof window !== "undefined" && window.fbq) {
        window.fbq("track", "Lead", {
          content_name: "Trial_99_Booking",
          value: 99,
          currency: "INR",
          event_name: "trial_cta_clicked", // Custom parameter for extra detail
        });
      }

      // 3. Firebase Analytics Event
      if (analytics) {
        logEvent(analytics, "trial_cta_clicked", {
          button_text: "Book ₹99 Trial Now",
          price: 99,
          currency: "INR",
          location: "sticky_bottom_bar",
        });
      }
      const { data } = await axios.post(
        `${host}/payments/order/student/purchaseCourseTrial/cashfree`,
        { online_course_id: courseId },
        config,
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
        getOrderID({ courseId: "00d1115f-be02-4274-b91c-6e687bcb9fee" });
      }
    }, 100);
  };

  return (
    <section className="bg-[#fff5f1] md:py-24 py-10 px-6 text-center font-sans">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Main Heading */}
        <h2
          // style={{ fontFamily: "Syne, sans-serif !important" }}
          className=" text-[clamp(38px,4vw,62px)] font-[1000] tracking-tighter md:leading-[0.9] leading-[1.1] mb-4"
        >
          14.9 lakh students. One shot. <br className="md:block hidden" />
          <span className="text-[#ff4d00]">Udaan Batch</span> gives you the
          edge.
        </h2>

        {/* Subtext */}
        <p className=" text-lg md:text-xl font-medium mb-12">
          Start with a ₹99 trial. Enroll in the full batch. Crack CUET 2026.
        </p>

        {/* Buttons Row */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <button
            onClick={() => {
              if (isAuthenticated) {
                // 1. Log Event: User is logged in and starting the trial payment
                getOrderID({
                  courseId: "00d1115f-be02-4274-b91c-6e687bcb9fee",
                });
              } else {
                // 2. Log Event: User is NOT logged in and gets the popup
                if (typeof window !== "undefined" && window.fbq) {
                  window.fbq("trackCustom", "login_form_opened", {
                    source: "trial_button_click",
                    course_id: "00d1115f-be02-4274-b91c-6e687bcb9fee",
                  });
                }
                if (analytics) {
                  logEvent(analytics, "login_form_opened", {
                    source: "trial_button_click",
                    item_id: "00d1115f-be02-4274-b91c-6e687bcb9fee",
                  });
                }

                setLoginPopUp(true);
              }
            }}
            className="bg-primary text-white px-5 py-3 rounded-[12px] font-black text-lg flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,90,0,0.3)] hover:scale-105 transition-transform duration-300"
          >
            <Rocket size={20} fill="white" /> Book ₹99 Trial Now →
          </button>

          <button
            onClick={() => {
              window.open(
                "https://wa.me/918595262946?text=Hi%20Ostello,%20I’m%20interested%20in%20your%20CUET%202026%20crash%20course.%20Please%20share%20details.",
                "_blank",
                "noopener,noreferrer",
              );
            }}
            className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3 rounded-[12px] font-medium text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
          >
            {/* Most Lucide versions now include 'MessageSquare' or 'Phone' but you can use your preferred icon here */}
            <FaWhatsapp />
            WhatsApp Us
          </button>
        </div>

        {/* Feature Checkmarks */}
        <div className="flex flex-wrap md:justify-center gap-x-8 gap-y-4">
          {checkItems.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-[#00C17C] font-bold">✓</span>
              <span className=" text-[13px] md:text-[14px] font-bold">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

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
    </section>
  );
};

export default FinalCTA;
