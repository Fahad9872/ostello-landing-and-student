"use client";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import Overview from "./Overview";
import CUETCard from "./CUETCard";
import { useRouter } from "next/router";
import { useSearchParams } from "next/navigation";
import {
  CUETUGCoursesPurchaseFAQs,
  examDayGuidelines,
  examStructureSyllabus,
  generalInformation,
  preparationStudyMaterials,
  registrationFees,
  resultsAdmissionProcess,
} from "./faqs";
import imgLoadingpng from "../../../assets/slackLoading.webp";
import cup from "../../../assets/Pages/Cuet/cup.png";
import userTag from "../../../assets/Pages/Cuet/userTag.png";
import monitorMobbile from "../../../assets/Pages/Cuet/monitorMobbile.png";
import discountShape from "../../../assets/Pages/Cuet/discountShape.png";
import profile2User from "../../../assets/Pages/Cuet/profile-2user.png";
import { host } from "utils/constant";
import FAQSection from "./FAQSection";
import axios from "axios";
import { LayoutGrid, Atom, Briefcase, GraduationCap } from "lucide-react";
import { Check } from "lucide-react";
import EverythingInOneBatch from "./EverythingInOneBatch";
import ComparisonSection from "./ComparisonSection";
import StudentResults from "./StudentResults";
import PurchaseProcess from "./PurchaseProcess";
import UdaanFAQ from "./UdaanFAQ";
import FinalCTA from "./FinalCTA";
const CACHE = new Map();
const faqRelation = [
  {
    faq: generalInformation,
  },
  {
    faq: examStructureSyllabus,
  },
  {
    faq: registrationFees,
  },
  {
    faq: preparationStudyMaterials,
  },
  {
    faq: examDayGuidelines,
  },
  {
    faq: resultsAdmissionProcess,
  },
  {
    faq: CUETUGCoursesPurchaseFAQs,
  },
];

const fetchCoursesAndPrices = async (
  selectedStream,
  selectedClass,
  setCourses,
  setIsLoading,
) => {
  const cacheKey = `courses-${selectedStream}-${selectedClass || "all"}`;
  if (CACHE.has(cacheKey)) {
    setCourses(CACHE.get(cacheKey));
    setIsLoading(false);
    return; // ← EARLY RETURN
  }

  setIsLoading(true);
  console.log(selectedClass, selectedStream);
  try {
    console.log(selectedClass, selectedStream);
    const token = window.localStorage.getItem("ACCESS_TOKEN");
    const headers = token
      ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` }
      : { "Content-Type": "application/json" };

    const url =
      selectedStream === "All"
        ? `${host}/onlineCourses/public?skip=0&limit=20&order_by=score&order=DESC&category=competitive_exams&competitive_exam_name=cuet_ug&ostello_listing_status=approved&competitive_domain=college_entrance&course_length=regular`
        : `${host}/onlineCourses/public?skip=0&limit=20&order_by=score&order=DESC&category=competitive_exams&competitive_exam_name=cuet_ug&ostello_listing_status=approved&competitive_domain=college_entrance&course_length=regular&competitive_stream=${selectedStream}${
            selectedClass ? `&competitive_class=${selectedClass}` : ""
          }`;

    const { data } = await axios.get(url, { headers });
    console.log(data);

    CACHE.set(cacheKey, data?.data || []);
    setCourses(data?.data || []);
  } catch (error) {
    console.error("Error fetching courses:", error);
  } finally {
    setIsLoading(false);
  }
};

const CuetClienntSection = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const stream = searchParams.get("stream") || "All";

  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStream, setStream] = useState(stream);
  const [selectedClass, setSelectedClass] = useState("");

  console.log(selectedClass);

  const [activeCategory, setActiveCategory] = useState(0);
  const [faq, setFAQ] = useState(faqRelation[0]?.faq);
  const [openIndex, setOpenIndex] = useState(null);

  const apiUrl = useMemo(() => {
    return selectedStream === "All"
      ? `${host}/onlineCourses/public?skip=0&limit=20&order_by=score&order=DESC&category=competitive_exams&competitive_exam_name=cuet_ug&ostello_listing_status=approved&competitive_domain=college_entrance`
      : `${host}/onlineCourses/public?skip=0&limit=20&order_by=score&order=DESC&category=competitive_exams&competitive_exam_name=cuet_ug&ostello_listing_status=approved&competitive_domain=college_entrance&competitive_stream=${selectedStream}`;
  }, [selectedStream]);

  // Fetch courses when stream changes, debounced for performance
  useEffect(() => {
    const debounce = setTimeout(() => {
      fetchCoursesAndPrices(
        selectedStream,
        selectedClass,
        setCourses,
        setIsLoading,
      );
    }, 300);

    return () => clearTimeout(debounce);
  }, [selectedStream, selectedClass]);

  useEffect(() => {
    setStream(stream);
  }, [stream]);

  const toggleFAQ = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    const stream = selectedStream;
    const classes = selectedClass;
    if (stream) {
      localStorage.setItem("lastStream", stream);
    }
    if (classes) {
      localStorage.setItem("lastClass", classes);
    }
  }, [selectedStream, selectedClass]);

  const classes = [
    { key: "", label: "All Batches" },
    { key: "class_11", label: "Class 11" },
    { key: "class_12", label: "Class 12" },
    { key: "dropper", label: "Dropper" },
  ];

  const streams = [
    { id: "All", label: "All Streams", icon: <LayoutGrid size={16} /> },
    { id: "science", label: "Science", icon: <Atom size={16} /> },
    { id: "commerce", label: "Commerce", icon: <Briefcase size={16} /> },
    {
      id: "humanities",
      label: "Humanities",
      icon: <GraduationCap size={16} />,
    },
  ];

  const handleStreamChange = (newStream) => {
    setStream(newStream);
    // Dynamic URL update
    const url = new URL(window.location);
    url.searchParams.set("stream", newStream);
    window.history.pushState({}, "", url);
  };

  const topFeatures = [
    { title: "Try before you buy", desc: "— ₹99 trial first" },
    { title: "Hinglish medium", desc: "— Hindi + English" },
    { title: "Valid till May 31", desc: "— full exam coverage" },
    { title: "Udaan Pro plans", desc: "inside each batch" },
    {
      title: "Small batches",
      desc: "with 10–15 students per batch",
    },
  ];

  return (
    <div>
      <div className="bg-[#f7f5f0]">
        {/* <div className="border-b border-light-gray mt-10 md:sticky top-[0px] z-50">
          <div className=" md:max-w-[1440px] mx-auto   flex flex-wrap gap-6 text-indigo-600 font-medium text-base bg-white/80 backdrop-blur-md py-3 rounded-lg px-4 sm:px-6 md:px-20">
            {classes.map((single) => (
              <button
                key={single.key}
                className={`hover:underline ${
                  selectedClass === single.key ? "underline" : ""
                }`}
                onClick={() => setSelectedClass(single.key)}
              >
                {single.label}
              </button>
            ))}
          </div>
        </div> */}
        <div className="bg-white border-y border-light-gray py-4 mb-10 overflow-x-auto">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between min-w-[800px]">
            {[
              { n: "3", l: "Live Udaan Batches" },
              { n: "₹99", l: "Trial class to start" },
              { n: "₹4,999", l: "Full batch (was ₹14,400)" },
              { n: "Hinglish", l: "Medium — Hindi + English" },
              { n: "May 31", l: "Access valid till exam day" },
              { n: "4.8★", l: "Educator rating" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 border-r border-gray-200 last:border-0 pr-10"
              >
                <span className="pl-2 text-2xl font-[1000] text-black italic tracking-tighter">
                  {item.n}
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase leading-tight w-20">
                  {item.l}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div
          id="batches-section"
          className=" py-5 pb-0 md:max-w-[1440px] mx-auto"
        >
          <div className="mx-auto px-4 sm:px-6 md:px-20">
            {/* --- Stats Ribbon --- */}

            {/* --- Heading Section --- */}
            <div className="max-w-7xl mx-auto  mb-12">
              <span className="bg-[#FFEFE6] text-[#ff4d00] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                CHOOSE YOUR STREAM
              </span>
              <h2
                // style={{ fontFamily: "Syne, sans-serif !important" }}
                className="text-[clamp(42px,4.2vw,78px)] font-[1000] leading-[1] tracking-tighter mb-8"
              >
                CUET 2026 <span className="text-[#ff4d00]">Udaan Batch</span>
              </h2>
              <p className="text-gray-500 text-[clamp(16px,2.2vw,18px)]  max-w-3xl">
                Three complete live courses — one for each stream. Pick yours,
                book a ₹99 trial, and start learning with a verified educator
                today.
              </p>
            </div>
            <div className="md:p-4">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
                <div className="space-y-1">
                  <h2
                    // style={{ fontFamily: "Syne, sans-serif !important" }}
                    className="text-3xl font-[1000] tracking-tighter text-[#1A1A1A]"
                  >
                    CUET <span className="text-[#ff4d00]">Batches</span>
                  </h2>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Showing {selectedStream} batches
                  </p>
                </div>

                {/* Segmented Control Container */}
                <div className="bg-gray-100 p-1.5 rounded-[20px] flex flex-wrap md:flex-nowrap gap-1 border border-light-gray shadow-inner">
                  {streams.map((stream) => (
                    <button
                      key={stream.id}
                      onClick={() => handleStreamChange(stream.id)}
                      className={`
              flex items-center gap-2 px-6 py-2.5 rounded-[16px] text-sm font-black transition-all duration-300
              ${
                selectedStream === stream.id
                  ? "bg-white text-[#ff4d00] shadow-sm scale-[1.02]"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }
            `}
                    >
                      {stream.icon}
                      {stream.label}
                    </button>
                  ))}
                </div>
              </div>
              {isLoading ? (
                <div className="h-40  flex items-center justify-center bg-white">
                  <Image
                    width="0"
                    height="0"
                    sizes="100vw"
                    src={imgLoadingpng.src}
                    alt="Loader"
                    className="w-16 h-16 animate-spin"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  md:gap-10 gap-3">
                  {courses.map((batch, index) => (
                    <CUETCard key={index} batch={batch} />
                  ))}
                </div>
              )}

              <div className="max-w-7xl mx-auto md:mt-12 mt-5 md:mb-10">
                <div className="bg-white border border-light-gray rounded-[12px] p-8 md:p-10 shadow-sm flex flex-col items-center md:gap-6">
                  {/* Top Row: Responsive grid/flex */}
                  <div className="flex flex-wrap md:justify-center items-center gap-y-4  md:gap-x-12">
                    {topFeatures.map((item, index) => (
                      <React.Fragment key={index}>
                        <div className="flex items-center gap-3">
                          <div className="bg-[#4ADE80] rounded-md p-0.5">
                            <Check
                              size={14}
                              className="text-white stroke-[4]"
                            />
                          </div>
                          <div className="text-[14px] md:text-[16px]">
                            <span className="font-black text-[#1A1A1A] tracking-tight">
                              {item.title}
                            </span>
                            <span className="text-gray-400 font-medium ml-1">
                              {item.desc}
                            </span>
                          </div>
                        </div>

                        {/* Vertical Divider (Hidden on mobile) */}
                        {index < topFeatures.length - 1 && (
                          <div className="hidden md:block h-6 w-[1px] bg-gray-200" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Bottom Row */}
                </div>
              </div>
            </div>
          </div>
        </div>

        <EverythingInOneBatch />
        <ComparisonSection />
        <PurchaseProcess />
        <StudentResults />
        <UdaanFAQ />
        <FinalCTA />
      </div>
    </div>
  );
};

export default CuetClienntSection;
