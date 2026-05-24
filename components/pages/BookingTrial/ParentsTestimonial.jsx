"use client";
import Image from "next/image";
import Carousel from "react-elastic-carousel";
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from "react-icons/fa";
import { useEffect } from "react";

// Replace with your real images
import parent1 from "../../../assets/Pages/BookingTrial/student (1).jpeg";
import parent2 from "../../../assets/Pages/BookingTrial/student (3).jpeg";
import parent3 from "../../../assets/Pages/BookingTrial/student (2).jpeg";

export default function ParentsTestimonial() {
  const testimonials = [
    {
      title: "Speaking English Feels Natural Now",
      text: `Before Ostello, I could write English but couldn’t speak fluently. Live sessions made me interact with my educator daily and get real-time feedback. It’s like having my own personal coach. My parents also noticed the change in how I talk!”`,
      parent: "Rohan Kumar",
      grade: "Class 10 Student",
      image: parent1,
    },
    {
      title: "No More Stage Fear!",
      text: `My daughter always hesitated to speak in English. But Ostello’s interactive classes gave her so much confidence! The live challenges and AI practice made her fearless while speaking. She even hosted her school assembly in English last week!`,
      parent: "Parent of Manya",
      grade: "Grade 7 Student",
      image: parent2,
    },
    {
      title: "Office presentation pe pehli baar claps mile!",
      text: `Pehle English bolte waqt main atak jaati thi, lagta tha sab judge karenge.

Phir Ostello par live trial liya with educators, and maine instantly Raunak Ma’am ka course join kar liya. Aaj Ma’am ne itne new words aur speaking tricks sikha diye ki main confidently bol paati hoon.
Last meeting mein boss ne khud bola — Sonal, great improvement in your communication! 💫`,
      parent: "Sonal Mehta",
      grade: "EY India",
      image: parent3,
    },
  ];

  // Remove unwanted elastic-carousel padding
  useEffect(() => {
    const container = document.querySelector(".rec-carousel");
    if (container) container.style.padding = "0";
    const inner = document.querySelector(".rec-slider-container");
    if (inner) inner.style.padding = "0";
  }, []);

  // Custom navigation arrows (aligned OUTSIDE)
  const customArrow = ({ type, onClick, isEdge }) => {
    const position =
      type === "PREV"
        ? "left-[-30px] md:left-[-50px]"
        : "right-[-30px] md:right-[-50px]";
    return (
      <button
        onClick={onClick}
        disabled={isEdge}
        className={`absolute top-1/2 -translate-y-1/2 ${position} z-10 p-3 rounded-full bg-black/40 hover:bg-black/70 transition disabled:opacity-30`}
      >
        {type === "PREV" ? (
          <FaChevronLeft color="#fff" size={20} />
        ) : (
          <FaChevronRight color="#fff" size={20} />
        )}
      </button>
    );
  };

  return (
    <section className="py-14 px-4 md:px-8 bg-white text-center relative">
      {/* Section Heading */}
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
        Why do learners <span className="text-pink-600">💖 </span> Ostello?
      </h2>
      <p className="text-gray-500 mt-2 text-sm md:text-base">
        Read the stories of our student’s success!
      </p>

      {/* Carousel Section */}
      <div className="relative max-w-6xl mx-auto mt-10">
        <Carousel
          itemsToShow={2}
          itemsToScroll={1}
          renderArrow={customArrow}
          pagination={false}
          enableAutoPlay
          autoPlaySpeed={6000}
          breakPoints={[
            { width: 1, itemsToShow: 1 },
            { width: 768, itemsToShow: 2 },
          ]}
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="px-6 relative py-8 bg-white shadow-md rounded-xl flex flex-col items-center text-center mx-3 h-[470px]"
            >
              <FaQuoteLeft className="text-orange-500 absolute left-5 text-3xl mb-3" />
              <h3 className="font-semibold text-lg text-gray-900 mt-8 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                "{item.text}"
              </p>

              <div className="flex flex-col items-center mt-auto">
                <Image
                  src={item.image}
                  alt={item.parent}
                  width={60}
                  height={60}
                  className="rounded-full border border-gray-200 mb-2 h-[50px] w-[50px] object-cover"
                />
                {/* <div className="text-[35px]">{item.image}</div> */}
                <p className="font-medium text-gray-800 text-sm">
                  {item.parent}
                </p>
                <p className="text-xs text-gray-500">{item.grade}</p>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
