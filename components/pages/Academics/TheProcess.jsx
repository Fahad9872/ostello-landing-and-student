import React from "react";
import { motion } from "framer-motion";
import { Search, PlayCircle, Calendar, Video } from "lucide-react"; // Using Lucide for pixel-perfect icons

const TheProcess = () => {
  const steps = [
    {
      id: 1,
      title: "Browse Tutors",
      desc: "Choose class, subject & board. Explore top tutors, ratings & reviews.",
      btnText: "BROWSE TUTORS",
      icon: <Search className="text-primary" size={32} />,
    },
    {
      id: 2,
      title: "Watch & Check",
      desc: "Watch intro videos, check student reviews and find your perfect match.",
      btnText: "WATCH VIDEOS",
      icon: <PlayCircle className="text-primary" size={32} />,
    },
    {
      id: 3,
      title: "Book Trial",
      desc: "Book your ₹99 trial class in just a few clicks. Instant confirmation.",
      btnText: "BOOK NOW",
      icon: <Calendar className="text-primary" size={32} />,
    },
    {
      id: 4,
      title: "Join & Learn Live",
      desc: "Join your 40-min live 1:1 session and get your doubts solved instantly.",
      btnText: "START LEARNING",
      icon: <Video className="text-primary" size={32} />,
    },
  ];

  return (
    <section className="bg-white py-16 px-6 lg:px-20 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* --- HEADER --- */}
        <div className="mb-12">
          <p className="text-primary text-[12px] font-bold uppercase tracking-widest mb-2">
            HOW IT WORKS
          </p>
          <h2 className="text-[32px] md:text-[42px] font-bold text-[#1A1A1A] tracking-tight">
            Simple steps. Real results.
          </h2>
        </div>

        {/* --- STEPS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex flex-col items-center">
              {/* Card Container */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border border-light-gray rounded-[24px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-300 w-full h-full flex flex-col items-center text-center relative z-10"
              >
                {/* Number Badge (Top Left style as per image) */}
                <div className="absolute top-6 left-6 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg shadow-primary/30">
                  {step.id}
                </div>

                {/* Icon Circle */}
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-8 border border-light-gray shadow-inner">
                  {step.icon}
                </div>

                {/* Text Content */}
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-gray-500 font-medium mb-8 flex-grow px-2">
                  {step.desc}
                </p>

                {/* CTA Link Style Button */}
                <button className="text-primary text-[13px] font-black tracking-widest flex items-center gap-2 hover:gap-3 transition-all duration-300 group">
                  {step.btnText}
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </motion.div>

              {/* Dashed Connector Arrows for Desktop (Hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 z-0">
                  <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                    <path
                      d="M1 10H39"
                      stroke="#7f56d9"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M33 4L39 10L33 16"
                      stroke="#7f56d9"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TheProcess;
