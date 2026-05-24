import React, { useEffect, useState } from "react";
import Image from "next/image";

import createdByImg from "../../assets/Pages/PurchaseCourse/CreatedBy.png";
// import batchDurationImg from "../../assets/Pages/PurchaseCourse/BatchDuration.png";
import DiscountButton from "../../assets/Pages/PurchaseCourse/DiscountButton.png";
import dateImg from "../../assets/Pages/PurchaseCourse/Date.png";
import dynamic from "next/dynamic";
import { isEmpty } from "lodash";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

const BatchDetail = ({
  singleOnlineCourse,
  category,
  subCategory,
  description,
  batchTitle,
  createdBy,
  duration,
  startDate,
  endDate,
  course,
  price,
  originalPrice,
  discountPercentage,
  imageUrl,
  display_videos,
  trial,
  isEnrolled,
  onContinue,
  onTrialPurchase,
}) => {
  const [isVideoPresent, setIsVideoPresent] = useState(false);

  useEffect(() => {
    if (!isEmpty(display_videos)) {
      setIsVideoPresent(true);
    }
  }, [display_videos]);

  console.log(singleOnlineCourse?.language);

  return (
    <div className="bg-[#F1E7FB]">
      <div className="md:max-w-[1350px] mx-auto relative md:px-10 px-5 pt-16 md:py-10 ">
        <div className=" block md:hidden">
          {isVideoPresent ? (
            <video
              className="w-full h-56 object-cover rounded-lg"
              src={display_videos[0]?.url}
              poster={imageUrl}
              controls
              playsInline
              muted
              loop
            >
              <source src={display_videos[0]?.url} type="video/mp4" />
            </video>
          ) : (
            <img
              src={imageUrl}
              alt={`${batchTitle} online course on Ostello`}
              className="w-full h-56 object-cover rounded-lg"
            />
          )}
        </div>
        <div className="py-6 md:px-4 text-gray-800 md:w-7/12 space-y-4">
          {/* <p className="text-gray-500">
                        <span className="text-gray-500 font-semibold">{category == 'cuet_ug' ? "CUET UG" : category}</span> › {subCategory}
                    </p> */}

          <h1 className="text-2xl  md:text-4xl font-bold text-black mt-2 leading-tight">
            {batchTitle}
          </h1>

          <p className=" text-base md:text-xl text-gray-600 mt-3">
            {description || ""}
          </p>

          <div className="mt-6 space-y-3  md:text-xl text-gray-600">
            {/* <p className="flex items-center gap-1 md:gap-3">
                            <Image src={batchDurationImg} width={28} height={28} alt="Batch Duration" />
                            <span className="font-medium">Course Validity:</span>
                            <span>5 months</span>
                        </p> */}
            {/* <p className="flex items-center gap-1 md:gap-3">
                            <Image src={dateImg} width={28} height={28} alt="Batch Dates" />
                            <span>Starts on:</span>
                            <span>{startDate}</span>
                            <span>|</span>
                            <span>{endDate}</span>
                        </p>
                        <p className="flex items-center gap-1 md:gap-3">
                            <Image src={createdByImg} width={28} height={28} alt="Created By" />
                            <span className="font-medium">Created By:</span>
                            <span>{createdBy}</span>
                        </p> */}

            <p className="flex items-center gap-1 md:gap-3">
              <Image src={dateImg} width={28} height={28} alt="Batch Dates" />
              <span>Duration:</span>
              <span>Ends on 31 May 2026</span>
            </p>
          </div>
        </div>

        <div className="w-[420px] md:block mt-20 hidden absolute top-0 right-0 shadow-md bg-white rounded-lg">
          <div className="md:sticky md:top-16 z-20 m-4">
            <div className="overflow-hidden rounded-lg">
              {isVideoPresent ? (
                <video
                  className="w-full h-[250px] object-cover rounded-lg"
                  src={display_videos[0]?.url}
                  poster={imageUrl}
                  controls
                  playsInline
                  muted
                  loop
                >
                  <source src={display_videos[0]?.url} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={imageUrl}
                  alt={`${batchTitle} online course on Ostello`}
                  className="w-full h-[250px] object-cover rounded-lg"
                />
              )}
              <div className="flex flex-wrap gap-2 mt-3">
                {singleOnlineCourse?.language?.map((e) => {
                  return (
                    <div
                      key={e}
                      className="bg-gray/20 text-[12px] rounded py-1 px-2 font-bold"
                    >
                      {e}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 pt-3">
                <div>
                  <h1 className=" font-medium text-xl">{course}</h1>
                </div>

                <div className="flex items-center justify-between border-t-2 border-[#E5E7EB] pt-4">
                  <div className="text-lg font-medium text-[#71717A]  flex items-center ">
                    {/* {originalPrice ? (
                     {originalPrice ? (
                        `₹${Math.floor(originalPrice)}`
                      ) : (
                        <div className="bg-shimmer h-6 w-20 rounded animate-pulse"></div>
                      )}
                    ) : (
                      <span className="bg-shimmer h-6 w-20 rounded animate-pulse"></span>
                    )} */}
                    <span className="text-[#71717A] text-xl font-semibold ml-2">
                      ₹
                      {Math.floor(
                        originalPrice -
                          (originalPrice * discountPercentage) / 100,
                      )}
                    </span>

                    <span className="line-through ml-2 text-[13px] text-gray-500">
                      ₹{Math.floor(originalPrice)}
                    </span>
                  </div>

                  <div className="bg-[#DFF1E4] text-[#1B7938] text-xs font-semibold px-3 py-1 rounded-md">
                    {discountPercentage ? (
                      `Discount of ${Math.floor(discountPercentage)}% applied`
                    ) : (
                      <div className="bg-shimmer h-6 w-20 rounded animate-pulse"></div>
                    )}
                  </div>
                </div>

                {/* Early Bird Distributions */}
                {/* <div>
                  <h1 className="text-xl/6 font-semibold text-[#5A4BDA] flex items-center ">
                    Early Bird Price:
                    {price ? (
                      `₹${Math.floor(price)}`
                    ) : (
                      <span className="bg-shimmer h-6 w-20 rounded animate-pulse"></span>
                    )}
                  </h1>
                </div> */}

                {/* Trial */}

                <button
                  className="z-[100] w-full bg-[#5A4BDA] text-white py-3 px-3 rounded-md text-base font-medium hover:bg-[#6519C1] transition mt-3 tece-"
                  onClick={onContinue}
                  disabled={isEnrolled}
                >
                  {isEnrolled ? "You're already enrolled" : "Buy Course"}
                </button>
                {trial ? (
                  <button
                    className="w-full bg-[#3B4EFF] text-white font-semibold text-[14px] py-2 rounded-lg hover:bg-[#2F3BD7] transition px-2 mt-4"
                    onClick={onTrialPurchase}
                    disabled={isEnrolled}
                  >
                    <div className=" flex items-center justify-center">
                      {/* Image */}
                      {/* <Image
                        src={DiscountButton}
                        height={0}
                        width={0}
                        alt="DiscountButton"
                        className=""
                      /> */}
                      {/* Info */}
                      <div className=" text-start">
                        <h1 className="text-[14px] text-white font-medium">{`Book your live trial class for just ₹${Math.floor(
                          trial?.gross_price,
                        )}`}</h1>
                      </div>
                    </div>
                  </button>
                ) : (
                  <></>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Pricing Card */}
      </div>
    </div>
  );
};

export default dynamic(() => Promise.resolve(BatchDetail));
