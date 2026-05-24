import React, { useState } from "react";
import { Plus, X } from "lucide-react";

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div
      className={`border-2 rounded-[10px] transition-all duration-300 overflow-hidden mb-4 cursor-pointer ${
        isOpen
          ? "border-[#ff4d00] bg-white shadow-lg"
          : "border-light-gray bg-white hover:border-gray-200"
      }`}
      onClick={onClick}
    >
      <div className="p-4 flex justify-between items-center">
        <h3
          className={`text-[18px] font-bold tracking-tight ${isOpen ? "text-[#1A1A1A]" : "text-[#2D2D2D]"}`}
        >
          {question}
        </h3>
        <div
          className={`transition-transform duration-300 ${isOpen ? "rotate-0" : "rotate-0"}`}
        >
          {isOpen ? (
            <X size={20} className="text-[#ff4d00]" strokeWidth={3} />
          ) : (
            <Plus size={20} className="text-[#ff4d00]" strokeWidth={3} />
          )}
        </div>
      </div>

      <div
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[500px] opacity-100 pb-8 px-8" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-gray-500 text-[15px] md:text-[16px] leading-relaxed font-medium max-w-4xl">
          {answer}
        </p>
      </div>
    </div>
  );
};

const UdaanFAQ = () => {
  const [openIndex, setOpenIndex] = useState(1); // Setting index 1 open by default as per image

  const faqData = [
    {
      question: "What is the Udaan Batch exactly?",
      answer:
        "The Udaan Batch is a complete CUET 2026 live course available in three streams — Science, Commerce, and Humanities. It includes live online classes, recorded sessions, mock tests, study notes, and WhatsApp doubt support. The batch runs from November 14, 2025 to May 31, 2026, covering the full CUET exam period.",
    },
    {
      question: "How does the ₹99 trial work?",
      answer: `Click "Book your live trial class for just ₹99" on your preferred batch (Science, Commerce, or Humanities). Pay ₹99, and you'll get access to one live trial class with the educator. If you're satisfied, enroll in the full batch at ₹4,999. If not, no pressure — there's no automatic charge`,
    },
    {
      question: "What is Udaan Pro and should I get it?",
      answer: `Udaan Pro is an upgraded plan available inside each batch. It includes additional features like more 1-on-1 access, priority doubt resolution, and extra test series beyond the standard batch. You can see the Udaan Pro details and compare plans after clicking "Explore" on any batch card.`,
    },
    {
      question: "I study in Hindi medium — is this course for me?",
      answer: `Absolutely. The Udaan Batch is taught in Hinglish — a natural mix of Hindi and English that works for students from both mediums. The educator explains concepts in Hindi when needed and uses English for technical terms. Students from UP, Bihar, MP, and Rajasthan particularly find this comfortable.`,
    },
    {
      question: "The batch started in November — have I missed too much?",
      answer: `No. All classes from November 14, 2025 onwards are recorded and available immediately after enrollment. You can catch up on all past sessions at your own pace while joining the live classes going forward. Most students who join now focus on the last 60 days of intensive prep — which is the most important phase anyway.`,
    },
    {
      question: "What subjects does each stream batch cover?",
      answer: `Science Batch: Physics, Chemistry, Mathematics, Biology, English, GAT. Commerce Batch: Economics, Accountancy, Business Studies, Mathematics, English, GAT. Humanities Batch: History, Political Science, Geography, English, GAT, Sociology. All batches cover English and GAT as core subjects since these are the highest-registered subjects in CUET 2026.`,
    },
    {
      question: "What if I'm targeting DU specifically?",
      answer: `The Udaan Batch is designed with DU (Delhi University) admissions as the primary target, along with BHU, JNU, and AMU. The educator covers the specific subject combinations that DU's most competitive programs require, and mock tests are calibrated to DU cutoff levels. The CUET English and GAT sections are given special attention since DU colleges weigh these heavily.`,
    },
  ];

  return (
    <section className="bg-white md:py-16 py-10 px-6 font-sans">
      <div className="max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-12 mx-auto">
        {/* Header Section */}
        <div className=" lg:col-span-2">
          <div className=" mb-10">
            <span className="bg-[#FFEFE6] text-[#ff4d00] px-4 py-1.5 rounded-[10px] text-[10px] font-[1000] uppercase tracking-widest inline-block mb-8">
              QUESTIONS ANSWERED
            </span>

            <h2
              // style={{ fontFamily: "Syne, sans-serif !important" }}
              className="text-[clamp(36px,3.2vw,62px)] font-[1000] text-[#1A1A1A] tracking-tighter md:leading-[0.85] md:mb-8 leading-[1]"
            >
              About the <span className="text-[#ff4d00]">Udaan Batch</span>
            </h2>
          </div>

          {/* FAQ List */}
          <div className="space-y-2">
            {faqData.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UdaanFAQ;
