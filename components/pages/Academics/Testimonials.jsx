import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";

const Testimonials = () => {
  const [filter, setFilter] = useState("All");

  const testimonials = [
    {
      id: 1,
      type: "Parent",
      name: "Sunita Agarwal",
      info: "Parent · Class 9 · Lucknow",
      badge: "↑ Physics: fear → confidence",
      text: 'My son was scared of Physics. After just 3 sessions with his Ostello tutor, he came home excited saying "Mummy aaj mujhe numericals samajh aaye." That shift alone was worth every rupee.',
      isPeach: true,
    },
    {
      id: 2,
      type: "Student",
      name: "Karan Singh",
      info: "Class 12 · CBSE · Delhi",
      badge: "↑ Physics: 48% → 86% in Boards",
      text: "The session notes after every class are better than anything in my textbook. My Physics went from 48 to 86 in boards. Genuinely couldn't have done it without Ostello.",
    },
    {
      id: 3,
      type: "Parent",
      name: "Deepa Krishnamurthy",
      info: "Parent · Class 11 · Bengaluru",
      badge: "↑ Chemistry score up 22 marks",
      text: "We were paying ₹4,000/month for group chemistry lectures that were recorded. Ostello's 1:1 at half the price did in 3 sessions what 6 months of videos couldn't.",
    },
    {
      id: 4,
      type: "Student",
      name: "Dhruv Patel",
      info: "Class 12 · CBSE · Kochi",
      badge: "↑ Biology: 61 → 88 in 2 months",
      text: "With my Ostello tutor I ask every single doubt — even the ones I think are stupid. She never makes me feel bad about it. NEET prep has become so much less stressful.",
    },
    {
      id: 5,
      type: "Parent",
      name: "Suresh Patil",
      info: "Parent · Class 12 · Pune",
      badge: "↑ Cancelled ₹4,000/mo competitor",
      text: "My daughter attempted Organic Chemistry mechanisms 4 times with YouTube. One session with her Ostello tutor and it finally clicked. The whiteboard explanation was everything.",
      isPeach: true,
    },
    {
      id: 6,
      type: "Student",
      name: "Kavya Reddy",
      info: "Class 10 · CBSE · Hyderabad",
      badge: "↑ First A in Maths ever",
      text: 'I always thought I was "not a maths person." My Ostello tutor showed me why each formula is derived — not just how to use it. First A grade in Maths in 3 years!',
    },
  ];

  const filteredData = testimonials.filter(
    (item) => filter === "All" || item.type === filter,
  );

  return (
    <section className="bg-[#FDFDFD] md:py-10 py-5 px-6  font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
          <div>
            <p className="text-primary text-[11px] font-black uppercase tracking-[0.2em] mb-4">
              Real Results
            </p>
            <h2 className="text-[35px] md:text-[70px] leading-[1.1] font-blacktext-[#1A1A1A] font-serif tracking-tight leading-tight">
              What parents & students say
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex bg-gray-50 w-fit p-1.5 rounded-full border border-gray/10 shadow-inner">
            {["All", "Parents", "Students"].map((tab) => (
              <button
                key={tab}
                onClick={() =>
                  setFilter(
                    tab === "Parents"
                      ? "Parent"
                      : tab === "Students"
                        ? "Student"
                        : "All",
                  )
                }
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 transform-gpu ${
                  filter === tab ||
                  (filter === "Parent" && tab === "Parents") ||
                  (filter === "Student" && tab === "Students")
                    ? "bg-[#1A1A1A] text-white shadow-lg scale-105"
                    : "text-gray-400 hover:text-gray-600 hover:scale-105"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* --- GRID WRAPPER --- */}
        {/* We use a fixed layout container to prevent jumping */}
        <div className="">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            <AnimatePresence mode="popLayout">
              {filteredData.map((item) => (
                <motion.div
                  layout // Enables smooth position swapping
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    scale: 0.5,
                    transition: { duration: 0.2 },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 35,
                    layout: { duration: 0.4 },
                  }}
                  className={`p-8 rounded-[32px] border flex flex-col h-full transform-gpu ${
                    item.isPeach
                      ? "bg-primary/10 border-primary/20"
                      : "bg-white border-[#F0F0F0]"
                  } shadow-sm hover:shadow-xl transition-shadow duration-300`}
                >
                  {/* Rating */}
                  <div className="flex gap-1 mb-5 text-orange-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill="currentColor"
                        stroke="none"
                      />
                    ))}
                  </div>

                  {/* Outcome Badge */}
                  <div className="inline-block self-start bg-white border border-[#D5EFE3] px-3 py-1.5 rounded-xl mb-6 shadow-sm">
                    <p className="text-[#1D9C5F] text-[11px] font-black uppercase tracking-tight">
                      {item.badge}
                    </p>
                  </div>

                  {/* Review Text */}
                  <p className="text-[15px] leading-relaxed text-gray-800 font-medium mb-8 flex-grow">
                    {item.text.split(". ").map((sentence, idx) => (
                      <span key={idx}>
                        {sentence.includes("finally clicked") ||
                        sentence.includes("numericals samajh aaye") ||
                        sentence.includes("better than anything") ? (
                          <strong className="font-black text-[#1A1A1A]">
                            {sentence}.{" "}
                          </strong>
                        ) : (
                          sentence + ". "
                        )}
                      </span>
                    ))}
                  </p>

                  {/* Footer User Info */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray/10">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-100 border border-white flex items-center justify-center text-slate-400 font-black text-xs uppercase shadow-sm">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-[#1A1A1A] leading-tight">
                          {item.name}
                        </h4>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter mt-0.5">
                          {item.info}
                        </p>
                      </div>
                    </div>
                    <div className="bg-orange-50 text-primary px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest border border-orange-100">
                      {item.type}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* --- BOTTOM SUMMARY BAR --- */}
        <div className="bg-white border border-gray/10 rounded-[32px] p-8 px-12 flex flex-wrap justify-between items-center gap-8 shadow-sm">
          <div className="text-center flex-1 min-w-[120px]">
            <p className="text-2xl font-black text-[#1A1A1A]">4.8★</p>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              Avg. rating
            </p>
          </div>
          <div className="w-[1px] h-10 bg-gray/10 hidden md:block" />
          <div className="text-center flex-1 min-w-[120px]">
            <p className="text-2xl font-black text-[#1A1A1A]">78%</p>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              Re-enroll after trial
            </p>
          </div>
          <div className="w-[1px] h-10 bg-gray/10 hidden md:block" />
          <div className="text-center flex-1 min-w-[120px]">
            <p className="text-2xl font-black text-[#1A1A1A]">8K+</p>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              Sessions completed
            </p>
          </div>
          <div className="w-[1px] h-10 bg-gray/10 hidden md:block" />
          <div className="text-center flex-1 min-w-[120px]">
            <p className="text-2xl font-black text-[#1A1A1A]">200+</p>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              Verified tutors
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
