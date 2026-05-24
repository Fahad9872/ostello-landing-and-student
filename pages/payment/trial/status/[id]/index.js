import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaCheckCircle, FaTimesCircle, FaSpinner } from "react-icons/fa";
import { host } from "utils/constant";
import playStoreImage from "../../../../../assets/Pages/Home/images/playstore.png";
import appStoreImage from "../../../../../assets/Pages/Home/images/appstore.png";
import Image from "next/image";

export default function PaymentStatus() {
  const router = useRouter();
  const { id } = router.query;
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (!router.isReady || !id) return; // ✅ Wait for router to be ready

    const verifyPayment = async () => {
      setLoading(true); // make sure loading shows correctly
      try {
        const res = await axios.get(
          `${host}/payments/order/student/bookTrialSession/cashfree/verify/${id}`,
        );

        console.log(res.data);

        if (res?.data?.status === 200) {
          setStatus("success");
          if (typeof window !== "undefined" && window.fbq) {
            window.fbq("track", "purchase", {
              value: res.data.amount || 0, // amount from API if available
              currency: "INR",
              contents: [
                {
                  id: res.data.courseId || "unknown",
                  quantity: 1,
                },
              ],
              content_type: "course",
            });
          }
          setTimeout(() => {
            router.push(`/booking-trial`);
          }, 10000);
        } else {
          setStatus("failed");
        }
      } catch (err) {
        console.error("Verification failed:", err);
        setStatus("error");
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [router.isReady, id]); // ✅ include router.isReady

  const renderContent = () => {
    if (loading)
      return (
        <>
          <FaSpinner className="animate-spin text-blue-600 w-14 h-14 mb-4 mx-auto" />
          <h2 className="text-xl font-semibold text-gray-800">
            Verifying your payment...
          </h2>
          <p className="text-gray-500 mt-2">
            Please wait a moment while we confirm your transaction.
          </p>
        </>
      );

    if (status === "success")
      return (
        <>
          <FaCheckCircle className="text-green-500 w-16 h-16 mb-4 animate-bounce mx-auto" />
          <h2 className="text-2xl font-bold text-green-700">
            🎉 Payment Successful!
          </h2>
          <p className="text-gray-600 mt-2 text-center max-w-md mx-auto">
            Your payment has been successfully received.
            <br />A counsellor will be assigned to you shortly.
          </p>

          {/* 🌟 App Download Section */}
          <div className="mt-6 bg-green-50 border border-green-100 rounded-2xl p-5">
            <h3 className="text-green-700 font-semibold mb-2">
              Start your learning journey — download the Ostello App now! 👇
            </h3>
            <div className="flex flex-col items-center justify-center gap-4 mt-3">
              {/* Play Store */}
              <Image
                width="0"
                height="0"
                sizes="100vw"
                className="w-[205px] h-[60px] cursor-pointer my-5"
                src={playStoreImage.src}
                onClick={() =>
                  router.push(
                    "https://play.google.com/store/apps/details?id=com.ostello.mentors.mentorify",
                  )
                }
                alt=""
              />
              <Image
                width="0"
                height="0"
                sizes="100vw"
                className="w-[205px] h-[60px] cursor-pointer"
                src={appStoreImage.src}
                onClick={() =>
                  router.push(
                    "https://apps.apple.com/in/app/ostello/id6451157739",
                  )
                }
                alt=""
              />
            </div>
          </div>

          <button
            onClick={() => router.push(`/booking-trial`)}
            className="mt-6 px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all"
          >
            Back
          </button>

          {/* Redirecting message */}
          <p className="text-sm text-gray-400 mt-6">
            Redirecting you to your dashboard...
          </p>
        </>
      );

    if (status === "failed" || status === "error")
      return (
        <>
          <FaTimesCircle className="text-red-500 w-16 h-16 mb-4 animate-shake mx-auto" />
          <h2 className="text-2xl font-bold text-red-600">Payment Failed</h2>
          <p className="text-gray-600 mt-2 text-center max-w-md mx-auto">
            We couldn’t verify your payment. Please contact support or try
            again.
          </p>
          <button
            onClick={() => router.push(`/booking-trial`)}
            className="mt-6 px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all"
          >
            Try Again
          </button>
        </>
      );

    return null;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-white p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-xl rounded-2xl p-8 text-center w-full max-w-md "
      >
        {renderContent()}

        {/* Order ID Footer */}
        <motion.div
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-8 text-xs text-gray-400"
        >
          Order ID: {id || "Loading..."}
        </motion.div>
      </motion.div>
    </div>
  );
}
