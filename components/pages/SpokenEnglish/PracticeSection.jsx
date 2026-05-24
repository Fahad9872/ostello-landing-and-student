import React from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  BrainCircuit,
  UserX,
  UserRoundSearch,
  Lightbulb,
} from "lucide-react";

const PracticeSection = () => {
  const painPoints = [
    {
      icon: <MessageCircle className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
      text: "You hesitate while speaking",
    },
    {
      icon: <BrainCircuit className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
      text: "You translate in your mind",
    },
    {
      icon: <UserX className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
      text: "You avoid conversations",
    },
    {
      icon: (
        <UserRoundSearch className="w-8 h-8 md:w-10 md:h-10 text-primary" />
      ),
      text: "You feel judged",
    },
  ];

  return (
    <section className="px-6 bg-white overflow-hidden font-sans">
      <div className="">
        {/* Header Section */}
        <div className="text-center md:mb-8 mb-5">
          <h2 className="text-[20px] md:text-[40px] font-semibold text-[#1A1A1A] leading-[1.1] tracking-tight">
            You understand English... <br className="md:hidden block" />
            <span className="text-slate-800">but can't speak?</span>
          </h2>
        </div>

        {/* Responsive Grid: 2 columns mobile -> 4 columns desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10 mb-4 max-w-6xl mx-auto">
          {painPoints.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-primary/10 rounded-[20px] p-5 md:px-8 md:py-6 flex flex-col items-center text-center  shadow-sm"
            >
              <div className="md:mb-4 mb-4 flex items-center justify-center  p-2 md:p-4 bg-white rounded-xl shadow-sm">
                {item.icon}
              </div>
              <p className="text-[#1A1A1A] md:text-sm text-xs  font-medium leading-tight max-w-[170px] md:max-w-none">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Insight Banner */}
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="  py-2 flex items-start md:items-center justify-center gap-5 mb-3"
        >
          <div className="bg-yellow-100 p-3 rounded-[20px]">
            <Lightbulb className="text-yellow-600 md:w-6 md:h-6 h-3 w-3  fill-yellow-600" />
          </div>
          <p className="text-md md:text-sm font-medium text-slate-700 text-center leading-tight">
            This is not a knowledge problem. It's a
            <span className="text-[#5D29D6] ml-2 block md:inline-block">
              practice problem.
            </span>
          </p>
        </motion.div> */}
      </div>
    </section>
  );
};

export default PracticeSection;
