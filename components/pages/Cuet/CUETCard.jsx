import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { authSelector, getUser } from "../../../redux/slices/authSlice";
import { IoLanguageOutline } from "react-icons/io5";
import { LuCalendarDays } from "react-icons/lu";
import { BiTargetLock } from "react-icons/bi";
import { Star } from "lucide-react";
import StudentLogin from "components/StudentLogin";
import { analytics, logEvent } from "lib/firebaseConfig";

const CUETCard = ({ batch }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector(authSelector);
  const [loginPopUp, setLoginPopUp] = useState(false);

  // Logic to determine stream theme colors exactly as per image
  const getTheme = () => {
    const stream = (batch?.competitive_stream || "").toLowerCase();
    if (stream.includes("science")) {
      return {
        headerBg: "bg-[#0D3129]",
        pill: "bg-[#6366F1]",
        pillBorder: "border-[#818CF8]",
        glow: "hover:shadow-emerald-100",
      };
    }
    if (stream.includes("commerce")) {
      return {
        headerBg: "bg-[#0B1E3F]",
        pill: "bg-[#FF8A00]",
        pillBorder: "border-[#FFA726]",
        glow: "hover:shadow-orange-100",
        mostPopular: true,
      };
    }
    return {
      headerBg: "bg-[#1C1243]",
      pill: "bg-[#000000]",
      pillBorder: "border-gray-600",
      glow: "hover:shadow-purple-100",
    };
  };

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
        getOrderID({ courseId: batch?.id });
      }
    }, 100);
  };

  const grossPrice = batch?.one_time_pricing_details?.gross_price || 0;
  const discount = batch?.one_time_pricing_details?.discount_percentage || 0;
  const discountedPrice = Math.floor(
    grossPrice - (grossPrice * discount) / 100,
  );

  const theme = getTheme();

  return (
    <div
      className={`relative bg-white rounded-[10px] border border-light-gray shadow-xl overflow-hidden transition-all duration-300 ${theme.glow} flex flex-col h-full`}
    >
      {/* Header Section */}

      <div
        className={`${theme.headerBg}  text-center relative h-[250px] flex flex-col justify-center items-center`}
      >
        <img
          src={batch?.image?.url}
          alt={batch?.name}
          className="w-full mi-h-full h-[250px]  object-cover"
        />
        {/* Most Popular Badge */}
        {theme.mostPopular && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#ff4d00] text-white text-[10px] font-black px-4 py-1 rounded-b-xl flex items-center gap-1 shadow-lg">
            <Star size={10} fill="white" /> Most Popular
          </div>
        )}

        <div className="absolute top-4 left-4 bg-[#3B4EFF] text-white text-[9px] font-black px-2 py-0.5 rounded uppercase">
          Online
        </div>

        {/* <div className="bg-[#ff4d00] text-white text-[9px] font-black px-3 py-0.5 rounded-md mb-2">
          FOR CUET 2026 ASPIRANTS
        </div>

        <h3 className="text-white text-3xl font-[1000] italic tracking-tighter leading-none">
          CUET 2026
        </h3>
        <h4 className="text-white text-2xl font-[1000] italic tracking-tighter mb-4">
          UDAAN BATCH
        </h4>

        
        <div
          className={`${theme.pill} ${theme.pillBorder} border-2 rounded-lg px-8 py-1 shadow-inner`}
        >
          <span className="text-white text-sm font-black italic tracking-widest uppercase">
            {batch?.competitive_stream || "GENERAL"}
          </span>
        </div> */}

        <span className="absolute bottom-2 left-6 text-white/20 text-[10px] font-bold italic tracking-wider">
          ₹{grossPrice.toLocaleString()}
        </span>
      </div>

      {/* Body Section */}
      <div className="p-6 pt-5 flex-grow flex flex-col">
        <h2 className="text-[17px] font-[1000] text-[#1A1A1A] mb-2 leading-tight">
          {batch?.name || "Udaan Batch - CUET 2026"}
        </h2>

        <div className="flex gap-2 mb-4">
          <span className="bg-[#E9E1FF] text-[#7B42F6] text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider">
            New
          </span>
          <span className="bg-[#E6FFF5] text-[#00C17C] text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1">
            % Hinglish
          </span>
        </div>

        <div className="space-y-1.5 mb-5 text-[11px] font-bold text-gray-500">
          <p className="flex items-center gap-2">
            <BiTargetLock size={14} /> For CUET Aspirants
          </p>
          <p className="flex items-center gap-2">
            <LuCalendarDays size={14} />
            Starts{" "}
            {new Date(batch.start_date).toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
            • Ends May 31, 2026
          </p>
        </div>

        <div className="flex gap-2 mb-6">
          <button className="bg-[#FFF8E1] border border-[#FFD54F] text-[#785C00] text-[11px] font-black px-3 py-2 rounded-xl flex items-center gap-1">
            <Star size={10} fill="#785C00" /> Udaan Pro
          </button>
          <button className="bg-[#FFF8E1] border border-[#FFD54F] text-[#785C00] text-[11px] font-black px-3 py-2 rounded-xl flex items-center gap-1">
            <Star size={10} fill="#785C00" /> Small Batches
          </button>
          <button className="bg-[#FFF8E1] border border-[#FFD54F] text-[#785C00] text-[11px] font-black px-3 py-2 rounded-xl flex items-center gap-1">
            <Star size={10} fill="#785C00" /> Live Classes
          </button>
        </div>

        {/* Pricing Area */}
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-[1000] text-[#ff4d00] tracking-tighter italic">
              ₹{discountedPrice.toLocaleString()}
            </span>
            <span className="text-gray-300 line-through text-sm font-bold italic">
              ₹{grossPrice.toLocaleString()}
            </span>
          </div>
          <div className="inline-flex items-center gap-1 text-[11px] text-[#00C17C] font-black bg-[#E6FFF5] px-3 py-1 rounded-full mt-2">
            ✓ Discount of {discount}% applied
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-auto space-y-3">
          <button
            onClick={() => router.push(`/purchase-course/${batch?.id}`)}
            className="w-full border-2 border-primary text-primary py-3.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-colors"
          >
            Explore Batch
          </button>

          <button
            onClick={() => {
              if (isAuthenticated) {
                // 1. Log Event: User is logged in and starting the trial payment

                getOrderID({ courseId: batch?.id });
              } else {
                // 2. Log Event: User is NOT logged in and gets the popup
                if (typeof window !== "undefined" && window.fbq) {
                  window.fbq("trackCustom", "login_form_opened", {
                    source: "trial_button_click",
                    course_id: batch?.id,
                  });
                }
                if (analytics) {
                  logEvent(analytics, "login_form_opened", {
                    source: "trial_button_click",
                    item_id: batch?.id,
                  });
                }

                setLoginPopUp(true);
              }
            }}
            className="w-full bg-primary text-white py-4 rounded-xl font-black text-[13px] flex items-center justify-center gap-2 group hover:bg-black transition-all"
          >
            Book trial class for just ₹99{" "}
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>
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
    </div>
  );
};

export default CUETCard;
