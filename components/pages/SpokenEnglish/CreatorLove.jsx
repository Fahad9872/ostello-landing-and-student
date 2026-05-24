import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

const CreatorLove = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const creators = [
    {
      name: "Chetna Pande",
      handle: "@chetnapande",
      followers: "2.1M followers",
      quote: "Finally a platform that teaches you to actually SPEAK!",
      platform: "Instagram",
      bgColor: "from-[#1a1c2e] to-[#0a0b14]",
      glowColor: "shadow-indigo-500/20",
    },
    {
      name: "Kushal Builds",
      handle: "@kushalbuilds",
      followers: "890K subscribers",
      quote: "Tried 6 apps. None worked. Ostello's live format is different.",
      platform: "YouTube",
      bgColor: "from-[#1e1a2e] to-[#0d0a14]",
      glowColor: "shadow-purple-500/20",
    },
    {
      name: "Swati Bhatt",
      handle: "@swatibhatt",
      followers: "540K followers",
      quote: "Ab mera IELTS prep sorted hai. Educators are top class.",
      platform: "Instagram",
      bgColor: "from-[#2e241a] to-[#140f0a]",
      glowColor: "shadow-orange-500/20",
    },
    {
      name: "Aleena Rais",
      handle: "@aleena.rais",
      followers: "1.2M subscribers",
      quote: "Real human practice — no app can replace this.",
      platform: "YouTube",
      bgColor: "from-[#1a2e24] to-[#0a140f]",
      glowColor: "shadow-green-500/40", // Stronger glow like in your image
    },
    {
      name: "Jhanvi Shah",
      handle: "@jhanvishah",
      followers: "780K followers",
      quote: "The only platform I'd recommend for IELTS speaking.",
      platform: "Instagram",
      bgColor: "from-[#2e1a24] to-[#140a0f]",
      glowColor: "shadow-pink-500/20",
    },
  ];

  return (
    <section className="py-10 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-[2px] bg-primary"></div>
            <span className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">
              Creator Love
            </span>
          </div>
          <h2 className="text-[35px] md:text-[45px] font-black leading-[1] text-slate-900 tracking-tighter">
            India's top creators are <br />
            <span className="text-primary">talking about Ostello.</span>
          </h2>
          <p className="text-slate-400 md:mt-8 mt-4 max-w-lg font-medium text-[18px] leading-relaxed">
            From Instagram to YouTube — real creators sharing Ostello because it
            actually works.
          </p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="flex flex-col md:flex-row gap-4 h-auto md:h-[450px]">
          {creators.map((creator, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                animate={{
                  flex: isHovered ? 2 : 1, // Card expands on hover
                  scale: isHovered ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`relative rounded-[32px] min-h-[450px] md:p-8 p-4 bg-gradient-to-br ${creator.bgColor} 
                           cursor-pointer flex flex-col justify-end overflow-hidden border border-white/5
                           ${isHovered ? `shadow-[0_20px_60px_-15px] ${creator.glowColor}` : "shadow-none"}`}
              >
                {/* Platform Badge */}
                <div className="absolute top-8 left-8 flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="text-[10px] font-black uppercase text-white tracking-widest flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${creator.platform === "YouTube" ? "bg-red-500" : "bg-purple-500"}`}
                    />
                    {creator.platform}
                  </span>
                </div>

                {/* Animated Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.2 : 1,
                      backgroundColor: isHovered ? "#7c3aed" : "#ffffff",
                    }}
                    className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-colors`}
                  >
                    <Play
                      className={`${isHovered ? "text-white" : "text-slate-900"} ml-1`}
                      fill="currentColor"
                      size={24}
                    />
                  </motion.div>
                </div>

                {/* Content Area */}
                <div className="relative z-10 space-y-1">
                  <h3 className="text-xl font-black text-white">
                    {creator.name}
                  </h3>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-tight">
                    {creator.handle}
                  </p>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest pb-3">
                    {creator.followers}
                  </p>

                  <motion.p
                    initial={{ opacity: 0.8 }}
                    animate={{ opacity: isHovered ? 1 : 0.6 }}
                    className="text-white/80 text-sm font-medium italic leading-relaxed border-t border-white/10 pt-4"
                  >
                    "{creator.quote}"
                  </motion.p>
                </div>

                {/* Visual texture/glow for hovered card */}
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.15 }}
                    className="absolute inset-0 bg-white"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CreatorLove;
