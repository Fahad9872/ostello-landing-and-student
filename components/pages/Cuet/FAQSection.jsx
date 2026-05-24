import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "What is CUET 2026 and who conducts it?",
    answer:
      "NTA conducts CUET UG for admission to 240+ central, state, deemed and private universities across India.",
  },
  {
    question: "What are the CUET 2026 exam dates?",
    answer: "May 11 to May 31, 2026 in Computer Based Test (CBT) mode.",
  },
  {
    question: "How many students are appearing for CUET 2026?",
    answer:
      "Over 14.92 lakh students have registered — a record high with 1 lakh more than last year.",
  },
  {
    question: "Which subjects can I choose in CUET 2026?",
    answer:
      "Up to 5 subjects — from Languages, Domain-Specific subjects (Science/Commerce/Humanities), and General Aptitude Test (GAT).",
  },
  {
    question: "Why should I take live coaching for CUET instead of self-study?",
    answer:
      "With 14.9 lakh students competing, live 1-on-1 coaching from a verified educator gives you personalized feedback, real-time doubt solving, and exam-specific strategy that recorded videos can't provide.",
  },
  {
    question: "How do I start CUET prep on Ostello?",
    answer:
      "Book a ₹99 trial session with a verified CUET educator on the Ostello app. Pick your subject, choose a teacher, and start within 10 minutes.",
  },
];
export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className=" py-10 md:px-4">
      <h2 className="text-2xl font-semibold text-center mb-6">
        CUET 2026 Preparation FAQs
      </h2>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`rounded-lg overflow-hidden transition-all duration-300 ${
              openIndex === index ? "bg-blue-50" : "bg-blue-50/60"
            }`}
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center text-left p-4 focus:outline-none"
            >
              <span className="font-medium">{faq.question}</span>
              {openIndex === index ? (
                <FaChevronUp className="text-gray-600" />
              ) : (
                <FaChevronDown className="text-gray-600" />
              )}
            </button>

            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                openIndex === index ? "max-h-40 p-4 pt-0" : "max-h-0 p-0"
              }`}
            >
              <p className="text-gray-700 text-sm leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
