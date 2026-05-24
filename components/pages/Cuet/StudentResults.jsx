import React from "react";
import { Star } from "lucide-react";
import Carousel from "react-elastic-carousel";
import useScreenWidth from "components/hooks/useScreenWidth";

const TestimonialCard = ({
  quote,
  name,
  city,
  college,
  batch,
  color,
  initial,
}) => (
  <div className="bg-white rounded-[32px] p-5 shadow-sm border border-light-gray flex flex-col h-full">
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={16} fill="#FFB800" stroke="none" />
      ))}
    </div>

    <p className="text-[#4A4A4A] italic text-[15px] leading-relaxed mb-8 flex-grow">
      "{quote}"
    </p>

    <div className="flex items-center gap-4">
      <div
        className={`w-12 h-12 rounded-full ${color} flex items-center justify-center text-white font-bold text-lg shadow-inner`}
      >
        {initial}
      </div>
      <div>
        <h4 className="font-black text-[#1A1A1A] text-sm">{name}</h4>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">
          {city} • CUET 2025
        </p>
      </div>
    </div>

    <div className="flex flex-wrap gap-2 mt-4">
      <span className="bg-[#E6FFF5] text-[#00C17C] text-[10px] font-black px-3 py-1 rounded-full border border-[#00C17C]/10 flex items-center gap-1">
        {college} ✓
      </span>
      <span className="bg-[#F0EEFF] text-[#7B42F6] text-[10px] font-black px-3 py-1 rounded-full">
        {batch}
      </span>
    </div>
  </div>
);

const StudentResults = () => {
  const testimonials = [
    {
      initial: "PT",
      color: "bg-orange-500",
      name: "Priya T.",
      city: "VARANASI",
      college: "DU History Honours",
      quote:
        "The best part was the short notes and quick revision classes. Even in limited time, I felt well prepared for CUET.",
      batch: "Udaan Batch",
    },
    {
      initial: "NS",
      color: "bg-emerald-500",
      name: "Nikita S.",
      city: "LUCKNOW",
      college: "BHU BSc",
      quote:
        "Udaan crash course helped me revise everything quickly. Teachers explained the important concepts and we had regular mock tests which felt very similar to the actual CUET paper.",
      batch: "Udaan Batch",
    },
    {
      initial: "AR",
      color: "bg-purple-500",
      name: "Aman R.",
      city: "PATNA",
      college: "DU Economics Hons",
      quote:
        "Being from Patna, I wanted a structured crash course for CUET preparation. The classes were very focused and the doubt sessions were helpful.",
      batch: "Udaan Batch",
    },
    {
      initial: "RP",
      color: "bg-blue-500",
      name: "Rahul P.",
      city: "NOIDA",
      college: "DU Eco Hons",
      quote:
        "The best part of the crash course was the focused revision. Instead of studying everything again, they taught us exactly what was important for CUET.",
      batch: "Udaan Batch",
    },
    {
      initial: "SM",
      color: "bg-rose-500",
      name: "Sneha M.",
      city: "JAIPUR",
      college: "DU History Honours",
      quote:
        "I was confused about how to revise everything before CUET, but the crash course made it simple. The teachers gave short notes and proper strategy.",
      batch: "Udaan Batch",
    },
    {
      initial: "AK",
      color: "bg-indigo-500",
      name: "Aditya K.",
      city: "LUCKNOW",
      college: "BHU BSc",
      quote:
        "The crash course was super helpful for quick revision. Concepts were explained clearly and the doubt sessions were very useful. The mock tests helped a lot.",
      batch: "Udaan Batch",
    },
    {
      initial: "RS",
      color: "bg-teal-500",
      name: "Riya S.",
      city: "DELHI",
      college: "DU BCom",
      quote:
        "I joined the CUET crash course just one month before the exam. The teachers focused only on the important topics and boosted my confidence a lot.",
      batch: "Udaan Batch",
    },
  ];

  const { screenWidth } = useScreenWidth();

  return (
    <section className="bg-[#F9F7F2] md:py-16 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className=" mb-10">
          <span className="bg-[#FFEFE6] text-[#ff4d00] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-block mb-6">
            STUDENT RESULTS
          </span>
          <h2
            // style={{ fontFamily: "Syne, sans-serif !important" }}
            className="text-[clamp(36px,3.2vw,62px)] font-[1000] text-[#1A1A1A] tracking-tighter leading-[1] md:leading-[0.85]"
          >
            Students who <span className="text-[#ff4d00] ">cracked it</span>
            <br className="md:block hidden" />
            with the Udaan Batch
          </h2>
        </div>

        <Carousel
          itemsToShow={3}
          // showArrows={screenWidth > 768 && testimonials.length > 1}
          showArrows={false}
          pagination={true}
          itemPadding={[0, 10]}
          breakPoints={[
            { width: 1, itemsToShow: 1 },
            { width: 768, itemsToShow: 3 },
          ]}
          renderPagination={({ pages, activePage, onClick }) => (
            <div className="flex items-center justify-center space-x-3  mt-8">
              {pages?.map((page) => {
                const isActivePage = activePage === page;
                return (
                  <div
                    key={page}
                    onClick={() => onClick(page)}
                    className={`cursor-pointer h-1.5 rounded-full transition-all duration-500 ease-in-out ${
                      isActivePage
                        ? "bg-[#ff4d00] w-12 shadow-sm"
                        : "bg-[#ffa680] w-5 "
                    }`}
                  />
                );
              })}
            </div>
          )}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </Carousel>
      </div>
    </section>
  );
};
export default StudentResults;
