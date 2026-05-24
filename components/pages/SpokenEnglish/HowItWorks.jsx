import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HowItWorks = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0); // Default first card active or null

  const steps = [
    {
      id: 0,
      number: "01",
      label: "PICK YOUR GOAL",
      icon: "🎯",
      title: "What Do You Want to Achieve?",
      description:
        "Spoken English for work or daily life? IELTS/PTE band score? Tell us your goal — we match you with the exact educator who’s helped students like you get there.",
    },
    {
      id: 1,
      number: "02",
      label: "BOOK YOUR TRIAL",
      icon: "🆓",
      title: "Start for ₹99. Get ₹99 Back.",
      description: `Book a live 1-on-1 session with your educator.
Real teaching, real feedback, real 30 minutes.
Complete your session and get ₹99 back in your instant cashback.`,
    },
    {
      id: 2,
      number: "03",
      label: "GROW WITH YOUR EDUCATOR",
      icon: "📈",
      title: "Keep Going, Session by Session",
      description:
        "Liked your demo? Lock in your educator and start regular private sessions on your schedule. Every class adapts to you — mistakes corrected live, progress tracked, no switching teachers.",
    },
  ];

  return (
    <section className="py-10 px-6 bg-[#f9f9f7]">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-[2px] bg-primary"></div>
            <span className="text-primary font-black uppercase text-xs tracking-widest">
              How it works
            </span>
          </div>
          <h2 className="text-[35px] md:text-[45px] font-black leading-[1.1] text-slate-900 tracking-tighter">
            Speak Confidently <br className="md:block hidden" />
            <span className="text-primary mr-[2px]">
              in 3 Simple
              {/* <br className="md:block md:hidden" /> */}
            </span>
            Steps.
          </h2>
        </div>

        {/* Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-0 gap-5    overflow-hidden">
          {steps.map((step, index) => (
            <div
              key={step.id}
              onMouseEnter={() => setHoveredIndex(index)}
              className="relative md:p-5 p-3 cursor-pointer transition-colors duration-500 group border border-light-gray "
            >
              {/* Animated Background Overlay */}
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    layoutId="hoverBackground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    className="absolute inset-0 bg-white z-0"
                  />
                )}
              </AnimatePresence>

              {/* Content */}
              <div className="relative z-10 p-5">
                <div className="flex items-center gap-3 mb-8">
                  <span className="w-8 h-8 rounded-full border border-orange-200 flex items-center justify-center text-[10px] font-black text-primary">
                    {step.number}
                  </span>
                  <span className="text-primary font-black uppercase text-[10px] tracking-widest">
                    {step.label}
                  </span>
                </div>

                <div className="text-4xl mb-6">{step.icon}</div>

                <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight">
                  {step.title}
                </h3>

                <p className="text-slate-500 font-medium leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
