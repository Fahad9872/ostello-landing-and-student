import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "918595262946";
const PRE_FILLED_MESSAGE = "Hello! I had a query regarding the course";

const getWhatsAppLink = () => {
  const encodedMessage = encodeURIComponent(PRE_FILLED_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
};

const EXCLUDED_PATHS = [
  "/admin",
  "/settings",
  "/caller-dashboard",
  "/english",
  "/payment/english",
  "/academics",
  "/student",
];

const WhatsAppFloatButton = () => {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  // Hide button on excluded pages
  useEffect(() => {
    const isExcluded = EXCLUDED_PATHS.some((path) =>
      router.pathname.startsWith(path),
    );
    setIsVisible(!isExcluded);
  }, [router.pathname]);

  if (!isVisible) return null;

  const handleClick = () => {
    window.open(getWhatsAppLink(), "_blank");
  };

  return (
    <div
      onClick={handleClick}
      className="fixed md:bottom-6 bottom-[10%] md:right-6 right-2 z-50 cursor-pointer flex items-center space-x-3 md:space-x-4"
    >
      {/* Info bubbles (text + number) */}
      <div className="flex flex-col items-center  text-right">
        {/* White number bubble */}
        <div className="bg-primary text-white text-[12px] md:text-[18px] font-medium rounded-md px-3 py-1 shadow-md">
          For admission enquiry
        </div>
        <div className="bg-white  font-semibold text-[12px] md:text-[18px] border border-gray/20 rounded-md px-3 py-1.5 shadow-md whitespace-nowrap flex items-center gap-2 text-[#128c7e]">
          <FaWhatsapp className="" /> Whatsapp
        </div>

        {/* Red text bubble */}
      </div>

      {/* Floating WhatsApp button */}
      {/* <div
        className="bg-red-500 hover:bg-red-600 text-white rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="text-3xl md:text-4xl" />
      </div> */}
    </div>
  );
};

export default WhatsAppFloatButton;
