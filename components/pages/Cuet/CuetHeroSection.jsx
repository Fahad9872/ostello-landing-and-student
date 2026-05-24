import React, { useCallback, useEffect, useState } from "react";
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
} from "lucide-react";
import StudentLogin from "components/StudentLogin";
import { useDispatch, useSelector } from "react-redux";
import { authSelector, getUser } from "redux/slices/authSlice";
import { useRouter } from "next/router";
import { host } from "utils/constant";
import axios from "axios";
import { analytics, logEvent } from "lib/firebaseConfig";
import { cashfree } from "components/cashfree/utils";

const CuetHeroSection = () => {
  const grossPrice = 14400;
  const discount = 58;
  //   const currentPrice = Math.floor(grossPrice - (grossPrice * discount) / 100);
  const currentPrice = 4999;

  const stats = [
    {
      icon: <Users className="text-blue-500" size={16} />,
      text: `${"14.92 lakh"} registered`,
    },
    {
      icon: <School className="text-emerald-500" size={16} />,
      text: `${"240+"} universities`,
    },
    {
      icon: <BookOpen className="text-orange-500" size={16} />,
      text: `${"English — 12.43L opted"}`,
    },
  ];
  const [timeLeft, setTimeLeft] = useState({
    days: "61",
    hrs: "10",
    min: "57",
    sec: "03",
  });

  useEffect(() => {
    const targetDate = new Date("2026-05-12T00:00:00");

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24))
          .toString()
          .padStart(2, "0"),
        hrs: Math.floor((difference / (1000 * 60 * 60)) % 24)
          .toString()
          .padStart(2, "0"),
        min: Math.floor((difference / 1000 / 60) % 60)
          .toString()
          .padStart(2, "0"),
        sec: Math.floor((difference / 1000) % 60)
          .toString()
          .padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector(authSelector);
  const [loginPopUp, setLoginPopUp] = useState(false);

  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  const router = useRouter();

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

  const scrollToCoursesSection = useCallback(() => {
    const element = document.getElementById("batches-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    // .hero { padding: 72px 5vw 0; }
    <section className="relative bg-[#fff7f3] md:pt-[72px] pt-10 px-[5vw] pb-0 overflow-hidden border-b border-light-gray">
      {/* Background Orbs (.hero::before & .hero::after) */}
      <div className="absolute -top-[150px] -right-[150px] w-[650px] h-[650px] bg-[radial-gradient(circle,rgba(108,43,217,0.07)_0%,transparent_65%)] pointer-events-none" />
      <div className="absolute bottom-[60px] -left-[80px] w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(255,77,0,0.07)_0%,transparent_65%)] pointer-events-none" />

      {/* .hero-inner { max-width: 1120px; grid-template-columns: 1fr 380px; gap: 48px; } */}
      <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_350px] md:gap-12 gap-0 items-start relative z-10">
        {/* Left Content */}
        <div className="flex flex-col">
          {/* .hero-eyebrow */}
          <div className="flex flex-wrap items-center gap-[10px] mb-[20px]">
            <span className="inline-flex items-center gap-[7px] bg-[rgba(108,43,217,0.1)] border border-[rgba(108,43,217,0.25)] text-[#6C2BD9] px-[14px] py-[6px] rounded-full text-[12px] font-bold tracking-[0.07em] uppercase">
              <span className="text-[7px] animate-pulse">●</span> CUET 2026
              CRASH COURSE
            </span>
            <span className="bg-[rgba(255,77,0,0.1)] border border-[rgba(255,77,0,0.25)] text-[#FF4D00] px-[12px] py-[5px] rounded-full text-[12px] font-bold">
              Live Batches Open
            </span>
          </div>

          {/* .hero h1 */}
          <section>
            {/* 1. The SEO H1: Clean, keyword-rich, and invisible to users */}
            <h1 className="sr-only">
              CUET 2026 Online Classes - Join Udaan Batch Live Crash Course
            </h1>

            {/* 2. The Visual Heading: Keeps your exact design but is now an <h2> or <div> */}
            <div
              // style={{ fontFamily: "Syne, sans-serif" }}
              className="text-[#1A1A1A] text-[clamp(42px,4.2vw,78px)] md:leading-[0.95] leading-[1.1] tracking-[-0.04em] mb-[8px] flex flex-col uppercase"
              aria-hidden="true"
            >
              {/* CUET 2026 */}
              <span className="font-[800]">CUET 2026</span>

              {/* UDAAN BATCH */}
              <span className="text-[#FF4D00] font-[800] -mt-2">
                UDAAN BATCH
              </span>

              {/* Crack it. Live. */}
              <span className="text-primary font-[800] -mt-2 normal-case">
                Crack it. Live.
              </span>
            </div>
          </section>

          {/* .hero-sub */}
          <p className="text-[15px] text-gray-500 leading-[1.6] mb-[28px] max-w-[500px]">
            <strong className="text-black font-bold underline decoration-[#FF4D00]/30 decoration-2 underline-offset-4">
              14,92,764 students
            </strong>{" "}
            registered for CUET 2026. The Udaan Batch is a complete, structured
            live course — built for the exact NTA exam pattern. Starting at just
            ₹99.
          </p>

          {/* .hero-pills (.hpill) */}
          <div className="flex flex-wrap gap-[9px] mb-[32px]">
            {[
              { icon: <Video size={14} />, text: "Live + Recorded Classes" },
              { icon: <Languages size={14} />, text: "Hinglish Medium" },
              { icon: <ClipboardCheck size={14} />, text: "Weekly Mock Tests" },
              { icon: <MessageCircle size={14} />, text: "Doubt Support" },
              {
                icon: <GraduationCap size={14} />,
                text: "DU • BHU • JNU Prep",
              },
              { icon: <Calendar size={14} />, text: "Till May 31, 2026" },
            ].map((item, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-[6px] bg-white border border-light-gray text-gray-700 px-[13px] py-[6px] rounded-full text-[12.5px] font-medium shadow-sm"
              >
                <span className="text-gray-400">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>

          {/* .hero-proof (.avatars) */}
          <div className="flex items-center gap-[12px] mb-[36px]">
            <div className="flex">
              {["P", "A", "S", "R", "K"].map((char, i) => (
                <div
                  key={i}
                  className={`w-[34px] h-[34px] rounded-full border-[2.5px] border-[#FDFBF7] flex items-center justify-center text-[11px] font-bold text-white -ml-[9px] first:ml-0 ${["bg-orange-500", "bg-blue-500", "bg-emerald-500", "bg-red-500", "bg-black"][i]}`}
                >
                  {char}
                </div>
              ))}
            </div>
            <div className="text-[13px] text-gray-500">
              <strong className="text-[#1A1A1A]">128+ students</strong> enrolled
              this week
              <div className="flex items-center gap-1.5 text-[#FFB800]">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[11px] font-black text-gray-400 underline underline-offset-2">
                  4.8/5 average rating
                </span>
              </div>
            </div>
          </div>

          {/* .hero-actions */}
          <div className="flex flex-wrap gap-[12px] mb-[14px]">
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
              className="bg-primary text-white px-10 py-2.5 rounded-[20px] font-[1000] text-[18px] shadow-xl shadow-orange-200/50 hover:scale-[1.02] transition-transform"
            >
              🚀 Book ₹99 Trial Class →
            </button>
            <button
              onClick={() => {
                scrollToCoursesSection();
              }}
              className="bg-[#F0F0F0] text-gray-900 px-10 py-2.5 rounded-[20px] font-[1000] text-[18px] hover:bg-gray-200 transition-colors"
            >
              See All Batches
            </button>
          </div>

          {/* .hero-fine */}
          <div className="text-[12px] text-gray-400 mb-[52px]">
            ✓ Instant booking • ✓ No commitment • ✓ All streams available
          </div>
        </div>

        {/* .hero-inner side card (380px) */}
        <div className="sticky ">
          <div className="w-full md:mb-0 mb-5 bg-white rounded-[20px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-light-gray p-5 space-y-6">
            {/* Dynamic Countdown */}
            <div className="">
              <h4 className="text-[#FF4D00] text-[10px] font-bold tracking-[0.25em] mb-4 uppercase">
                🚀 CUET 2026 COUNTDOWN
              </h4>
              <div className="flex justify-center gap-3">
                {[
                  { n: timeLeft.days, l: "Days" },
                  { n: timeLeft.hrs, l: "Hrs" },
                  { n: timeLeft.min, l: "Min" },
                  { n: timeLeft.sec, l: "Sec" },
                ].map((t, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 border border-light-gray w-[64px] h-[64px] rounded-[18px] flex flex-col items-center justify-center"
                  >
                    <span className="text-xl font-bold text-[#1A1A1A]">
                      {t.n}
                    </span>
                    <span className="text-[8px] font-bold text-gray-400 uppercase">
                      {t.l}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Stats */}
            <div className="space-y-4">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm text-gray-600 font-bold"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-light-gray">
                    {s.icon}
                  </div>
                  {s.text}
                </div>
              ))}
            </div>

            {/* Dynamic Pricing */}
            <div className="bg-[#fff4f0] border border-[#ffd6c5] rounded-[18px] py-6 px-4 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl font-bold text-[#1A1A1A]">
                  ₹{currentPrice.toLocaleString()}
                </span>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-gray-400 line-through font-bold text-xs">
                    ₹{grossPrice.toLocaleString()}
                  </span>
                  <span className="text-[#00C17C]  text-[10px] font-black bg-[#E6FFF5] px-1.5 py-0.5 rounded-full mt-1">
                    {discount}% OFF
                  </span>
                </div>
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
              className="w-full bg-primary text-white py-2 rounded-[20px] font-medium text-[18px] shadow-lg shadow-orange-100 hover:-translate-y-1 transition-all"
            >
              Book ₹99 Trial Now →
            </button>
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

      {/* Wave Footer Replacement */}
    </section>
  );
};

export default CuetHeroSection;
