import React from "react";
import {
  Video,
  PlayCircle,
  FileText,
  BookOpen,
  MessageSquare,
  Star,
} from "lucide-react";

const EverythingInOneBatch = () => {
  const features = [
    {
      icon: <Video className="text-[#A78BFA]" size={24} />,
      title: "Live Online Classes",
      description:
        "Real-time live sessions with a verified CUET educator. Not pre-recorded lectures — actual live teaching with interaction.",
      tag: "Live + Recorded",
      hoverBorder: "hover:border-[#ff4d00]/50",
      hoverBg: "hover:bg-[#211A1D]", // Subtle reddish tint from the image
    },
    {
      icon: <PlayCircle className="text-[#C4B5FD]" size={24} />,
      title: "Recorded Session Library",
      description:
        "Every live class is recorded. Watch, rewind, and revisit any session from the batch library — access valid till May 31, 2026.",
      tag: "Till exam day",
      hoverBorder: "hover:border-[#ff4d00]/50",
      hoverBg: "hover:bg-[#211A1D]", // Subtle reddish tint from the image
    },
    {
      icon: <FileText className="text-[#FDBA74]" size={24} />,
      title: "Mock Tests & PYQs",
      description:
        "CUET-pattern mock tests with detailed analysis. 5 years of Previous Year Questions with solved explanations.",
      tag: "Weekly tests",
      hoverBorder: "hover:border-[#ff4d00]/50",
      hoverBg: "hover:bg-[#211A1D]", // Subtle reddish tint from the image
    },
    {
      icon: <BookOpen className="text-[#93C5FD]" size={24} />,
      title: "Study Notes & PDFs",
      description:
        "Curated subject-wise notes — only the chapters that NTA actually tests. Save weeks of reading full NCERT.",
      tag: "All subjects",
      hoverBorder: "hover:border-[#ff4d00]/50",
      hoverBg: "hover:bg-[#211A1D]", // Subtle reddish tint from the image
    },
    {
      icon: <MessageSquare className="text-gray-300" size={24} />,
      title: "Doubt Resolution",
      description:
        "WhatsApp doubt group with the educator responding within hours. No 24-hour ticket queues on a helpdesk.",
      tag: "2-hr response",
      hoverBorder: "hover:border-[#ff4d00]/50",
      hoverBg: "hover:bg-[#211A1D]", // Subtle reddish tint from the image
    },
    {
      icon: <Star className="text-[#FACC15] fill-[#FACC15]" size={24} />,
      title: "Udaan Pro Upgrade",
      description:
        "Each batch has a Udaan Pro plan with additional features — more 1-on-1 access, priority support, and extra test series.",
      tag: "Available inside",
      hoverBorder: "hover:border-[#ff4d00]/50",
      hoverBg: "hover:bg-[#211A1D]", // Subtle reddish tint from the image
    },
  ];

  return (
    <section className="bg-[#0F1117] md:py-16 py-10 px-6 font-sans antialiased">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="md:mb-20 mb-10">
          <span className="bg-[#2D1B14] text-[#ff4d00] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-[#442619] inline-block mb-8">
            WHAT'S INSIDE THE UDAAN BATCH
          </span>

          <h2
            // style={{ fontFamily: "Syne, sans-serif !important" }}
            className="text-[clamp(36px,3.2vw,62px)] font-[1000] text-white tracking-tighter md:leading-[0.85] leading[1] mb-8"
          >
            Everything in <span className="text-[#ff4d00] ">one batch</span>
          </h2>

          <p className="text-white text-[15px] md:text-[18px] max-w-2xl  font-medium leading-relaxed">
            Not just videos. The Udaan Batch is a complete live learning system
            built for CUET 2026.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`
                group cursor-default relative
                bg-[#161922] rounded-[28px]  p-5 
                border-2 border-transparent
                transition-all duration-500 ease-out
                ${feature.hoverBorder} ${feature.hoverBg}
                hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]
                hover:-translate-y-1
              `}
            >
              {/* Icon Container */}
              <div className="mb-10 p-4 bg-[#212531] w-fit rounded-[20px] shadow-inner transition-all duration-500 group-hover:bg-[#2D3344] group-hover:scale-110">
                {feature.icon}
              </div>

              <h3 className="text-[22px] font-black text-white mb-4 tracking-tight leading-tight">
                {feature.title}
              </h3>

              <p className="text-[#8E929B] text-[15px] leading-relaxed mb-10 font-medium">
                {feature.description}
              </p>

              {/* Tag Component */}
              <div className="flex">
                <span className="bg-[#251A15] text-[#ff4d00] px-4 py-1.5 rounded-full text-[11px] font-[1000] uppercase tracking-widest border border-[#3D261C]">
                  {feature.tag}
                </span>
              </div>

              {/* Subtle inner glow effect for hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[28px] overflow-hidden">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-white/5 to-transparent rotate-12"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EverythingInOneBatch;
