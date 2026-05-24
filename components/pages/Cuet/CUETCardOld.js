import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import DiscountButton from "../../../assets/Pages/PurchaseCourse/DiscountButton.png";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { useRouter } from 'next/router';
import StudentLogin from '../../StudentLogin';
import { useDispatch, useSelector } from 'react-redux';
import { authSelector, getUser } from '../../../redux/slices/authSlice';
import { ACCESS_TOKEN, host } from '../../../utils/constant';
import axios from 'axios';
import { cashfree } from '../../cashfree/utils';

const CUETCard = ({ batch }) => {

      const { isAuthenticated, userData } = useSelector(authSelector);    
      const dispatch = useDispatch();
    
    
      useEffect(() => {
        dispatch(getUser());
        if (!isAuthenticated) {
          dispatch(getUser());
        }
      }, [isAuthenticated, dispatch]);
    
    

    const [loginPopUp, setLoginPopUp] = useState(false);


    const handlePayment = (id, orderId, courseId) => {
        console.log("handlePayment", id, orderId, courseId);
        let checkoutOptions = {
            paymentSessionId: id,
            returnUrl: `https://www.ostello.co.in/payment/status/${orderId}?courseId=${courseId}`,

        };
        cashfree.checkout(checkoutOptions).then(function (result) {

            if (result.error) {
                alert(result.error.message);
                router.push(`https://www.ostello.co.in/purchase-course/${courseId}`);
                return;
            }

            if (result.redirect) {
                console.log("Redirection");
            }


        })
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const getOrderID = async ({ courseId }) => {
        console.log("courseID",courseId);

        try {
            const config = {
                headers: {
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*",
                    "Authorization": `Bearer ${ACCESS_TOKEN}`,
                }
            };
            const { data } = await axios.post(
                `${host}/payments/order/student/purchaseCourseTrial/cashfree`,
                {
                    "online_course_id": courseId,
                },
                config
            );
            if (data) {
                handlePayment(data?.payment_session_id, data?.order_id, courseId);
            }
        } catch (error) {
            console.log(error);
        }
    }



    const router = useRouter();

    const discountedPrice = Math.floor(batch.one_time_pricing_details.gross_price -
        (batch.one_time_pricing_details.gross_price * (batch.one_time_pricing_details.discount_percentage / 2)) / 100) || "Loading...";

    const earlyBirdPrice = Math.floor(batch.one_time_pricing_details.gross_price -
        (batch.one_time_pricing_details.gross_price * batch.one_time_pricing_details.discount_percentage) / 100) || "Loading...";

    return (
        <div className="rounded-xl border border-[#EEEFF4] md:max-w-80 pt-4 flex flex-col justify-between bg-white shadow-xl">
            {/* Image and Title */}
            <div className='px-4 pb-0 mb-0'>
                <img src={batch?.image?.url} alt={batch.title} loading="lazy"
                    className="w-full h-36 object-cover mb-1 rounded-md" />

                <div className="p-1">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-md">
                            {batch.language?.length === 0 ? batch.language[0] : "Hinglish"}
                        </span>
                        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-md">
                            {batch.category?.replace(/_/g, '  ')}
                        </span>
                    </div>
                    <h2 className="text-[17px]/5 font-bold">{batch.name}</h2>
                </div>
            </div>

            {/* Features */}
            <div className="mb-2 px-4">
                <ul className="text-[11px] text-gray-600 space-y-1 grid md:grid-cols-1">
                    {batch.ordered_features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-1">
                            <span className="text-purple-500">&#x25CF;</span> {feature.feature_name}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Pricing Section */}
            <div className="flex items-center gap-1 mb-1 border-t-2 border-[#EBEBEB] pt-2 px-4">
                <span className={`text-sm font-semibold text-gray-500 line-through`}>{discountedPrice}</span>
                {batch.one_time_pricing_details?.gross_price && (
                    <span className="text-xs text-gray-500 line-through">
                        ₹{Math.floor(batch.one_time_pricing_details.gross_price)}
                    </span>
                )}
                {batch?.one_time_pricing_details?.discount_percentage > 0 && (
                    <span className="text-xs text-green-600">
                        {Math.floor(batch.one_time_pricing_details.discount_percentage)}% off
                    </span>
                )}
            </div>

            {/* Early Bird Price */}
            <div className="px-4">
                <p className="text-sm font-semibold text-black">
                    Early Bird Price: ₹{earlyBirdPrice}
                </p>
            </div>

            {/* Trial Pricing */}
            {batch?.pricing_type?.includes("trial") && (
                <div className='p-4 pb-1'>
                    <button className="w-full bg-[#EA3D05] text-white py-1 px-1 rounded-md text-sm font-medium hover:bg-[#EA3D05] transition"
                        onClick={() => { isAuthenticated ?  getOrderID({courseId: batch?.id})  : setLoginPopUp(true) }}>
                        <div className="flex items-center">
                            <Image src={DiscountButton} height={0} width={0} alt="DiscountButton" className="w-8 h-8" />
                            <div className="text-start p-1 py-2">
                                <p className="text-[12px] text-white">
                                    Get Full Access for <span className='font-bold'>{batch?.trial_pricing_details?.duration}</span> Days at ₹
                                    <span className='font-bold'>{Math.floor(batch?.trial_pricing_details?.gross_price)}</span>
                                </p>
                            </div>
                            <MdOutlineKeyboardArrowRight className='text-xl text-white' />
                        </div>
                    </button>
                </div>
            )}

            {/* Explore Button */}
            <div className='p-4 pt-1'>
                <button className="w-full text-white bg-purple-600 border-purple-600 border-2 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors duration-300"
                    onClick={() => router.push(`/purchase-course/${batch?.id}`)}>
                    Explore
                </button>
            </div>




            {
                loginPopUp && <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
                    onClick={() => setDisplayCostDistribution(false)}
                >
                    <div
                        className="p-6 rounded-lg shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <StudentLogin onClose={() => {
                            setLoginPopUp(false);
                        }
                        }

                        />
                    </div>
                </div>
            }

        </div>
    );
};

export default CUETCard;
