import React, { useState, useEffect } from "react";
import { Clock, Check, Play } from "lucide-react";

const CourseSidebar = ({
  singleOnlineCourse,
  onTrialPurchase,
  onContinue,
  isEnrolled,
}) => {
  const [timeLeft, setTimeLeft] = useState({
    days: "61",
    hrs: "10",
    min: "57",
    sec: "03",
  });

  useEffect(() => {
    const targetDate = new Date("2026-05-12T00:00:00");

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24))
          .toString()
          .padStart(2, "0"),
        hrs: Math.floor((difference / (1000 * 60 * 60)) % 24)
          .toString()
          .padStart(2, "0"),
        min: Math.floor((difference / 1000 / 60) % 60)
          .toString()
          .padStart(2, "0"),
        sec: Math.floor((difference / 1000) % 60)
          .toString()
          .padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const features = [
    "300+ hours of live + recorded classes",
    "Weekly NTA-pattern mock tests & PYQs",
    "Curated subject-wise study notes",
    "WhatsApp doubt support (2-hr response)",
    "Hinglish medium — Hindi + English",
    "Access to all past recorded sessions",
    "Full access until May 31, 2026",
  ];

  let imageUrl = singleOnlineCourse?.image?.url;
  let display_videos = singleOnlineCourse?.display_videos || [];
  const isVideoPresent = display_videos.length > 0;

  let originalPrice = singleOnlineCourse?.one_time_pricing_details?.gross_price;
  let discountPercentage =
    singleOnlineCourse?.one_time_pricing_details?.discount_percentage;

  return (
    <div className="bg-white rounded-[12px] overflow-hidden shadow-[0_20px_50px_rgba(37,99,235,0.1)] border border-light-gray max-w-[400px]">
      {/* Video Thumbnail Section */}
      {isVideoPresent ? (
        <video
          className="w-full h-[250px] object-cover rounded-lg"
          src={display_videos[0]?.url}
          poster={imageUrl}
          controls
          playsInline
          muted
          loop
        >
          <source src={display_videos[0]?.url} type="video/mp4" />
        </video>
      ) : (
        <img
          src={imageUrl}
          alt={`${singleOnlineCourse?.name} online course on Ostello`}
          className="w-full h-[250px] object-cover rounded-lg"
        />
      )}

      <div className="p-5">
        {/* Meta Badges */}
        <div className="flex gap-2 mb-4">
          {["Hinglish", "Commerce", "Live + Recorded"].map((tag) => (
            <span
              key={tag}
              className="bg-[#f1f5f9] text-[#64748b] text-[11px] font-bold px-4 py-2 rounded-full border border-gray-200/50"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-black text-[22px] text-[#1e293b] leading-tight mb-4">
          {singleOnlineCourse?.name}
        </h3>

        {/* Dynamic Countdown Box */}
        <div className="bg-[#eff6ff] rounded-2xl p-4 mb-4 border border-blue-100/50">
          <div className="text-[10px] font-black text-[#2563eb] flex items-center gap-2 mb-4 uppercase tracking-widest">
            <Clock size={14} strokeWidth={3} /> Time left to CUET
          </div>
          <div className="flex gap-3 items-center px-2">
            <div className="text-center">
              <div className="bg-white rounded-xl w-12 h-12 p-2 shadow-sm border border-blue-50">
                <span className="text-md font-black text-[#1e293b]">
                  {timeLeft.days}
                </span>
                <p className="text-[10px] font-bold text-[#64748b] uppercase my-1">
                  Days
                </p>
              </div>
            </div>
            <span className="text-md font-black text-blue-200 mb-6">:</span>
            <div className="text-center">
              <div className="bg-white rounded-xl w-12 h-12 p-2 shadow-sm border border-blue-50">
                <span className="text-md font-black text-[#1e293b]">
                  {timeLeft.hrs}
                </span>
                <p className="text-[10px] font-bold text-[#64748b] uppercase my-1">
                  Hrs
                </p>
              </div>
            </div>
            <span className="text-md font-black text-blue-200 mb-6">:</span>
            <div className="text-center">
              <div className="bg-white rounded-xl w-12 h-12 p-2 shadow-sm border border-blue-50">
                <span className="text-md font-black text-[#1e293b]">
                  {timeLeft.min}
                </span>
                <p className="text-[10px] font-bold text-[#64748b] uppercase my-1">
                  Min
                </p>
              </div>
            </div>
            <span className="text-md font-black text-blue-200 mb-6">:</span>
            <div className="text-center">
              <div className="bg-white rounded-xl w-12 h-12 p-2 shadow-sm border border-blue-50">
                <span className="text-md font-black text-[#1e293b]">
                  {timeLeft.sec}
                </span>
                <p className="text-[10px] font-bold text-[#64748b] uppercase my-1">
                  Sec
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-4">
          <div className="flex items-center gap-3">
            <span className="text-[32px] font-black text-[#1e293b]">
              ₹
              {Math.floor(
                originalPrice - (originalPrice * discountPercentage) / 100,
              )}
            </span>
            <span className="text-gray-400 line-through text-lg font-medium">
              ₹{Math.floor(originalPrice)}
            </span>
            <span className="bg-[#dcfce7] text-[#15803d] text-[12px] font-black px-2.5 py-1 rounded-md">
              {Math.floor(discountPercentage)}% OFF
            </span>
          </div>
          <p className="text-[#64748b] text-sm font-medium mt-1">
            Access valid till May 31, 2026
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-4 mb-4">
          <button
            onClick={onContinue}
            disabled={isEnrolled}
            className="w-full bg-[#1e293b] text-white font-black py-4 rounded-2xl text-lg hover:bg-[#0f172a] transition-all shadow-xl shadow-slate-200"
          >
            Buy Course — ₹
            {Math.floor(
              originalPrice - (originalPrice * discountPercentage) / 100,
            )}
          </button>
          <button
            onClick={onTrialPurchase}
            disabled={isEnrolled}
            className="w-full border-2 border-[#2563eb] text-[#2563eb] font-black py-4 rounded-2xl text-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
          >
            🚀 Book Trial Class for ₹99
          </button>
        </div>

        {/* Feature List */}
        <div className="border-t border-light-gray pt-4">
          <h4 className="text-[11px] font-black uppercase text-[#94a3b8] mb-6 tracking-widest">
            This batch includes
          </h4>
          <ul className="space-y-4">
            {singleOnlineCourse?.ordered_features?.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="mt-1 bg-[#dcfce7] rounded-full p-0.5 shrink-0">
                  <Check size={12} className="text-[#15803d]" strokeWidth={4} />
                </div>
                <span className="text-[15px] font-semibold text-[#475569] leading-tight">
                  {item?.feature_name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CourseSidebar;
