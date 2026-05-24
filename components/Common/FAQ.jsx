import { useState } from "react";

const FAQ = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl ">
      <h2 className="text-2xl font-bold mb-2">Frequently Asked Questions</h2>
      <div className="">
        {faqs?.map((faq, index) => (
          <div
            key={index}
            className={`border-2 border-[#F6EEFF] ${
              index !== faqs.length - 1 ? "border-b-0" : ""
            }`}
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full bg-[#FCF9FF] text-left p-4 flex justify-between items-center rounded-xl font-semibold"
            >
              <span>{faq.question}</span>
              <span>{openIndex === index ? "\u25B2" : "\u25BC"}</span>
            </button>
            {openIndex === index && (
              <div className="p-4 bg-white border-t-2 border-[#F6EEFF]">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
