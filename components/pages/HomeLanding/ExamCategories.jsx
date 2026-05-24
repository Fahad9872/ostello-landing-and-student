import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/router";
import { MdLanguage, MdClose, MdTranslate } from "react-icons/md";

// Assets
import ExamCategories1 from "../../../assets/Pages/Landing/ExamCategories1.png";
import ExamCategories2 from "../../../assets/Pages/Landing/ExamCategories2.png";
import ExamCategories3 from "../../../assets/Pages/Landing/ExamCategories3.png";
import ExamCategories4 from "../../../assets/Pages/Landing/ExamCategories4.png";
import ExamCategories5 from "../../../assets/Pages/Landing/ExamCategories5.png";
import playStoreImage from "../../../assets/Pages/Home/images/playstore.png";
import appStoreImage from "../../../assets/Pages/Home/images/appstore.png";

const ExamCategories = () => {
  const router = useRouter();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const modalRef = useRef(null);

  // Close popup when clicking outside the modal content
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setIsPopupOpen(false);
      }
    };

    if (isPopupOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      // Prevent scrolling when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isPopupOpen]);

  const categories = [
    {
      id: 6,
      title: "English",
      desc: "Spoken-English/IELTS/TOEFL",
      icon: <MdLanguage className="text-white text-3xl" />,
      bgColor: "bg-[#E0F7FA]",
      iconBg: "bg-[#00ACC1]",
      textColor: "text-[#00ACC1]",
      path: "/english", // No path since it opens a popup
    },
    // Adding the new Languages category here

    // {
    //   id: 2,
    //   title: "NEET",
    //   desc: "Class 11,12 & Dropper",
    //   img: ExamCategories1,
    //   bgColor: "bg-[#C6FFD6]",
    //   iconBg: "bg-[#2AAA4D]",
    //   textColor: "text-[#2AAA4D]",
    //   path: "/neet",
    // },
    // {
    //   id: 3,
    //   title: "IIT/JEE",
    //   desc: "Class 11,12 & Dropper",
    //   img: ExamCategories2,
    //   bgColor: "bg-[#E7F1FF]",
    //   iconBg: "bg-[#4898FF]",
    //   textColor: "text-[#4898FF]",
    //   path: "/iit-jee",
    // },
    {
      id: 4,
      title: "School Preparation",
      desc: "Class 9th - 12th",
      img: ExamCategories3,
      bgColor: "bg-[#FFF5E5]",
      iconBg: "bg-[#FABB3A]",
      textColor: "text-[#FABB3A]",
      path: "/academics",
    },
    {
      id: 7,
      title: "Languages",
      desc: "French, German, Spanish, Mandarin",
      icon: <MdTranslate className="text-white bg-[#FF8C00] text-3xl" />,
      bgColor: "bg-[#FFF0E0]", // Very light peach/orange background
      iconBg: "bg-[#FF8C00]", // Deep orange icon circle
      textColor: "text-[#FF8C00]", // Matching text color
      path: "/languages",
    },
    // {
    //   id: 1,
    //   title: "CUET UG",
    //   desc: "Class 12th/Dropper",
    //   img: ExamCategories5,
    //   bgColor: "bg-[#FFEDEE]",
    //   iconBg: "bg-[#E31B25]",
    //   textColor: "text-[#E31B25]",
    //   path: "/cuet",
    // },
    // {
    //   id: 5,
    //   title: "Defence",
    //   desc: "Class 11,12 & Dropper",
    //   img: ExamCategories4,
    //   bgColor: "bg-[#F6EFFF]",
    //   iconBg: "bg-[#7D23E0]",
    //   textColor: "text-[#7D23E0]",
    //   path: "/defence-exams",
    // },
  ];

  const handleAction = (item) => {
    if (item.path) {
      router.push(item.path);
    } else if (item.title === "English") {
      setIsPopupOpen(true);
    }
  };

  return (
    <div className="p-5">
      {/* Header Section */}
      <div className="flex flex-col items-center pb-8">
        <h1 className="font-bold text-3xl md:text-4xl p-4 text-center">
          Select Your Goal
        </h1>
        <p className="font-normal text-lg md:text-xl text-[#787878] text-center max-w-2xl px-4">
          Connect with the right tutor based on your learning goals.
        </p>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:mx-10">
        {categories.map((item) => (
          <div
            key={item.id}
            onClick={() => handleAction(item)}
            className={`flex flex-col items-center text-center p-4 rounded-2xl ${item.bgColor} border border-[#EAECF0] cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 duration-300 min-h-[200px] md:min-h-[230px] justify-center`}
          >
            <div
              className={`${item.iconBg} p-4 rounded-full mb-4 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 shadow-inner`}
            >
              {item.img ? (
                <Image
                  src={item.img}
                  height={40}
                  width={40}
                  className="object-contain"
                  alt={item.title}
                />
              ) : (
                item.icon
              )}
            </div>
            <h3
              className={`font-bold text-lg md:text-xl mb-1 ${item.textColor}`}
            >
              {item.title}
            </h3>
            <p className="text-xs md:text-sm text-[#787878] leading-tight">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Modern English Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop with Blur */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" />

          {/* Modal Content */}
          <div
            ref={modalRef}
            className="bg-white rounded-3xl p-6 md:p-10 max-w-[450px] w-full relative z-10 flex flex-col items-center text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform transition-all animate-in zoom-in-95 duration-300"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <MdClose size={24} className="text-gray-400" />
            </button>

            <div className="bg-[#00ACC1] p-5 rounded-3xl mb-6 rotate-3">
              <MdLanguage className="text-white text-5xl" />
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold mb-3 text-[#101828]">
              Learn English on the{" "}
              <span className="text-[#00ACC1]">Ostello App</span> 📱
            </h2>

            <p className="text-[#667085] text-base md:text-lg mb-8 leading-relaxed">
              Master Spoken English, IELTS & TOEFL with expert mentors. Download
              now to get started!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
              <Image
                width={180}
                height={54}
                className="cursor-pointer hover:scale-105 transition-transform active:scale-95 shadow-md rounded-lg"
                src={playStoreImage.src}
                onClick={() =>
                  window.open(
                    "https://play.google.com/store/apps/details?id=com.ostello.mentors.mentorify",
                    "_blank",
                  )
                }
                alt="Get it on Google Play"
              />
              <Image
                width={180}
                height={54}
                className="cursor-pointer hover:scale-105 transition-transform active:scale-95 shadow-md rounded-lg"
                src={appStoreImage.src}
                onClick={() =>
                  window.open(
                    "https://apps.apple.com/in/app/ostello/id6451157739",
                    "_blank",
                  )
                }
                alt="Download on the App Store"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamCategories;
