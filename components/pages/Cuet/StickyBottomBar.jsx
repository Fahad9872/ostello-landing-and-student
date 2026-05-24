import axios from "axios";
import StudentLogin from "components/StudentLogin";
import { analytics, logEvent } from "lib/firebaseConfig";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authSelector, getUser } from "redux/slices/authSlice";
import { host } from "utils/constant";

const StickyBottomBar = ({ onBookClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger bar after 500px scroll
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const router = useRouter();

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
    <div>
      <div
        className={`
        fixed bottom-0 left-0 w-full z-[100] 
        bg-[#12141B] border-t border-white/10 
        transition-all duration-500 ease-in-out shadow-[0_-10px_40px_rgba(0,0,0,0.4)]
        /* --- VISIBILITY LOGIC --- */
        block lg:hidden 
        /* ------------------------ */
        ${isVisible && !loginPopUp ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}
      `}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 md:px-8 md:py-5 flex items-center justify-between gap-4">
          {/* Left Side: Pricing & Info */}
          <div className="flex-1 min-w-0">
            {/* <h4 className="text-[#ff4d00] text-lg md:text-xl font-[1000] tracking-tighter leading-none mb-1 truncate">
              Udaan Batch — ₹99
            </h4> */}
            <p className="text-white/90 text-xs md:text-sm font-bold leading-tight">
              Start with ₹99 trial <span className="mx-1">•</span> All 3
              <span className="hidden sm:inline"> streams</span>
            </p>
          </div>

          {/* Right Side: Primary CTA */}
          <div className="flex-shrink-0">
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
              className="bg-[#ff4d00] text-white px-6 py-3 md:px-10 md:py-4 rounded-full font-[1000] text-sm md:text-base shadow-lg shadow-orange-600/20 active:scale-95 transition-all flex items-center gap-2 whitespace-nowrap"
            >
              Book Trial →
            </button>
          </div>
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
    </div>
  );
};

export default StickyBottomBar;
