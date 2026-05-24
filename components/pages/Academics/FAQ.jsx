import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

const FAQ = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const faqs = [
    {
      category: "PROCESS",
      tagColor: "text-blue-600 bg-blue-50",
      question: "What exactly is the ₹99 trial — no catch?",
      answer:
        "No catch. ₹99 is one full 40-minute live 1:1 session with the tutor you chose. After the trial, choose a monthly plan — or walk away. No auto-renewals, no hidden fees. 100% refund if the session doesn't happen.",
    },
    {
      category: "PROCESS",
      tagColor: "text-blue-600 bg-blue-50",
      question: "What if my child doesn't like the tutor?",
      answer:
        "We understand that chemistry matters. If the first session isn't a perfect match, we'll help you find another tutor for free or refund your trial fee. You're never locked in.",
    },
    {
      category: "PRICING",
      tagColor: "text-orange-600 bg-orange-50",
      question: "What do monthly plans cost after the trial?",
      answer:
        "Monthly plans are flexible and based on the number of sessions per week. Prices typically range from ₹160 to ₹250 per session depending on the duration and subject complexity.",
    },
    {
      category: "PROCESS",
      tagColor: "text-blue-600 bg-blue-50",
      question: "Which classes, subjects, and boards are covered?",
      answer:
        "We cover Class 9-12 across Physics, Chemistry, Biology, and Mathematics. We support all major boards including CBSE, ICSE/ISC, IB, and IGCSE.",
    },
    {
      category: "SAFETY",
      tagColor: "text-emerald-600 bg-emerald-50",
      question: "How are tutors verified? Is it safe?",
      answer:
        "Safety is our priority. Every tutor undergoes a rigorous 3-step verification: ID & background checks, qualification verification, and a mandatory teaching evaluation session.",
    },
    {
      category: "TECH",
      tagColor: "text-purple-600 bg-purple-50",
      question: "What device does my child need?",
      answer:
        "Our app works seamlessly on Android and iOS tablets and smartphones. For the best experience, a stable internet connection and a pair of headphones are recommended.",
    },
    {
      category: "PROCESS",
      tagColor: "text-blue-600 bg-blue-50",
      question: "Can parents sit in on sessions?",
      answer:
        "Absolutely! We encourage transparency. You can observe the session or review the personalized recap notes and performance tracking inside the parent dashboard.",
    },
  ];

  return (
    <section className="bg-white py-12 md:py-20 px-4 md:px-6 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* --- HEADER --- */}
        <div className="text-center mb-10 md:mb-16">
          <p className="text-primary text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] mb-3 md:mb-4">
            FAQ
          </p>
          <h2 className="text-[25px] md:text-6xl font-black text-[#1A1A1A] font-serif tracking-tight leading-tight">
            Questions parents always ask
          </h2>
        </div>

        {/* --- ACCORDION LIST --- */}
        <div className="space-y-3 md:space-y-4">
          {faqs.map((faq, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <motion.div
                key={index}
                initial={false}
                animate={{
                  borderColor: isExpanded ? "#7f56d9" : "#F0F0F0",
                }}
                className={`border-2 rounded-[20px] md:rounded-[24px] overflow-hidden transition-all duration-300 ${
                  isExpanded ? "shadow-xl shadow-purple-50/40" : "shadow-sm"
                }`}
              >
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  className="w-full p-4 md:p-6 flex items-start md:items-center justify-between gap-3 md:gap-6 text-left"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                    <span
                      className={`inline-block w-fit text-[9px] md:text-[10px] font-black px-2 md:px-2.5 py-0.5 md:py-1 rounded-lg uppercase tracking-wider ${faq.tagColor}`}
                    >
                      {faq.category}
                    </span>
                    <h3
                      className={`text-[15px] md:text-[17px] font-black tracking-tight leading-snug ${
                        isExpanded ? "text-slate-900" : "text-slate-700"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isExpanded
                        ? "bg-[#7f56d9] text-white"
                        : "bg-slate-50 text-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {isExpanded ? (
                      <X size={14} className="md:w-4 md:h-4" strokeWidth={3} />
                    ) : (
                      <Plus
                        size={14}
                        className="md:w-4 md:h-4"
                        strokeWidth={3}
                      />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      {/* Responsive Margin: ml-0 on mobile, ml-20 on desktop to align with text after badge */}
                      <div className="px-4 md:px-6 pb-6 md:pb-8 md:ml-20 max-w-2xl">
                        <p className="text-[13px] md:text-[15px] leading-relaxed text-gray-500 font-medium">
                          <strong className="text-slate-900 font-black">
                            No catch.
                          </strong>{" "}
                          {faq.answer.replace("No catch. ", "")}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
