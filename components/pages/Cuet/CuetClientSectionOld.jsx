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
  ];

  return (
    <div>
      <div className="">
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
              { n: "₹5,999", l: "Full batch (was ₹14,400)" },
              { n: "Hinglish", l: "Medium — Hindi + English" },
              { n: "May 31", l: "Access valid till exam day" },
              { n: "4.8★", l: "Educator rating" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 border-r border-gray-200 last:border-0 pr-8"
              >
                <span className="text-2xl font-[1000] text-black italic tracking-tighter">
                  {item.n}
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase leading-tight w-20">
                  {item.l}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white py-5 md:max-w-[1440px] mx-auto">
          <div className="mx-auto px-4 sm:px-6 md:px-20">
            {/* --- Stats Ribbon --- */}

            {/* --- Heading Section --- */}
            <div className="max-w-7xl mx-auto px-6 mb-12">
              <span className="bg-[#FFEFE6] text-[#ff4d00] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                CHOOSE YOUR STREAM
              </span>
              <h2 className="text-5xl md:text-6xl font-[1000] tracking-tighter mb-4">
                CUET 2026 <span className="text-[#ff4d00]">Udaan Batch</span>
              </h2>
              <p className="text-gray-500 font-medium max-w-xl">
                Three complete live courses — one for each stream. Pick yours,
                book a ₹99 trial, and start learning with a verified educator
                today.
              </p>
            </div>
            <div className="md:p-4">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
                <div className="space-y-1">
                  <h2 className="text-3xl font-[1000] tracking-tighter text-[#1A1A1A]">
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

              <div className="max-w-7xl mx-auto mt-12 mb-20">
                <div className="bg-white border border-light-gray rounded-[12px] p-8 md:p-10 shadow-sm flex flex-col items-center gap-6">
                  {/* Top Row: Responsive grid/flex */}
                  <div className="flex flex-wrap justify-center items-center gap-y-4 gap-x-8 md:gap-x-12">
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
                  <div className="flex items-center gap-3">
                    <div className="bg-[#4ADE80] rounded-md p-0.5">
                      <Check size={14} className="text-white stroke-[4]" />
                    </div>
                    <p className="text-[14px] md:text-[16px]">
                      <span className="font-black text-[#1A1A1A] tracking-tight">
                        Udaan Pro plans
                      </span>
                      <span className="text-gray-400 font-medium ml-1">
                        inside each batch
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* <Overview /> */}

            {/* About */}
            {/* <div className="bg-gray-50 md:py-6 py-3">
              <h1 className="text-[24px] font-bold text-gray-900 mb-4">
                About CUET Online Coaching 2026 for UG Courses
              </h1>

              <div className="text-[#535862] text-[16px] leading-relaxed">
                CUET Online Coaching 2026 plays a crucial role in helping
                candidates excel in the national-level entrance exam. Success in
                the CUET examination requires consistent study, expert guidance,
                and structured preparation. With CUET Coaching 2026, aspirants
                receive regular revisions and professional mentorship from
                subject matter experts, ensuring a thorough understanding of key
                concepts. Ostello, one of India's leading platforms for CUET
                Online Coaching 2026, provides top-notch educators,
                comprehensive study materials, and strategic test preparation.
                Our program is designed to equip students with the skills and
                confidence needed to secure admission to their dream university.
              </div>
            </div> */}

            {/* Quote Section */}
            {/* <div className="bg-gray-50 md:py-6 py-3">
              <blockquote className="border-l-4 border-[#6941C6] pl-4 italic text-gray-600 mb-6 md:text-[24px] text-[20px]">
                "Education is the key to unlocking the world, and CUET is the
                door that leads you to limitless <br /> opportunities."
              </blockquote>
            </div> */}

            {/*Benefits  */}
            {/* <div>
              <h1 className="text-[24px] font-bold text-gray-900 mb-4">
                Benefits of CUET UG Online Live Classes and Study Kit
              </h1>

              <ol className=" space-y-2 px-6 ">
                <li>
                  <strong>Comprehensive Study Materials</strong> – Ostello
                  provides live classes, mock tests, sample papers, and previous
                  years' question papers in one place, saving time and effort.
                </li>
                <li>
                  <strong>Cost & Time Efficiency</strong> – Candidates can skip
                  traveling to coaching centers, reducing expenses and making
                  learning more convenient.
                </li>
                <li>
                  <strong>24/7 Accessibility</strong> – Study materials are
                  available anytime, allowing students to design flexible study
                  schedules.
                </li>
                <li>
                  <strong>Doubt Clearance</strong> – Experienced teachers are
                  available across social media platforms to resolve students'
                  queries.
                </li>
                <li>
                  <strong>Recorded Lectures</strong> – Missed live classes? No
                  worries! Students can revisit important topics through
                  recorded sessions.
                </li>
                <li>
                  <strong>Instant Query Resolution</strong> – An in-app live
                  chat and community forum provide 24/7 support for doubt
                  resolution.
                </li>
                <li>
                  <strong>Expert Mentorship</strong> – Specialists offer
                  structured guidance, helping students identify strengths and
                  weaknesses for targeted CUET 2026 preparation.
                </li>
                <li>
                  <strong>Flexible Learning</strong> – No fixed schedules!
                  Students can study at their own pace, anytime and anywhere.
                </li>
              </ol>
            </div> */}

            {/* CUET Exam Details 2026 */}

            {/* <div className="p-6  px-0">
              <h1 className="text-2xl font-bold mb-4">
                CUET Exam Details 2026
              </h1>
              <div className="mb-4 text-gray-700">
                If one chooses to study on their own, they could miss out on
                current and first-hand information. As a result, CUET Online
                tutoring is occasionally required. It is also important where
                the CUET Online Coaching 2026 is obtained, as this determines
                the ultimate examination rank. All applicants in India can
                benefit from CUET's single platform and equal opportunity. Let
                us first define the CUET exam.
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>
                  The National Testing Agency will administer the CUET 2026 exam
                  online from May 11 to May 31, 2026.
                </li>
                <li>
                  Candidates have to be ready to access the CUET 2026
                  application forms, which are expected to be provided by NTA in
                  February 2026, via the official CUET 2026 website -
                  cuet.nta.nic.in.
                </li>
                <li>
                  The Common University Entrance Test (CUET) is a national-level
                  entrance exam. The NTA administers this entrance exam for
                  admission to UG courses at all of India's central institutions
                  and other participating universities.
                </li>
                <li>
                  CUET UG is offered in 13 media in over 300 places throughout
                  India.
                </li>
                <li>
                  Students who have passed the class 12th/equivalent test or are
                  scheduled to take it in 2026, regardless of their age, are
                  eligible to take the CUET 2026 exam.
                </li>
                <li>
                  The CUET is administered online. The length of the CUET exam
                  is determined by the subjects selected by the candidate.
                </li>
              </ul>
            </div> */}

            {/* CUET Online Coaching Classes 2026 Science */}
            <div className="bg-gray-50 md:py-6 py-3">
              <h1 className="text-[24px] font-bold text-gray-900 mb-4">
                CUET Online Coaching Classes 2026 Science
              </h1>

              <div className="text-[#535862] text-[16px] leading-relaxed">
                <div>
                  Science students appearing for the CUET exam can choose from
                  subjects like Mathematics, Physics, Chemistry, Biology,
                  Biological Sciences, Biotechnology, Biochemistry, Computer
                  Science/Informatics, Environmental Studies, and Engineering
                  Graphics. A science stream student can select up to ten
                  subjects across the three sections of the CUET exam. Our CUET
                  Online Coaching Classes 2026 for Science provide comprehensive
                  coverage of the CUET Science syllabus, along with expert
                  guidance and essential exam strategies in Hindi. Led by
                  experienced faculty members specializing in science subjects,
                  this coaching program ensures a structured and effective
                  preparation approach tailored to CUET exam requirements.{" "}
                </div>
              </div>
            </div>

            {/* CUET Online Coaching 2026 for Commerce  */}
            <div className="bg-gray-50 md:py-6 py-3">
              <h1 className="text-[24px] font-bold text-gray-900 mb-4">
                CUET Online Coaching 2026 for Commerce {" "}
              </h1>

              <div className="text-[#535862] text-[16px] leading-relaxed">
                <div>
                  Ostello’s CUET Online Coaching for Commerce is a leading
                  platform for top-notch CUET 2026 preparation, offering
                  expert-led sessions, high-quality study materials, and a
                  carefully curated test series based on the latest exam trends.
                  We are dedicated to providing students with the best online
                  coaching experience, ensuring access to exam-level resources
                  that enhance learning and boost confidence. Our faculty
                  comprises highly qualified professionals who are pioneers in
                  their respective fields, guiding students with in-depth
                  expertise and effective strategies to excel in the CUET exam.
                  With Ostello, you get the perfect blend of structured learning
                  and expert mentorship to achieve your dream score.{" "}
                </div>
              </div>
            </div>

            {/* CUET Online Classes 2026 Humanities/Arts */}
            <div className="bg-gray-50 md:py-6 py-3">
              <h1 className="text-[24px] font-bold text-gray-900 mb-4">
                CUET Online Classes 2026 Humanities/Arts{" "}
              </h1>

              <div className="text-[#535862] text-[16px] leading-relaxed">
                <div>
                  With over 30 disciplines in the CUET exam, Humanities and Arts
                  aspirants often face confusion about selecting the right
                  subjects for admission into their desired courses and
                  universities. The CUET Humanities/Arts program offers a choice
                  of 33 languages, allowing students to take exams in any of
                  them. If you are passionate about pursuing a career in the
                  arts, enrolling in CUET Online Coaching 2026 for
                  Humanities/Arts can significantly enhance your performance in
                  the entrance test. With expert guidance and structured
                  preparation, you can maximize your score and secure admission
                  to your dream college. Many students attempt to prepare
                  independently, unaware of the immense benefits of CUET online
                  coaching, which provides strategic learning, expert
                  mentorship, and exam-focused preparation to ensure
                  success.{" "}
                </div>
              </div>
            </div>

            {/* CUET Online Classes 2026 Humanities/Arts */}
            <div className="bg-gray-50 md:py-6 py-3">
              <h1 className="text-[24px] font-bold text-gray-900 mb-4">
                Why Choose Ostello for CUET Preparation?
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {/* Goal-Based Learning Approach */}
                <div className="flex flex-col items-center text-center p-4 px-2 h-60 rounded-xl border-2 border-[#EAECF0] ">
                  <div className="bg-[#DBEAFE] p-5 rounded-full mb-6">
                    <Image
                      src={cup}
                      height={28}
                      width={28}
                      alt="Goal-Based Learning"
                    />
                  </div>
                  <h3 className="font-bold text-base mb-2">
                    Goal-Based Learning Approach
                  </h3>
                  <p className="text-xs text-gray-600">
                    Personalized plans + short videos = efficient target scores.
                  </p>
                </div>

                {/* Expert-Led Courses */}
                <div className="flex flex-col items-center text-center p-4 px-2 h-60 rounded-xl border-2 border-[#EAECF0] ">
                  <div className="bg-[#FDE9ED] p-5 rounded-full mb-6">
                    <Image
                      src={userTag}
                      height={28}
                      width={28}
                      alt="Expert-Led Courses"
                    />
                  </div>
                  <h3 className="font-bold text-base mb-2">
                    Expert-Led Courses
                  </h3>
                  <p className="text-xs text-gray-600">
                    Top educators + structured courses for CUET Science,
                    Commerce, Arts.
                  </p>
                </div>

                {/* Smart Learning Tools */}
                <div className="flex flex-col items-center text-center p-4 px-2 h-60 rounded-xl border-2 border-[#EAECF0] ">
                  <div className="bg-purple-50 p-5 rounded-full mb-6">
                    <Image
                      src={monitorMobbile}
                      height={28}
                      width={28}
                      alt="Smart Learning Tools"
                    />
                  </div>
                  <h3 className="font-bold text-base mb-2">
                    Smart Learning Tools
                  </h3>
                  <p className="text-xs text-gray-600">
                    AI recommendations, practice tests, and analytics for better
                    learning.
                  </p>
                </div>

                {/* Affordable and Flexible Plans */}
                <div className="flex flex-col items-center text-center p-4 px-2 h-60 rounded-xl border-2 border-[#EAECF0] ">
                  <div className="bg-[#DEFFEC] p-5 rounded-full mb-6">
                    <Image
                      src={discountShape}
                      height={28}
                      width={28}
                      alt="Affordable Plans"
                    />
                  </div>
                  <h3 className="font-bold text-base mb-2">
                    Affordable and Flexible Plans
                  </h3>
                  <p className="text-xs text-gray-600">
                    High-quality coaching at a fraction of the cost compared to
                    other institutes.
                  </p>
                </div>

                {/* Connected Learning Community */}
                <div className="flex flex-col items-center text-center p-4 px-2 h-60 rounded-xl border-2 border-[#EAECF0] ">
                  <div className="bg-[#F0F0F0] p-5 rounded-full mb-6">
                    <Image
                      src={profile2User}
                      height={28}
                      width={28}
                      alt="Connected Community"
                    />
                  </div>
                  <h3 className="font-bold text-base mb-2">
                    Connected Learning Community
                  </h3>
                  <p className="text-xs text-gray-600">
                    Direct access, doubt-solving, and peer discussions for
                    collaborative learning.
                  </p>
                </div>
              </div>

              <div className="text-[#535862] text-[16px] leading-relaxed pt-6">
                <div>
                  Ostello helps you simplify the complex process of CUET
                  preparation, providing a structured approach to mastering
                  concepts and optimizing your performance. Gain an edge over
                  the competition and secure your place at your dream
                  university{" "}
                </div>
              </div>
            </div>

            <FAQSection />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CuetClienntSection;
