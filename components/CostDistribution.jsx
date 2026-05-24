import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { host } from "../utils/constant";
import availableOffer from "../assets/Pages/PurchaseCourse/availableOffer.png";
import Image from "next/image";
import { cashfree } from "./cashfree/utils";
import toast from "react-hot-toast";

// --- React Icons Imports ---
import { MdClose, MdRefresh, MdOutlineLocalOffer } from "react-icons/md";
import { FaTag } from "react-icons/fa";
import { analytics, logEvent } from "lib/firebaseConfig";
// ---------------------------

// Simple Shimmer Placeholder Component
const Shimmer = ({ width = "w-24", height = "h-6" }) => (
  <div className={`bg-gray-200 ${height} ${width} rounded animate-pulse`}></div>
);

const CostDistribution = ({ batchTitle, imageUrl, onClose, pricing_type }) => {
  const router = useRouter();
  const { courseId } = router.query;
  const [discountCoupon, setDiscountCoupon] = useState("");
  const [selectedCoupon, setSelectedCoupon] = useState(null); // Store the applied code
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [priceDistribution, setPriceDistribution] = useState(null);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [isLoading, setIsLoading] = useState(true); // Loading state for initial price fetch
  const [isPaymentLoading, setIsPaymentLoading] = useState(false); // Loading state for payment button

  // --- Payment Logic (Kept mostly original) ---
  const handlePayment = (id, orderId) => {
    let checkoutOptions = {
      paymentSessionId: id,
      returnUrl: `https://www.ostello.co.in/payment/status/${orderId}?courseId=${courseId}`,
    };

    cashfree.checkout(checkoutOptions).then(function (result) {
      console.log("Result:", result);

      if (result.error) {
        alert(result.error.message);
        router.push(`https://www.ostello.co.in/purchase-course/${courseId}`);
        return;
      }

      if (result.redirect) {
        console.log("Redirection");
      }
    });
  };
  // --- End Payment Logic ---

  const fetchPriceDistribution = async (couponCode = discountCoupon) => {
    setIsLoading(true);
    const token = window.localStorage.getItem("ACCESS_TOKEN");

    const config = {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      // 1. Fetch available coupons
      const { data: couponData } = await axios.get(
        `${host}/coupon/onlineCoursePurchaseCoupons`,
        config,
      );
      setAvailableCoupons(couponData?.data || []);

      // 2. Fetch price distribution with coupon if available
      if (courseId) {
        const postData = {
          online_course_id: courseId,
          fee_payment_type: "onetime",
          ...(couponCode && { coupon_code: couponCode }),
        };

        const response = await axios.post(
          `${host}/payments/order/student/oneTimeCoursePurchaseCostDistribution`,
          postData,
          config,
        );

        const { courseGrossPrice, courseDiscount } = response?.data;
        setPriceDistribution(response.data);
        setSelectedCoupon(couponCode); // Apply the coupon code to the display state

        if (courseGrossPrice && courseDiscount) {
          const discount =
            ((courseGrossPrice - (courseGrossPrice - courseDiscount)) /
              courseGrossPrice) *
            100;
          setDiscountPercentage(Math.floor(discount));
        } else {
          setDiscountPercentage(0);
        }
      }
    } catch (error) {
      // Only show toast error if an explicit coupon was applied
      if (couponCode) {
        toast.error(
          error?.response?.data?.message || "Invalid coupon or pricing error.",
        );
      }
      setSelectedCoupon(null); // Reset applied coupon on error
      setDiscountCoupon(""); // Clear input on error
      setPriceDistribution(null); // Clear distribution on error to show loading/empty state
      console.error("Error fetching price distribution:", error?.response);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (courseId) {
      fetchPriceDistribution();
    }
  }, [courseId]);

  const handleCouponApply = (coupon) => {
    setDiscountCoupon(coupon);
    fetchPriceDistribution(coupon);
  };

  const initiateFinalPayment = async () => {
    if (isPaymentLoading || !priceDistribution) return;

    setIsPaymentLoading(true);
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem("ACCESS_TOKEN")}`,
        },
      };

      const payload = {
        online_course_id: courseId,
        fee_payment_type: "onetime",
        ...(selectedCoupon && { coupon_code: selectedCoupon }),
      };

      const { data } = await axios.post(
        `${host}/payments/order/student/payOnlineCourseFee/cashfree`,
        payload,
        config,
      );

      if (data) {
        // --- 1. Meta Event ---
        if (typeof window !== "undefined" && window.fbq) {
          // Standard BeginCheckout for Pixel optimization
          window.fbq("track", "BeginCheckout", {
            content_ids: [courseId],
            content_type: "product",
            value: priceDistribution?.total_amount || 0,
            currency: "INR",
          });

          // Custom event for your specific reporting
          window.fbq("trackCustom", "batch_purchase_initiated", {
            course_id: courseId,
            order_id: data?.order_id,
            coupon: selectedCoupon || "none",
          });
        }

        // --- 2. Firebase Event ---
        if (analytics) {
          logEvent(analytics, "batch_purchase_initiated", {
            item_id: courseId,
            value: priceDistribution?.total_amount || 0,
            currency: "INR",
            coupon: selectedCoupon || "none",
            order_id: data?.order_id,
          });
        }

        handlePayment(data?.payment_session_id, data?.order_id);
      }
    } catch (error) {
      toast.error("Payment initiation failed. Please try again.");
      console.log(error);
    } finally {
      setIsPaymentLoading(false);
    }
  };
  return (
    <div className="h-[600px] md:min-h-0 overflow-y-auto w-full md:w-[70vw] lg:w-[60vw] max-w-4xl top-0 left-0 z-50 bg-gray-50 bg-white shadow-xl py-4 sm:py-8 px-4 sm:px-8 md:rounded-xl">
      {/* --- Header Section --- */}
      <div className="flex justify-between items-center border-b border-gray/30 pb-4 mb-4">
        <div className="flex items-center">
          <div className="p-3 mr-3 bg-purple-100 rounded-lg shadow-sm">
            <MdOutlineLocalOffer size={24} className="text-purple-600" />{" "}
            {/* Replaced Tag with MdOutlineLocalOffer */}
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Available Offers
          </h2>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-gray-500 rounded-full hover:bg-gray-100 transition"
        >
          <MdClose size={24} /> {/* Replaced X with MdClose */}
        </button>
      </div>

      {/* --- Main Content Layout (Split View) --- */}
      <div className="flex flex-col md:flex-row mt-4 md:space-x-8">
        {/* --- Left Column: Coupon Application --- */}
        <div className="md:w-1/2 w-full p-6 bg-white rounded-xl shadow-lg mb-6 md:mb-0">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Apply Coupon</h3>

          {/* Applied Coupon Display */}
          {selectedCoupon && !isLoading && (
            <div className="flex items-center justify-between p-3 mb-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
              <span>Coupon **{selectedCoupon}** applied successfully!</span>
              <button
                onClick={() => handleCouponApply("")} // Function to remove coupon
                className="text-sm font-semibold text-green-700 hover:text-red-600 transition"
              >
                <MdClose size={16} /> {/* Replaced X with MdClose */}
              </button>
            </div>
          )}

          {/* Available Coupons */}
          <div className="mt-4 space-y-2 max-h-60 overflow-y-auto pr-2">
            <h4 className="text-sm font-semibold text-gray-600">
              Available Discount Codes
            </h4>
            {availableCoupons.length > 0 ? (
              availableCoupons.map((coupon) => (
                <button
                  key={coupon?.couponCode}
                  onClick={() => handleCouponApply(coupon?.couponCode)}
                  disabled={coupon?.couponCode === selectedCoupon}
                  className={`w-full flex items-center justify-between p-3 border rounded-xl transition ${
                    coupon?.couponCode === selectedCoupon
                      ? "bg-purple-50 border-purple-400 text-purple-600 cursor-default"
                      : "hover:bg-gray-50 border-gray/20"
                  }`}
                >
                  <span className="font-semibold">{coupon?.couponCode}</span>
                  <span
                    className={`text-sm font-bold flex items-center ${
                      coupon?.couponCode === selectedCoupon
                        ? "text-purple-600"
                        : "text-purple-500 hover:underline"
                    }`}
                  >
                    <FaTag className="mr-1" size={12} />{" "}
                    {/* Using FaTag for coupon indicator */}
                    {coupon?.couponCode === selectedCoupon
                      ? "APPLIED"
                      : "APPLY"}
                  </span>
                </button>
              ))
            ) : (
              <p className="text-sm text-gray-500 py-4">
                No exclusive coupons available right now.
              </p>
            )}
          </div>

          {/* Manual Coupon Entry */}
          <div className="mt-6 border-t border-gray/40 pt-4">
            <h4 className="text-sm font-semibold text-gray-600 mb-2">
              Got a private code?
            </h4>
            <div className="flex items-center border border-gray/30 rounded-xl overflow-hidden shadow-sm focus-within:border-purple-500">
              <input
                type="text"
                placeholder="Enter Coupon Code"
                value={discountCoupon}
                onChange={(e) =>
                  setDiscountCoupon(e.target.value.toUpperCase())
                }
                className="w-full p-3 text-gray-700 focus:outline-none"
              />
              <button
                onClick={() => handleCouponApply(discountCoupon)}
                className="px-6 py-3 bg-purple-500 text-white font-bold hover:bg-purple-600 transition disabled:opacity-50"
                disabled={!discountCoupon || isLoading}
              >
                Apply
              </button>
            </div>
          </div>
        </div>

        {/* --- Right Column: Order and Pricing Details --- */}
        <div className="md:w-1/2 w-full space-y-6">
          {/* Course Summary */}
          <div className="bg-white p-4 rounded-xl shadow-lg border border-gray/10">
            <h3 className="text-lg font-bold mb-4 text-gray-800">
              Your Course Order
            </h3>
            <div className="flex items-center p-3 rounded-lg border border-gray/10">
              <img
                src={imageUrl}
                alt="Course"
                className="w-20 h-20 object-cover rounded-lg mr-4 flex-shrink-0"
              />
              <div className="flex flex-col justify-center">
                <p className="font-semibold text-base mb-1 text-gray-900 line-clamp-2">
                  {batchTitle}
                </p>
                <div className="text-sm">
                  {isLoading ? (
                    <Shimmer width="w-32" height="h-5" />
                  ) : (
                    <>
                      <p className="font-extrabold text-lg text-purple-600">
                        ₹{Math.floor(priceDistribution?.totalAmount || 0)}
                        <span className="line-through text-gray-400 text-sm ml-2 font-normal">
                          ₹
                          {Math.floor(priceDistribution?.courseGrossPrice || 0)}
                        </span>
                      </p>
                      <p className="text-green-600 font-bold text-xs">
                        ({Math.floor(discountPercentage)}% Discount)
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Breakdown */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray/10">
            <h3 className="text-lg font-bold mb-4 text-gray-800">
              Pricing Summary
            </h3>
            <div className="space-y-3 text-gray-600">
              {[
                {
                  label: "Course Price",
                  value: priceDistribution?.courseGrossPrice,
                  isDiscount: false,
                },
                {
                  label: "Discount",
                  value: priceDistribution?.courseDiscount,
                  isDiscount: true,
                },
                {
                  label: "Platform Fees",
                  value: priceDistribution?.platformFees,
                  isDiscount: false,
                },
                {
                  label: "GST Amount",
                  value: priceDistribution?.gstAmount,
                  isDiscount: false,
                },
              ].map(({ label, value, isDiscount }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span>
                    {label}{" "}
                    {isDiscount &&
                      selectedCoupon &&
                      `(Coupon: ${selectedCoupon})`}
                  </span>
                  {isLoading ? (
                    <Shimmer width="w-16" height="h-5" />
                  ) : (
                    <span
                      className={`font-semibold ${
                        isDiscount ? "text-red-500" : "text-gray-900"
                      }`}
                    >
                      {isDiscount && "-"}
                      {value ? `₹${Math.floor(value)}` : "₹0"}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-between font-bold text-xl mt-4 pt-4 border-t border-dashed border-gray/30">
              <span className="text-gray-900">Total Amount</span>
              {isLoading ? (
                <Shimmer width="w-24" height="h-6" />
              ) : (
                <span className="text-purple-600">
                  ₹{Math.floor(priceDistribution?.totalAmount || 0)}
                </span>
              )}
            </div>
          </div>

          {/* Desktop/Tablet Payment Button */}
          <button
            className="hidden md:flex w-full p-4 bg-purple-600 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-purple-700 transition disabled:bg-gray-400 items-center justify-center"
            onClick={initiateFinalPayment}
            disabled={
              isLoading || isPaymentLoading || !priceDistribution?.totalAmount
            }
          >
            {isPaymentLoading ? (
              <>
                <MdRefresh className="mr-2 h-5 w-5 animate-spin" />{" "}
                {/* Replaced RefreshCw with MdRefresh */}
                Processing Payment...
              </>
            ) : (
              `Continue to Pay ₹${Math.floor(
                priceDistribution?.totalAmount || 0,
              )}`
            )}
          </button>
        </div>
      </div>

      {/* --- Mobile Fixed Bottom Bar --- */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-2xl p-4 z-50 border-t border-gray/20">
        <div className="flex justify-between items-center w-full">
          <div>
            <p className="text-sm text-gray-500 font-medium">You Pay</p>
            {isLoading ? (
              <Shimmer width="w-20" height="h-6" />
            ) : (
              <p className="font-extrabold text-2xl text-purple-600">
                ₹{Math.floor(priceDistribution?.totalAmount || 0)}
              </p>
            )}
            <p className="text-xs text-green-600 font-semibold mt-1">
              Saving {Math.floor(discountPercentage)}%
            </p>
          </div>
          <button
            className="w-1/2 p-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition disabled:bg-gray-400 flex items-center justify-center"
            onClick={initiateFinalPayment}
            disabled={
              isLoading || isPaymentLoading || !priceDistribution?.totalAmount
            }
          >
            {isPaymentLoading ? (
              <MdRefresh className="h-5 w-5 animate-spin" />
            ) : (
              "Continue"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CostDistribution;
