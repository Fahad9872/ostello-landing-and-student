import React, { useState } from "react";
import banner from "../../../assets/Pages/BookingTrial/banner-1.jpeg";
import bannermb from "../../../assets/Pages/BookingTrial/banner-1-mb.jpeg";
import banner2 from "../../../assets/Pages/BookingTrial/banner-2.webp";
import banner3 from "../../../assets/Pages/BookingTrial/banner-3.webp";
import banner4 from "../../../assets/Pages/BookingTrial/banner-4.jpeg";
import banner4mb from "../../../assets/Pages/BookingTrial/banner-4-mb.jpeg";
import banner2mb from "../../../assets/Pages/BookingTrial/banner-2-mb.jpeg";
import ParentsTestimonial from "./ParentsTestimonial";
import TrialEnrollCard from "./TrialEnrollCard";
import EnglishLearningSection from "./EnglishLearningSection";

const BoosterSection = () => {
  const [selectedClass, setSelectedClass] = useState("Student");

  const data = {
    title: "Fluent, Clear, and Confident",
    subtitle: "The English Your Child Deserves",
    description: "Master it with 1-Day Live Booster Class",
    classes: [
      "student",
      "employed",
      "looking_for_job",
      "business_owner",
      "home_maker",
      "retired",
    ],
    nextBatch: "Join Today — Starts Within 24 Hours!",
    duration: "1 Day Live Interactive Class",
    curriculum:
      "Aligned with Ostello’s Global English Proficiency Framework (GEPF) — designed with language experts to help you improve your speaking, listening, and grammar skills through real-world practice.",
    price: 29,
    oldPrice: 199,
  };

  return (
    <section className="w-full bg-white">
      {/* Banner Section */}
      <div className="w-full overflow-hidden md:px-0 px-3">
        <img
          src={banner.src}
          alt="English Booster Banner"
          className="w-full rounded-xl h-[220px] md:h-[320px] md:block hidden"
        />
        <img
          src={bannermb.src}
          alt="English Booster Banner"
          className="w-full rounded-xl  md:hidden block mt-4"
        />
      </div>

      {/* Course Details Section */}
      <div className="mx-auto mt-10 grid md:grid-cols-3 gap-6 md:px-4">
        {/* Left: Highlights */}
        <div className="md:col-span-2 ">
          <div className="bg-white shadow p-4 rounded-lg mb-5">
            <h2 className="text-xl font-semibold mb-2">Course Highlights</h2>
            <p className="text-gray-500 text-sm mb-6">
              Learn Live from India’s Best Educators
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#fff1eb] rounded-lg py-4 text-center shadow-sm">
                <p className="text-[#9e3100] text-center font-bold">
                  Next Batch from
                </p>
                <p className="text-[16px] md:text-[22px] font-semibold text-gray-800 mt-1">
                  {data.nextBatch}
                </p>
              </div>

              <div className="bg-[#fff1eb] rounded-lg py-4 text-center shadow-sm">
                <p className="text-[#9e3100] text-center font-bold">Duration</p>
                <p className="text-[16px] md:text-[22px] font-semibold text-gray-800 mt-1">
                  {data.duration}
                </p>
              </div>
            </div>

            <div className="mt-6 bg-[#fff1eb] rounded-lg p-4 md:px-20 shadow-sm">
              <p className="text-[#9e3100] text-center font-bold">Curriculum</p>
              <p className="text-[16px] md:text-[22px] font-semibold text-center text-gray-800 mt-3 leading-snug">
                {data.curriculum}
              </p>
            </div>
          </div>

          <div>
            <img
              src={banner2.src}
              alt="English Booster Banner"
              className="w-full rounded-xl h-[220px] md:h-[320px] mb-5  md:block hidden"
            />
            <img
              src={banner2mb.src}
              alt="English Booster Banner"
              className="w-full rounded-xl h-[220px] md:h-[320px] mb-5 md:hidden block"
            />
          </div>

          <ParentsTestimonial />

          <div>
            <EnglishLearningSection />
          </div>
          {/* <div>
            <img
              src={banner3.src}
              alt="English Booster Banner"
              className="w-full rounded-xl h-[220px] md:h-[320px] my-5"
            />
          </div> */}
          <div>
            <img
              src={banner4.src}
              alt="English Booster Banner"
              className="w-full rounded-xl  md:mb-5 mb-[150px] md:block hidden"
            />
            <img
              src={banner4mb.src}
              alt="English Booster Banner"
              className="w-full rounded-xl  md:mb-5 mb-[150px] block md:hidden"
            />
          </div>
        </div>

        {/* Right: Sticky Enroll Box */}
        {/* <div className="bg-white shadow rounded-xl py-6 flex flex-col h-fit sticky top-6">
          <h3 className="text-[22px]  font-semibold mb-4 px-4">
            English Cambridge 1-Day Demo Grade {selectedClass}
          </h3>
          <p className="text-sm text-gray-600 mb-4 bg-[#ffdfd1] font-medium py-2 text-center">
            Join other curious superstars today!
          </p>

          <div className="flex flex-wrap gap-2 mb-4 px-4">
            {data.classes.map((cls) => (
              <button
                key={cls}
                onClick={() => setSelectedClass(cls)}
                className={`px-4 py-2 rounded-full border ${
                  selectedClass === cls
                    ? "bg-[#ff5305] text-white border-orange-500"
                    : "border-gray-300 text-gray-700"
                } text-sm transition-all`}
              >
                {cls}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Enter Mobile Number"
            className="border border-gray-300 rounded-md px-3 py-2 text-sm mb-3"
          />
          <p className="text-xs text-gray-500 mb-4 px-4">
            Course Material will be shared via WhatsApp on this number.
          </p>

          <div className="flex items-center justify-between mb-3 px-4">
            <div>
              <p className="text-gray-700 text-sm">
                Price Starts from{" "}
                <span className="font-semibold text-lg text-orange-600">
                  ₹{data.price}
                </span>
              </p>
              <p className="text-xs line-through text-gray-400">
                ₹{data.oldPrice}
              </p>
            </div>
          </div>

          <button className="bg-[#ff9869] mx-4 hover:bg-orange-600 text-white font-semibold rounded-md py-2 text-center transition-all">
            Enroll Now
          </button>
        </div> */}

        <TrialEnrollCard
          data={{
            id: "course_123",
            classes: data.classes,
            price: data.price,
            oldPrice: data.oldPrice,
          }}
        />
      </div>
    </section>
  );
};

export default BoosterSection;
