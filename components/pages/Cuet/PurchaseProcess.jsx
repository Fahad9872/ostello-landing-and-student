import React from "react";

const StepCard = ({ number, title, desc }) => (
  <div className="bg-[#F6F4EB] rounded-[20px] p-5 text-center flex flex-col items-center relative h-full border border-light-gray shadow-sm">
    {/* Step Number Circle */}
    <div className="w-16 h-16 bg-[#ff4d00] rounded-full flex items-center justify-center text-white text-2xl font-[1000] shadow-xl shadow-orange-200 mb-10 relative z-10">
      {number}
    </div>

    <h3 className="text-2xl font-[1000] text-[#1A1A1A] mb-4 tracking-tighter">
      {title}
    </h3>

    <p className="text-[#6B6B6B] text-[15px] leading-relaxed font-medium max-w-[200px]">
      {desc}
    </p>
  </div>
);

const PurchaseProcess = () => {
  const steps = [
    {
      number: 1,
      title: "Pick Your Stream",
      desc: "Science, Commerce, or Humanities — choose the Udaan Batch that matches your CUET subjects.",
    },
    {
      number: 2,
      title: "Book ₹99 Trial",
      desc: "Attend one live trial class with the educator. See the teaching quality before committing to ₹4,999.",
    },
    {
      number: 3,
      title: "Enroll in Full Batch",
      desc: "Happy with the trial? Enroll in the full Udaan Batch for ₹4,999 — or upgrade to Udaan Pro for more features.",
    },
    {
      number: 4,
      title: "Attend & Crack CUET",
      desc: "Attend live classes, take mock tests weekly, clear doubts on WhatsApp, and walk into the exam confident.",
    },
  ];

  return (
    <section className="bg-white md:py-16 py-10 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="md:mb-10  mb-10">
          <span className="bg-[#FFEFE6] text-[#ff4d00] px-4 py-1.5 rounded-full text-[10px] font-[1000] uppercase tracking-widest inline-block mb-8">
            SIMPLE PROCESS
          </span>

          <h2
            // style={{ fontFamily: "Syne, sans-serif !important" }}
            className="text-[clamp(36px,3.2vw,62px)] font-[1000] text-[#1A1A1A] tracking-tighter  md:leading-[0.85] leading-[1] mb-2"
          >
            From ₹99 trial to <span className="text-[#ff4d00]">full batch</span>{" "}
            in 4 steps
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Dashed Connector Line - Visible only on Desktop (lg) */}
          {/* <div className="hidden lg:block absolute top-[4.5rem] left-0 w-full h-[2px] border-t-4 border-dashed border-[#ff4d00]/30 z-0" /> */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <StepCard
                key={i}
                number={step.number}
                title={step.title}
                desc={step.desc}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PurchaseProcess;
