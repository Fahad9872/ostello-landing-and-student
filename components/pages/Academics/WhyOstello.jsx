import React from "react";
import { motion } from "framer-motion";
// Using Lucide-React for a clean, professional look
import {
  Timer,
  Heart,
  Target,
  FileText,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const WhyOstello = () => {
  const features = [
    {
      id: 1,
      icon: <Timer className="text-primary" size={28} />,
      title: "40 minutes — not 20",
      description:
        "Most competitors give 15–25 min for ₹300. Ostello gives 40 full focused minutes for ₹160–₹250.",
      isSpecial: true,
    },
    {
      id: 2,
      icon: <Heart className="text-red-500" size={28} />,
      title: "Try before you commit",
      description:
        "Watch intro, read reviews, like the tutor — then decide. ₹99 trial means zero risk. No auto-renewals.",
    },
    {
      id: 3,
      icon: <Target className="text-blue-500" size={28} />,
      title: "100% live, 1-on-1",
      description:
        "Not recorded. Not group. Every session is a real conversation — your child gets the tutor's full attention.",
    },
    {
      id: 4,
      icon: <FileText className="text-orange-500" size={28} />,
      title: "Session notes after every class",
      description:
        "The tutor sends a personalised recap after every session. Parents can track progress without sitting in.",
    },
    {
      id: 5,
      icon: <ShieldCheck className="text-green-500" size={28} />,
      title: "Verified educators only",
      description:
        "ID verification + qualification check + test teaching evaluation. Only tutors who pass all three get listed.",
    },
    {
      id: 6,
      icon: <Smartphone className="text-purple-500" size={28} />,
      title: "Everything in one app",
      description:
        "Browse, book, attend live, receive notes — all inside Ostello on Android or iOS. No Zoom, no Google Meet.",
    },
  ];

  return (
    <section className="bg-white md:py-10 py-5 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* --- HEADER --- */}
        <div className="mb-16">
          <p className="text-primary text-[11px] font-black uppercase tracking-[0.2em] mb-4">
            Why Ostello
          </p>
          <h2 className="text-[35px] md:text-[60px] leading-[1] font-black text-[#1A1A1A] max-w-3xl">
            Private tutoring, the way it should actually work
          </h2>
        </div>

        {/* --- GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              whileHover={{ y: -5 }}
              className={`rounded-[32px] p-10 flex flex-col h-full border ${
                feature.isSpecial
                  ? "bg-primary/10 border-primary/20"
                  : "bg-[#F8F9FB] border-[#F0F0F0]"
              } transition-all duration-300`}
            >
              {/* Icon Container */}
              <div className="mb-8">{feature.icon}</div>

              {/* Title & Description */}
              <h3 className="text-xl font-black text-[#1A1A1A] mb-4 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-gray/70 mb-8">
                {feature.description}
              </p>

              {/* Special Case: Comparison Progress Bars */}
              {feature.isSpecial && (
                <div className="mt-auto space-y-4 pt-4 border-t border-orange-100">
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] font-bold text-gray-400 w-12 uppercase">
                      Ostello
                    </span>
                    <div className="flex-1 bg-gray-200 h-[3px] rounded-full overflow-hidden relative">
                      <div className="absolute top-0 left-0 w-full h-full bg-primary" />
                    </div>
                    <span className="text-[11px] font-black text-[#1A1A1A]">
                      40 min
                    </span>
                  </div>
                  <div className="flex items-center gap-4 ">
                    <span className="text-[11px] font-bold text-gray-400 w-12 uppercase">
                      Others
                    </span>
                    <div className="flex-1 bg-gray-100 h-[3px] rounded-full overflow-hidden relative">
                      <div className="absolute top-0 left-0 w-[50%] h-full bg-white" />
                    </div>
                    <span className="text-[11px] font-bold text-gray-400 leading-tight">
                      ~20 min
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyOstello;
