import React from "react";
import { X, Check } from "lucide-react";

const ComparisonSection = () => {
  const wrongWay = [
    "Random videos, no CUET-specific structure",
    "No one to answer your doubts in real time",
    "No mock tests calibrated to NTA pattern",
    "No accountability — easy to fall behind",
    "Generic English content, not CUET pattern",
    "No idea if you're actually ready or not",
  ];

  const rightWay = [
    "Structured live batch — week by week till May 31",
    "Educator-led doubt support on WhatsApp",
    "CUET-pattern mock tests with percentile scores",
    "Scheduled classes keep you on track",
    "English + GAT covered by CUET specialists",
    "Progress tracked batch-wide, week by week",
  ];

  return (
    <section className="bg-[#FDFBF7] md:py-16 py-10 px-6 font-sans antialiased">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="md:mb-16 mb-10">
          <span className="bg-[#FFEFE6] text-[#ff4d00] px-4 py-1 rounded-full text-[10px] font-[1000] uppercase tracking-widest inline-block mb-6">
            WHY UDAAN BATCH?
          </span>
          <h2
            // style={{ fontFamily: "Syne, sans-serif !important" }}
            className="text-[clamp(36px,3.2vw,62px)] font-[1000] text-[#1A1A1A] tracking-tighter leading-none mb-6"
          >
            Stop preparing <span className="text-[#ff4d00]">the wrong way</span>
          </h2>
          <p className="text-gray-500 md:text-xl text-[16px] font-medium">
            With 14.9 lakh students competing, YouTube + PDFs won't cut it
            anymore.
          </p>
        </div>

        {/* Comparison Card */}
        <div className="relative bg-white rounded-[40px] shadow-sm border border-light-gray overflow-hidden grid grid-cols-1 md:grid-cols-2">
          {/* Left Side: Wrong Way */}
          <div className="p-10  bg-white">
            <div className="flex items-center gap-2 mb-10">
              <X className="text-red-500" size={18} strokeWidth={3} />
              <span className="text-gray-400 text-[11px] font-[1000] uppercase tracking-[0.2em]">
                YOUTUBE + SELF STUDY
              </span>
            </div>
            <ul className="space-y-6">
              {wrongWay.map((item, i) => (
                <li key={i} className="flex items-start gap-4 group">
                  <span className="text-gray-300 font-bold group-hover:text-red-400 transition-colors">
                    ✕
                  </span>
                  <span className="text-gray-500 font-bold text-[15px] leading-tight">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* VS Badge */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-[#F3F4F6] w-14 h-14 rounded-full border-4 border-[#FDFBF7] items-center justify-center">
            <span className="text-[#1A1A1A] font-[1000] italic text-xl tracking-tighter">
              vs
            </span>
          </div>

          {/* Right Side: Right Way */}
          <div className="p-10  bg-[#F8F3ED]">
            <div className="flex items-center gap-2 mb-10">
              <div className="bg-[#4ADE80] rounded-sm p-0.5">
                <Check className="text-white" size={12} strokeWidth={4} />
              </div>
              <span className="text-[#ff4d00] text-[11px] font-[1000] uppercase tracking-[0.2em]">
                UDAAN BATCH ON OSTELLO
              </span>
            </div>
            <ul className="space-y-6">
              {rightWay.map((item, i) => (
                <li key={i} className="flex items-start gap-4 group">
                  <Check
                    className="text-[#4ADE80] mt-1"
                    size={16}
                    strokeWidth={3}
                  />
                  <span className="text-[#1A1A1A] font-bold text-[15px] leading-tight">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
