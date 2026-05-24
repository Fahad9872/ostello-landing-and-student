import React, { useEffect, useState } from "react";
import {
  Video,
  Languages,
  ClipboardCheck,
  MessageCircle,
  GraduationCap,
  Calendar,
  Users,
  School,
  BookOpen,
  MapPin,
  Star,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import { assets } from "../../../utils/assets";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { authSelector, getUser } from "redux/slices/authSlice";
import { host } from "utils/constant";
import axios from "axios";
import StudentLogin from "components/StudentLogin";
import { analytics, logEvent } from "lib/firebaseConfig";
import { cashfree } from "components/cashfree/utils";
const Logo = assets.images.ostello_titled_logo;

const Navbar = () => {
  const [daysLeft, setDaysLeft] = useState(61); // Default/Fallback

  useEffect(() => {
    const calculateDaysLeft = () => {
      const examDate = new Date("2026-05-12");
      const today = new Date();

      // Calculate difference in milliseconds
      const diffTime = examDate - today;

      // Convert to days and round up
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      // Ensure we don't show negative numbers if the date has passed
      setDaysLeft(diffDays > 0 ? diffDays : 0);
    };

    calculateDaysLeft();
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
        className={`bg-[#e63946] text-white py-2.5 text-center text-[10px] md:text-xs font-bold flex items-center justify-center gap-2 px-4 sticky top-0 z-[60] ${!loginPopUp ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"} transition-transform duration-300 ease-in-out`}
      >
        <div className="flex justify-center items-center w-full  text-sm md:text-base tracking-tight">
          <p className="text-center">
            ⚡ CUET 2026 Exam: May 11–31 — Only
            <span className="inline-block bg-white text-black px-1.5 py-0.5 rounded mx-1 min-w-[24px]">
              {daysLeft}
            </span>
            days left. 14.9 lakh students registered. Book your ₹99 trial before
            slots close.
          </p>
        </div>
      </div>

      {/* STICKY NAVBAR */}
      <nav className="sticky top-0 z-50 w-full bg-[#FDFBF7]/90 backdrop-blur-md border-b border-light-gray">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <Image
              onClick={() => {
                router.push("/");
              }}
              src={Logo}
              height={31}
              width={151}
              alt="ostello-logo"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3">
              <span className="text-[11px] font-black text-gray-400 uppercase tracking-wider">
                Udaan Batch:
              </span>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 line-through text-xs font-bold">
                  ₹14,400
                </span>
                <span className="text-xl font-black text-[#1A1A1A]">
                  ₹4,999
                </span>
              </div>
            </div>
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
              className="bg-primary transition-colors text-white px-7 py-2.5 rounded-full font-black text-sm shadow-lg shadow-orange-200 flex items-center gap-2"
            >
              Book ₹99 Trial <ChevronRight size={16} strokeWidth={3} />
            </button>
          </div>
        </div>
      </nav>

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

export default Navbar;
