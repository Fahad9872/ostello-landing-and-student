import { useState } from 'react';



const CourseFAQ = ({faqs}) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl">
      <div className="space-y-4">
        {faqs?.map((faq, index) => (
          <div key={index} className=" border-2 border-[#F6EEFF] rounded-xl">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full bg-[#FCF9FF] text-left p-4 flex justify-between items-center rounded-xl font-semibold"
            >
              <span>{faq.question}</span>
              <span>{openIndex === index ? '\u25B2' : '\u25BC'}</span>
            </button>
            {openIndex === index && (
              <div className="p-4 bg-[#FCF9FF]">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CourseFAQ;