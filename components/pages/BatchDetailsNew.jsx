import React, { useEffect, useState } from "react";
import {
  Calendar,
  Star,
  Users,
  Home,
  Video,
  Mic,
  BookOpen,
  Check,
  X,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Trophy,
  Zap,
  Target,
  Lock,
  Play,
  Loader2,
  Clock,
  PlayCircle,
} from "lucide-react";
import { GiCancel } from "react-icons/gi/index.js";
// MUI Imports
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/material/styles";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 0,
  borderRadius: "1.5rem", // Matching your UI's rounded corners
  outline: "none",
};

import CourseSidebar from "./CourseSidebar";
import axios from "axios";
import { host } from "utils/constant";
import { useRouter } from "next/router";
import { authSelector } from "redux/slices/authSlice";
import { useSelector } from "react-redux";
const batchData = {
  about: {
    title: "What is the Udaan Batch?",
    description:
      "The Udaan Batch is a **complete, structured CUET 2026 live course** for Commerce students targeting DU, BHU, JNU, and other central universities. Classes run from November 2025 through **May 31, 2026** — covering every domain subject systematically, week by week.",
    subDescription:
      "Taught in **Hinglish** by verified educators with real CUET track records, the batch is designed for students from UP, Bihar, Delhi, Rajasthan, and across India who want a structured, accountable preparation experience — not scattered YouTube playlists.",
    points: [
      "All past sessions recorded — join today and catch up instantly, no matter when you enroll",
      "Small batches of 10-15 students for genuine interaction with the educator",
      "Start with a ₹99 trial class — no auto-charge, no pressure to continue",
      "Full access to all content until May 31, 2026 — right through exam day",
    ],
  },
  included: [
    {
      title: "Live Online Classes",
      desc: "Real-time sessions with your educator — not pre-recorded lectures. Ask questions live.",
      badge: "Interactive",
      icon: "📡",
    },
    {
      title: "Recorded Sessions",
      desc: "Every class saved and available immediately. Rewatch, rewind, revise — till May 31.",
      badge: "Till Exam Day",
      icon: "📹",
    },
    {
      title: "Mock Tests & PYQs",
      desc: "Weekly NTA-pattern mock tests with 5 years of Previous Year Questions and detailed analysis.",
      badge: "Weekly",
      icon: "📝",
    },
    {
      title: "Smart Study Notes",
      desc: "Curated, exam-focused notes — only the chapters and concepts NTA actually tests.",
      badge: "All Subjects",
      icon: "📄",
    },
    {
      title: "WhatsApp Doubt Support",
      desc: "Your educator responds on WhatsApp within 2 hours. No 24-hour ticket helpdesk queues.",
      badge: "2-Hr Response",
      icon: "💬",
    },
    {
      title: "Udaan Pro Upgrade",
      desc: "Optional upgrade with more 1-on-1 sessions, priority doubt resolution, and extra test series.",
      badge: "Available Inside",
      icon: "🏆",
    },
  ],
  steps: [
    {
      id: 1,
      title: "Book Your ₹99 Trial",
      desc: "Pick Commerce stream, pay ₹99, and attend one full live class with the educator.",
    },
    {
      id: 2,
      title: "See the Quality Live",
      desc: "Evaluate teaching depth, content quality, and how doubts are handled — live, in real time.",
    },
    {
      id: 3,
      title: "Enroll for ₹5,999",
      desc: "Satisfied with the trial? Enroll and get full access to live classes, recordings, and mock tests.",
    },
    {
      id: 4,
      title: "Attend & Crack CUET",
      desc: "Show up to live classes, clear doubts on WhatsApp, take weekly mocks, walk in confident.",
    },
  ],
};

const curriculumData = [
  {
    id: "accountancy",
    subject: "Accountancy",
    subText: "Partnership, Company Accounts & Financial Analysis",
    topicsCount: 8,
    icon: "📊",
    topics: [
      "Partnership Accounts — Admission & Retirement",
      "Company Accounts — Share Capital & Debentures",
      "Cash Flow Statement",
      "Financial Statement Analysis & Ratios",
      "Not-for-Profit Organizations",
      "Issue & Redemption of Debentures",
      "Dissolution of Partnership Firm",
      "Comprehensive PYQ Revision",
    ],
  },
  {
    id: "economics",
    subject: "Economics",
    subText: "Micro, Macro & Indian Economic Development",
    topicsCount: 7,
    icon: "📈",
    topics: [
      "Demand, Supply & Market Equilibrium",
      "Production, Costs & Revenue",
      "Market Forms — Perfect & Imperfect Competition",
      "National Income Accounting",
      "Money, Banking & Credit Creation",
      "Government Budget & Fiscal Policy",
      "Balance of Payments & Foreign Exchange",
    ],
  },
  {
    id: "business",
    subject: "Business Studies",
    subText: "Management, Marketing & Entrepreneurship",
    topicsCount: 6,
    icon: "🏢",
    topics: [
      "Principles & Functions of Management",
      "Business Environment & Planning",
      "Organizing, Staffing & Directing",
      "Controlling & Financial Management",
      "Marketing Management & Consumer Protection",
      "Entrepreneurship Development & Case Studies",
    ],
  },
  {
    id: "maths",
    subject: "Mathematics",
    subText: "Class 12 board-level, CUET-focused",
    topicsCount: 7,
    icon: "🔢",
    topics: [
      "Relations, Functions & Inverse Trigo",
      "Matrices & Determinants",
      "Continuity, Differentiability & Applications",
      "Integrals & Differential Equations",
      "Vectors & Three-Dimensional Geometry",
      "Linear Programming",
      "Probability & Statistics",
    ],
  },
  {
    id: "gat",
    subject: "English & General Test (GAT)",
    subText: "Comprehension, Vocabulary & Aptitude",
    topicsCount: 5,
    icon: "🗣️",
    topics: [
      "Reading Comprehension & Verbal Ability",
      "Vocabulary, Synonyms & Antonyms",
      "Numerical Ability & Quantitative Reasoning",
      "Logical & Analytical Reasoning",
      "General Awareness & Current Affairs",
    ],
  },
];

const facultyData = [
  {
    name: "Samridhi Nolakha",
    subject: "English & Current Affairs / GK",
    initials: "SR",
    color: "bg-[#2563eb]",
    exp: "7 Years Experience",
    students: "3,000+ Students",
    bio: "B.Ed graduate from Delhi University. CUET English specialist known for shortcut techniques that consistently help students score 90+ in the English domain. Expert in Current Affairs and GAT preparation for CUET.",
  },
  {
    name: "Manish Roy",
    subject: "Economics & Business Studies",
    initials: "MR",
    color: "bg-[#b45309]",
    exp: "10 Years Experience",
    students: "5,000+ Students",
    bio: "M.A. Economics from BHU. Former faculty at leading Delhi coaching institutes. Breaks down complex macro and micro concepts using real-world Indian examples. Trusted by CUET aspirants for consistent results since 2019.",
  },
  {
    name: "Prabhat Kanaujia",
    subject: "Logical Reasoning & GAT",
    initials: "PK",
    color: "bg-[#6d28d9]",
    exp: "10 Years Experience",
    students: "4,000+ Students",
    bio: "Specialist in CUET General Test — Logical Reasoning, Quantitative Aptitude and General Awareness. Known for high-speed problem-solving techniques that work under exam time pressure.",
  },
  {
    name: "Simmi Gautam",
    subject: "GK & Current Affairs",
    initials: "SG",
    color: "bg-[#059669]",
    exp: "4 Years Experience",
    extra: "BA, LLB",
    bio: "BA, LLB with 4+ years in the teaching industry. Covers Current Affairs and GK in a structured, topic-wise manner that is directly mapped to the CUET GAT section question patterns.",
  },
];

const mainFaculty = {
  name: "Yash Soni",
  subject: "English Language",
  initials: "YS",
  color: "bg-[#b91c1c]",
  exp: "6 Years Experience",
  bio: "English language specialist with 6 years of experience coaching CUET and competitive exam aspirants. Focuses on grammar, vocabulary, and reading comprehension strategies that are specifically tested in the CUET English section. Known for making English accessible for students from Hindi-medium backgrounds.",
};

const studentResults = [
  {
    name: "Dhavin",
    college: "Aurobindo College, University of Delhi",
    bgColor: "bg-[#e0eeff]",
    borderColor: "border-[#e0eeff]",
  },
  {
    name: "Amrita",
    college: "Kamala Nehru College, University of Delhi",
    bgColor: "bg-[#dcfce7]",
    borderColor: "border-[#dcfce7]",
  },
  {
    name: "Riya Raj",
    college: "Ramjas College, University of Delhi",
    bgColor: "bg-[#fef3c7]",
    borderColor: "border-[#fef3c7]",
  },
  {
    name: "Jatin",
    college: "P.G.D.A.V. College, University of Delhi",
    bgColor: "bg-[#f3e8ff]",
    borderColor: "border-[#f3e8ff]",
  },
];

const whyData = [
  {
    title: "Proven Results",
    desc: "Toppers in DU, BHU & JNU every year. 2,000+ students trained since 2022.",
    icon: <Trophy className="text-amber-500" size={32} />,
    bgColor: "bg-amber-50",
  },
  {
    title: "Fast Doubt Solving",
    desc: "Educator responds on WhatsApp within 2 hours — not a 24-hour helpdesk.",
    icon: <Zap className="text-orange-500" size={32} />,
    bgColor: "bg-orange-50",
  },
  {
    title: "Exam-Focused",
    desc: "Every class mapped to NTA syllabus. No irrelevant content. No wasted time.",
    icon: <Target className="text-pink-500" size={32} />,
    bgColor: "bg-pink-50",
  },
  {
    title: "Risk-Free Trial",
    desc: "₹99 trial first — attend a live class before committing to ₹5,999.",
    icon: <Lock className="text-yellow-500" size={32} />,
    bgColor: "bg-yellow-50",
  },
];

const demoLectures = [
  {
    id: 1,
    title: "CUET Economics — Demand & Supply (Full Concept)",
    instructor: "Manish Roy",
    tag: "Commerce Domain",
    duration: "45:12",
    icon: "📊",
    bgColor: "bg-blue-50",
    videoUrl: "https://www.youtube.com/watch?v=LwLh6ax0zTE",
  },
  {
    id: 2,
    title: "Current Affairs & GK — Weekly Roundup",
    instructor: "Samridhi Nolakha",
    tag: "GAT Section",
    duration: "32:45",
    icon: "📰",
    bgColor: "bg-green-50",
    videoUrl: "https://www.youtube.com/watch?v=S-t79tUf88A",
  },
  {
    id: 3,
    title: "CUET English — Reading Comprehension Strategies",
    instructor: "Yash Soni",
    tag: "English Domain",
    duration: "28:10",
    icon: "🗣️",
    bgColor: "bg-yellow-50",
    videoUrl: "https://www.youtube.com/watch?v=itWAbvP6K-U",
  },
  {
    id: 4,
    title: "Accountancy — Partnership Deed & Fundamentals",
    instructor: "KP Classes Faculty",
    tag: "Domain Subject",
    duration: "58:20",
    icon: "📒",
    bgColor: "bg-purple-50",
    videoUrl: "https://www.youtube.com/watch?v=0hN-u89R09s",
  },
  {
    id: 5,
    title: "Business Studies — Principles of Management",
    instructor: "Manish Roy",
    tag: "Commerce Domain",
    duration: "41:30",
    icon: "🏢",
    bgColor: "bg-orange-50",
    videoUrl: "https://www.youtube.com/watch?v=p79T_w9yU3U",
  },
];

const faqData = [
  {
    question: "Who is this batch designed for?",
    answer:
      "Class 12 Commerce students appearing for CUET 2026 who want a structured, live course covering all domain subjects — Accountancy, Economics, Business Studies, Mathematics, English and GAT.",
  },
  {
    question: "The batch started in November — have I missed too much?",
    answer:
      "Not at all. Every past session is recorded and available the moment you enroll. Most students who join in the final 60 days focus on recorded catchup and the remaining live classes — which is the most intensive and impactful phase of preparation anyway.",
  },
  {
    question: "Are classes in Hindi or English?",
    answer:
      "The classes are conducted in Hinglish (a mix of Hindi and English) to ensure concepts are clear while maintaining technical proficiency in English for the exam.",
  },
  {
    question: "How does the ₹99 trial work?",
    answer:
      "You pay a one-time fee of ₹99 to attend a full live session. This allows you to evaluate the teaching style and quality before committing to the full batch.",
  },
  {
    question: "Till when do I have access to the content?",
    answer:
      "You will have full access to all live classes, recordings, and mock tests until May 31, 2026 (right through the CUET exam day).",
  },
  {
    question: "How can I ask questions during the classes?",
    answer:
      "You can ask questions via the live chat during sessions, or use the dedicated WhatsApp doubt support for 2-hour response times outside of class hours.",
  },
  {
    question: "Will I have access to classes if I miss a live session?",
    answer:
      "Yes, every live session is automatically recorded and uploaded to your dashboard within a few hours for you to watch anytime.",
  },
];

const BatchDetailsNew = ({
  singleOnlineCourse,
  price,
  originalPrice,
  imageUrl,
  display_videos,
  trial,
  setVideoPlayerModel,
  demoLecture,
  isEnrolled,
  onContinue,
  onTrialPurchase,
}) => {
  const [openSections, setOpenSections] = useState(["accountancy"]);
  const { isAuthenticated } = useSelector(authSelector);

  // Initialize as an empty object
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (index) => {
    setExpandedSections((prev) => ({
      ...prev,
      // This flips the boolean for the specific index clicked
      [index]: !prev[index],
    }));
  };

  const [openIndices, setOpenIndices] = useState([0]); // First one open by default

  const toggleFAQ = (index) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter((i) => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  const [open, setOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState("");
  const [loading, setLoading] = useState(false);

  // MUI Custom Styles
  const theme = useTheme();
  const useStyles = makeStyles({
    modalBox: {
      width: "60%",
      aspectRatio: "16/9",
      overflow: "hidden",
      [theme.breakpoints.down("sm")]: {
        width: "90%",
      },
    },
  });

  const classes = useStyles();

  const handleOpen = (url) => {
    // Convert YT link to embed format
    const videoId = url.split("v=")[1]?.split("&")[0] || url.split("/").pop();
    setActiveVideo(`https://www.youtube.com/embed/${videoId}?autoplay=1`);
    setLoading(true);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setActiveVideo("");
  };

  const router = useRouter();
  const { courseId } = router.query;

  const [lectures, setLectures] = useState([]);
  const [faculty, setFaculties] = useState([]);
  const [toppers, setToppers] = useState([]);
  const [stream, setStream] = useState("All");
  const [discountPercentage, setDiscountPercentage] = useState();
  const [displayCostDistribution, setDisplayCostDistribution] = useState(false);
  const [demoVideoTitle, setDemoVideoTitle] = useState("");
  const [demoVideoURL, setDemoVideoURL] = useState("");
  const [scheduleCallModel, setScheduleCallModel] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");

  const [isExpanded2, setIsExpanded2] = useState(false);
  const toggleDescription = () => {
    setIsExpanded2(!isExpanded2);
  };

  const wordLimit = 45;

  const words = singleOnlineCourse?.description?.split(" ") || [];
  const isLongDescription = words.length > wordLimit;

  useEffect(() => {
    const run = async () => {
      setStream(window.localStorage.getItem("lastStream"));

      try {
        // Course Details

        // Fetch Sections and Lectures
        const fetchLectures = async () => {
          try {
            const res = await axios.get(
              `${host}/onlineCourses/section/public?online_course_id=${courseId}&order_by=created_at&order=DESC`,
            );
            setLectures(res?.data?.data);
          } catch (error) {}
        };

        //Fetch Toppers
        const fetchToppers = async () => {
          try {
            const res = await axios.get(
              `${host}/toppers?online_course_id=${courseId}`,
            );
            setToppers(res?.data?.data);
          } catch (error) {}
        };

        // Faculties
        const fetchFaculties = async () => {
          try {
            const res = await axios.get(
              `${host}/institute/faculty?limit=20&skip=0&online_course_id=${courseId}&order_by=name&order=ASC`,
            );
            setFaculties(res?.data?.message);
          } catch (error) {}
        };

        if (courseId) {
          fetchFaculties();
          fetchToppers();
          fetchLectures();
        }

        if (courseId) {
          const review = await axios.get(
            `${host}/review?limit=20&skip=0&sortBy=recent&online_course_id=${courseId}`,
          );
          setReviews(review?.data?.message);
        }

        if (courseId) {
          const priceRes = await axios.post(
            `${host}/payments/order/student/oneTimeCoursePurchaseCostDistribution`,
            {
              online_course_id: courseId,
              fee_payment_type: "onetime",
            },
          );
          setPriceDistribution(priceRes?.data);

          const discountPercentage =
            ((priceRes?.data?.courseGrossPrice - priceRes?.data?.totalAmount) /
              priceRes?.data?.courseGrossPrice) *
            100;
          setDiscountPercentage(Math.floor(discountPercentage));
        }
      } catch (err) {
        console.error(err);
      }
    };

    run();
  }, [courseId, isAuthenticated]);

  const [expanded, setExpanded] = useState({});

  const toggleExpand = (index) => {
    setExpanded((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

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

  const fetchDemoLecture = async (lectureId) => {
    if (isAuthenticated) {
      // Play Now
      const config = {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem(
            "ACCESS_TOKEN",
          )}`,
        },
      };
      try {
        const { data } = await axios.get(
          `${host}/onlineCourses/lecture?online_lecture_id=${lectureId}&online_course_id=${courseId}`,
          config,
        );
        if (data?.data[0]?.recorded_lecture_available) {
          const { data } = await axios.get(
            `${host}/onlineCourses/lecture/recorded?online_lecture_id=${lectureId}&online_course_id=${courseId}`,
            config,
          );
          setIsModalOpen(true);
          setDemoVideoTitle(data?.data[0]?.name);
          setDemoVideoURL(data?.data[0]?.video?.url);
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  const isVideoPresent = display_videos?.length > 0;

  const comparisonData = [
    { feature: "CUET-specific syllabus structure", udaan: true, self: false },
    { feature: "Live interactive classes", udaan: true, self: false },
    { feature: "NTA-pattern mock tests", udaan: true, self: false },
    { feature: "Real-time doubt resolution", udaan: true, self: false },
    { feature: "Hinglish medium", udaan: true, self: false },
    { feature: "Weekly accountability & tracking", udaan: true, self: false },
    { feature: "Access until exam day (May 31)", udaan: true, self: false },
    {
      feature: "Course investment",
      udaan: `₹ ${Math.floor(
        originalPrice -
          (originalPrice *
            singleOnlineCourse?.one_time_pricing_details?.discount_percentage) /
            100,
      )}`,
      self: "Free but unstructured",
    },
  ];

  return (
    <div className="md:max-w-[1350px] mx-auto px-4 md:px-8 py-10">
      {/* CRITICAL: The container must be 'flex' with 'items-start'. 
        If it's 'items-stretch' (default), sticky won't work.
      */}
      <div className="flex flex-col lg:flex-row gap-10 items-start relative">
        {/* LEFT SECTION (Scrollable) */}
        <div className="w-full lg:w-[64%] space-y-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 font-medium">
            <span>Home</span> / <span>CUET 2026</span> /{" "}
            <span className="text-gray-900">Udaan Commerce Batch</span>
          </nav>

          {/* Header Card */}
          <div className="bg-white rounded-[12px] md:p-8 md:border border-light-gray shadow-sm">
            {/* Video Thumbnail Section */}
            <div className="md:hidden block">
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
            </div>

            <div className="flex flex-wrap gap-2 mb-6 mt-2">
              <span className="bg-blue-50 text-blue-700 text-[11px] font-bold px-3 py-1.5 rounded-full border border-blue-100 uppercase tracking-widest flex items-center gap-1">
                🎓{" "}
                {
                  singleOnlineCourse?.competitive_exam_course_details
                    ?.academic_stream
                }{" "}
                Stream
              </span>
              <span className="bg-red-50 text-red-700 text-[11px] font-bold px-3 py-1.5 rounded-full border border-red-100 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>{" "}
                Live Batches Open
              </span>
              <span className="bg-light-gray text-gray-500 text-[11px] font-bold px-3 py-1.5 rounded-full border border-gray-200">
                🗣️ Hinglish Medium
              </span>
            </div>

            {/* <h1 className="text-[25px] md:text-5xl font-black text-[#1e293b] leading-tight mb-4">
              Udaan Commerce Batch — <br />
              <span className="text-[#2563eb]">CUET 2026</span>
            </h1> */}
            <h1 className="text-[25px] md:text-5xl font-black text-[#1e293b] leading-tight mb-4">
              {singleOnlineCourse?.name}
            </h1>

            <p className="text-gray-500 text-[14px] md:text-lg leading-relaxed mb-8 max-w-2xl">
              {singleOnlineCourse?.short_description ||
                "No description available."}
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-6 border-t border-light-gray text-[13px] font-bold text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-blue-500" /> Ends on 31 May
                2026
              </div>
              <div className="flex items-center gap-2">
                <Star size={18} className="text-yellow-400 fill-yellow-400" />{" "}
                4.8 Rating
              </div>
              <div className="flex items-center gap-2">
                <Users size={18} className="text-purple-500" /> 128+ Enrolled
              </div>
              <div className="flex items-center gap-2">
                <Home size={18} className="text-orange-400" /> DU · BHU · JNU
                Prep
              </div>
            </div>
          </div>

          <div className="bg-[#eff6ff] md:hidden block rounded-2xl p-4 mb-4 border border-blue-100/50">
            <div className="text-[10px] font-black text-[#2563eb] flex items-center gap-2 mb-4 uppercase tracking-widest">
              <Clock size={14} strokeWidth={3} /> Time left to CUET
            </div>
            <div className="flex gap-2 items-center px-2">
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

          {/* Stats Bar */}
          <div className="bg-[#1e293b] rounded-[12px] p-8 text-white grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Live Class Hours", val: "300+" },
              { label: "Students Trained", val: "2,000+" },
              { label: "Average Rating", val: "4.8 ★" },
              { label: "Commerce Domain", val: "5 Subjects" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="text-center md:border-r border-gray-700 last:border-0"
              >
                <div className="md:text-3xl text-xl font-black mb-1">
                  {stat.val}
                </div>
                <div className="text-gray-400 text-[9px] font-bold uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <section className="md:py-5">
            <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
              What's Included
            </h3>
            <h2 className="text-[25px] md:text-3xl font-black text-[#1e293b] mb-8">
              Everything inside the Udaan Batch
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {batchData.included.map((item, i) => (
                <div
                  key={i}
                  className="bg-white md:p-7 p-4 rounded-[12px] border border-light-gray shadow-sm flex flex-col h-full"
                >
                  <div className="text-2xl mb-5">{item.icon}</div>
                  <h4 className="font-bold text-[#1e293b] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-snug font-medium mb-6">
                    {item.desc}
                  </p>

                  {/* Dynamic Badge */}
                  <div className="mt-auto">
                    <span className="bg-[#eff6ff] text-[#2563eb] text-[10px] font-bold px-3 py-1.5 rounded-md">
                      {item.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Feature Grid (Makes the page long enough to scroll) */}
          {/* --- ABOUT THE BATCH SECTION --- */}
          <section className="md:py-5">
            <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
              About the Batch
            </h3>
            <h2 className="text-[25px] md:text-3xl font-black text-[#1e293b] mb-6">
              {batchData.about.title}
            </h2>

            <div className="bg-white rounded-[12px] md:p-8 p-5 border border-light-gray shadow-sm leading-relaxed">
              {/* <p
                className="text-[#475569] mb-4"
                dangerouslySetInnerHTML={{
                  __html: batchData.about.description,
                }}
              />
              <p
                className="text-[#475569] mb-8"
                dangerouslySetInnerHTML={{
                  __html: batchData.about.subDescription,
                }}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
                {batchData.about.points.map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 bg-[#dcfce7] rounded-full p-0.5 shrink-0">
                      <Check
                        size={12}
                        className="text-[#166534]"
                        strokeWidth={4}
                      />
                    </div>
                    <span className="text-sm font-medium text-[#475569]">
                      {point}
                    </span>
                  </div>
                ))}
              </div> */}
              <p className="text-base text-[#787878] text-start">
                {isLongDescription && !isExpanded2
                  ? `${words.slice(0, wordLimit).join(" ")}...`
                  : singleOnlineCourse?.description
                      ?.split("\n")
                      .map((line, index) => (
                        <span key={index}>
                          {line}
                          <br />
                        </span>
                      ))}
                <button className="text-[#7D23E0]" onClick={toggleDescription}>
                  {!isExpanded2 ? "show more" : "show less"}
                </button>
              </p>
            </div>
          </section>

          <section className="md:py-5">
            <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
              Simple Process
            </h3>
            <h2 className="text-[25px] md:text-[2.2rem] font-black text-[#1e293b] mb-10 tracking-tight leading-tight">
              From ₹99 trial to CUET-ready
            </h2>

            <div className="bg-white rounded-[12px] p-5 md:p-12 border border-light-gray shadow-sm relative">
              {/* --- DESKTOP CONNECTING LINE --- */}
              {/* This line stays hidden on mobile and only shows from 'lg' up */}
              <div className="hidden lg:block absolute top-[75px] left-[15%] right-[15%] h-[3px] bg-gray z-0"></div>

              {/* --- MOBILE VERTICAL LINE --- */}
              {/* This creates the vertical line for the mobile view */}
              {/* <div className="lg:hidden absolute left-[43px] md:left-[59px] top-20 bottom-20 w-[1.5px] bg-gray z-0"></div> */}

              <div className="flex flex-col lg:flex-row gap-10 lg:gap-6 relative z-10">
                {batchData?.steps.map((step, index) => (
                  <div
                    key={step.id}
                    className="flex lg:flex-col items-start lg:items-center gap-6 lg:gap-8 group w-full"
                  >
                    {/* Number Circle */}
                    {/* 'border-4 border-white' is what creates the "gap" in the line behind the circle */}
                    <div className="w-14 h-14 md:w-16 md:h-16 bg-[#1e293b] text-white rounded-full flex items-center justify-center shrink-0 text-xl font-black shadow-lg border-4 border-white z-20">
                      {step.id}
                    </div>

                    {/* Text Content */}
                    <div className="lg:text-center pt-2 lg:pt-0">
                      <h4 className="font-extrabold text-[#1e293b] mb-2 md:mb-3 md:text-[1.1rem] text-[14px] leading-tight">
                        {step.title}
                      </h4>
                      <p className="text-gray-400 text-[12px] md:text-[0.95rem] leading-relaxed font-medium">
                        {step.desc}
                      </p>

                      {/* Visual Separator for Mobile (except last item) */}
                      {index !== batchData?.steps.length - 1 && (
                        <div className="lg:hidden h-px w-full bg-light-gray mt-8"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* --- WHY UDAAN / COMPARISON TABLE --- */}

          <section className="md:py-5">
            <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
              Why Udaan
            </h3>
            <h2 className="text-[25px] md:text-[2.2rem] font-black text-[#1e293b] mb-10 tracking-tight leading-tight">
              Stop preparing the wrong way
            </h2>

            <div className="bg-white rounded-[12px] overflow-hidden border border-light-gray shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1e293b] text-white">
                    <th className="p-7 text-[11px] uppercase tracking-[0.2em] font-black opacity-80">
                      Feature
                    </th>
                    <th className="p-7 text-center text-[11px] uppercase tracking-[0.2em] font-black text-blue-300">
                      Udaan Batch
                    </th>
                    <th className="p-7 text-center text-[11px] uppercase tracking-[0.2em] font-black text-gray-500">
                      YouTube / Self Study
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, i) => (
                    <tr
                      key={i}
                      className={`${i % 2 !== 0 ? "bg-[#f8f7f4]" : "bg-white"} border-b border-light-gray last:border-0`}
                    >
                      {/* Feature Label */}
                      <td className="p-7 md:text-[1rem] text-[12px] font-semibold text-[#475569] w-1/2">
                        {row.feature}
                      </td>

                      {/* Udaan Batch Column */}
                      <td className="p-7 text-center">
                        {typeof row.udaan === "boolean" ? (
                          <Check
                            className="mx-auto text-[#16a34a] md:text-[1rem] text-[12px]"
                            size={22}
                            strokeWidth={4}
                          />
                        ) : (
                          <span className="font-black text-[#d97706] md:text-xl text-[12px]">
                            {row.udaan}
                          </span>
                        )}
                      </td>

                      {/* YouTube Column */}
                      <td className="p-7 text-center">
                        {typeof row.self === "boolean" ? (
                          <X
                            className="mx-auto text-gray-200"
                            size={22}
                            strokeWidth={4}
                          />
                        ) : (
                          <span className="text-gray-400 text-[0.9rem] font-medium">
                            {row.self}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white md:max-w-[850px] mx-auto md:py-5">
            {/* Header Section */}
            <div className="mb-8">
              <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
                Syllabus
              </h3>
              <h2 className="text-[25px] md:text-[2.2rem] font-black text-[#1e293b] tracking-tight leading-tight">
                Course Curriculum
              </h2>
            </div>

            <div className="space-y-4">
              {lectures?.map((section, index) => {
                // Force a boolean check
                const isExpanded = !!expandedSections[index];

                return (
                  <div
                    key={index}
                    className={`bg-white rounded-[12px] overflow-hidden transition-all duration-300 border-2 ${
                      isExpanded
                        ? "border-[#2563eb] shadow-md"
                        : "border-[#f1f5f9]"
                    }`}
                  >
                    {/* Accordion Trigger */}
                    <button
                      onClick={() => toggleSection(index)}
                      type="button" // Prevent accidental form submits
                      className="w-full flex items-center justify-between md:p-6 p-4 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="md:w-12 md:h-12 w-10 h-10 bg-[#f1f5f9] rounded-xl flex items-center justify-center text-[#2563eb] shadow-inner">
                          <BookOpen size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#1e293b] md:text-lg text-md leading-tight">
                            {section.section_name}
                          </h4>
                          <p className="text-gray-400 text-sm font-medium">
                            {section.lectures.length} Lessons
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {isExpanded ? (
                          <ChevronUp className="text-gray-400" size={20} />
                        ) : (
                          <ChevronDown className="text-gray-400" size={20} />
                        )}
                      </div>
                    </button>

                    {/* Collapsible Content */}
                    <div
                      className={`transition-all duration-500 ease-in-out overflow-hidden ${
                        isExpanded
                          ? "max-h-[2000px] opacity-100 border-t border-[#f1f5f9]"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="p-6 space-y-4 bg-[#fcfdfe]">
                        {section.lectures.length > 0 ? (
                          section.lectures.map((lecture, lectureIndex) => (
                            <div
                              key={lectureIndex}
                              className="flex items-center justify-between group"
                            >
                              <div className="flex items-center gap-3">
                                <div className="p-1.5 rounded-full bg-blue-50 text-[#2563eb]">
                                  <PlayCircle size={16} />
                                </div>
                                <div>
                                  <span className="text-[#475569] text-[0.95rem] font-semibold block">
                                    {lecture.name}
                                  </span>
                                  {lecture.description && (
                                    <p className="text-xs text-gray-400 font-normal">
                                      {lecture.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center">
                                {lecture.is_demo ? (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation(); // VERY IMPORTANT: Stops the accordion from closing when clicking preview
                                      setVideoPlayerModel(true);
                                      fetchDemoLecture(lecture?.id);
                                    }}
                                    className="text-sm font-bold text-[#2563eb] hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                                  >
                                    Preview
                                  </button>
                                ) : (
                                  <Lock
                                    size={16}
                                    className="text-gray-300 mr-2"
                                  />
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-gray-500 italic">
                            No lectures available.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {isModalOpen && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white p-4 rounded-md w-11/12 md:w-1/2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-xl">{demoVideoTitle}</h3>
                    <button
                      onClick={closeModal}
                      className="text-gray-500 text-2xl font-bold"
                    >
                      &times;
                    </button>
                  </div>
                  <div className="mt-4">
                    <video
                      className="w-full"
                      controls
                      autoPlay
                      src={demoVideoURL}
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="md:py-5">
            <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] md:mb-3">
              Faculty
            </h3>
            <h2 className="text-[25px] md:text-[2.2rem] font-black text-[#1e293b] mb-7 tracking-tight leading-tight">
              Learn from Verified Expert Educators
            </h2>

            {/* Top Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {faculty?.map((instructor, index) => {
                const description = instructor?.description || "";
                const MAX_LENGTH = 70;
                const isLong = description.length > MAX_LENGTH;
                const isExpanded = expanded[index];
                const isLastOdd =
                  index === faculty.length - 1 && faculty.length % 2 !== 0;

                const displayedText = isExpanded
                  ? description
                  : description.slice(0, MAX_LENGTH) + (isLong ? "..." : "");

                return (
                  <div
                    key={index}
                    className={`bg-white rounded-[12px] md:p-8 p-5 border border-light-gray shadow-sm flex flex-col transition-all hover:shadow-md ${
                      isLastOdd ? "md:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center gap-5 mb-6">
                      {/* Profile Image */}
                      <img
                        src={instructor?.images?.[0]?.url}
                        alt={instructor?.name}
                        className="w-16 h-16 rounded-md object-cover shadow-lg border border-gray-100"
                      />

                      <div>
                        <h4 className="font-extrabold text-[#1e293b] text-xl leading-tight">
                          {instructor?.name}
                        </h4>
                        <p className="text-[#2563eb] text-sm font-bold mt-1">
                          {instructor?.subjects?.[0] || "Educator"}
                        </p>

                        <div className="flex gap-2 mt-3">
                          {/* Experience Badge */}
                          <span className="bg-[#dcfce7] text-[#166534] text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                            <Star size={10} fill="currentColor" />{" "}
                            {instructor?.yoe} Years Experience
                          </span>

                          {/* Placeholder for static/extra badges if your API doesn't have them */}
                          <span className="bg-[#fef3c7] text-[#92400e] text-[10px] font-bold px-2.5 py-1 rounded-full">
                            Verified
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className=" ">
                      <p className="text-[#475569] text-sm leading-relaxed font-medium italic">
                        {displayedText}{" "}
                        {isLong && (
                          <button
                            onClick={() => toggleExpand(index)}
                            className="text-[#2563eb] font-bold text-xs hover:underline not-italic ml-1"
                          >
                            {isExpanded ? "Read less" : "Read more"}
                          </button>
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* {facultyData.map((pro, i) => (
                <div
                  key={i}
                  className="bg-white rounded-[12px] p-8 border border-light-gray shadow-sm flex flex-col"
                >
                  <div className="flex items-center gap-5 mb-6">
                    <div
                      className={`${pro.color} w-16 h-16 rounded-md flex items-center justify-center text-white text-xl font-bold shadow-lg`}
                    >
                      {pro.initials}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[#1e293b] text-xl leading-tight">
                        {pro.name}
                      </h4>
                      <p className="text-[#2563eb] text-sm font-bold mt-1">
                        {pro.subject}
                      </p>
                      <div className="flex gap-2 mt-3">
                        <span className="bg-[#dcfce7] text-[#166534] text-[8px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                          <Star size={10} fill="currentColor" /> {pro.exp}
                        </span>
                        {pro.students && (
                          <span className="bg-[#fef3c7] text-[#92400e] text-[10px] font-bold px-2.5 py-1 rounded-full">
                            {pro.students}
                          </span>
                        )}
                        {pro.extra && (
                          <span className="bg-[#fef3c7] text-[#92400e] text-[10px] font-bold px-2.5 py-1 rounded-full">
                            {pro.extra}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-light-gray">
                    <p className="text-[#475569] text-sm leading-relaxed font-medium italic">
                      {pro.bio}
                    </p>
                  </div>
                </div>
              ))} */}
            </div>

            {/* Bottom Main Faculty (Full Width) */}
            {/* <div className="bg-white rounded-[20px] p-8 border border-light-gray shadow-sm flex flex-col md:flex-row items-center gap-10">
              <div className="flex flex-col items-center text-center shrink-0">
                <div
                  className={`${mainFaculty.color} w-20 h-20 rounded-md flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-4`}
                >
                  {mainFaculty.initials}
                </div>
                <h4 className="font-extrabold text-[#1e293b] text-xl">
                  {mainFaculty.name}
                </h4>
                <p className="text-[#2563eb] text-sm font-bold mt-1">
                  {mainFaculty.subject}
                </p>
                <span className="bg-[#dcfce7] text-[#166534] text-[10px] font-bold px-3 py-1 rounded-full mt-3 flex items-center gap-1">
                  <Star size={10} fill="currentColor" /> {mainFaculty.exp}
                </span>
              </div>

              <div className="md:border-l border-light-gray md:pl-10">
                <p className="text-[#475569] text-sm md:text-base leading-relaxed font-medium">
                  {mainFaculty.bio}
                </p>
              </div>
            </div> */}
          </section>

          <section className="md:py-5">
            <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
              Student Results
            </h3>
            <h2 className="text-[25px] md:text-[2.2rem] font-black text-[#1e293b] mb-10 tracking-tight leading-tight">
              Students who cracked CUET 2025
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {studentResults.map((student, i) => (
                <div
                  key={i}
                  className="bg-white rounded-[12px] overflow-hidden border border-light-gray shadow-sm flex flex-col h-[260px] text-center"
                >
                  {/* Colored Header with Icon */}
                  <div
                    className={`${student.bgColor} py-7 flex justify-center items-center`}
                  >
                    <div className="relative">
                      <GraduationCap
                        size={48}
                        className="text-[#334155]"
                        strokeWidth={1.5}
                      />
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-orange-400 rounded-full border-2 border-white"></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-2 flex flex-col items-center flex-grow">
                    <h4 className="font-extrabold text-[#1e293b] text-[14px] mb-2">
                      {student.name}
                    </h4>
                    <p className="text-[#64748b] text-[12px] font-medium leading-relaxed mb-2 px-4">
                      {student.college}
                    </p>

                    {/* Status Badge */}
                    <div className="mt-auto">
                      <span className="bg-[#dcfce7] text-[#059669] text-[10px] font-black px-4 py-2 rounded-full flex items-center gap-1 border border-[#bbf7d0]">
                        ✓ CUET Cleared
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="md:py-5">
            <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
              Why Ostello
            </h3>
            <h2 className="text-[2.2rem] font-black text-[#1e293b] mb-10 tracking-tight leading-tight">
              Why 2,000+ students choose Ostello for CUET
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyData.map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-[12px] p-3 border border-light-gray shadow-sm flex flex-col items-center text-center h-full"
                >
                  {/* Icon Wrapper */}
                  <div
                    className={`w-16 h-16 ${item.bgColor} rounded-2xl flex items-center justify-center mb-8 shadow-inner`}
                  >
                    {item.icon}
                  </div>

                  {/* Content */}
                  <h4 className="font-extrabold text-[#1e293b] text-[15px] mb-4 leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[#64748b] text-[12px] leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="">
            <div className="space-y-4">
              {singleOnlineCourse?.demo_lectures?.length > 0 ? (
                <div className="">
                  <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
                    Try Before You Buy
                  </h3>
                  <h2 className="text-[2.2rem] font-black text-[#1e293b] mb-10 tracking-tight leading-tight">
                    Free Demo Lectures
                  </h2>

                  <div className="space-y-4 px-4 md:px-0">
                    {singleOnlineCourse?.demo_lectures?.map(
                      (lecture, index) => (
                        <div
                          key={index}
                          className="bg-white rounded-[12px] p-3 px-4 border border-light-gray shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-all group"
                        >
                          <img
                            src={lecture.thumbnail?.url}
                            alt={lecture.name}
                            className="w-20 h-20 sm:w-24 sm:h-16 md:w-32 md:h-20 object-cover rounded-lg"
                          />
                          <div className="ml-3 sm:ml-4 flex-1">
                            <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">
                              {lecture.name}
                            </p>
                            <p className="hidden md:block text-xs sm:text-sm text-gray-600 mt-1">
                              {lecture.description
                                .split(" ")
                                .slice(0, 10)
                                .join(" ") + "..."}
                            </p>
                            <p className="block md:hidden text-xs sm:text-sm text-gray-600 mt-1">
                              {lecture.description
                                .split(" ")
                                .slice(0, 4)
                                .join(" ") + "..."}
                            </p>
                          </div>

                          <button
                            onClick={() => {
                              setVideoPlayerModel(true);
                              demoLecture(lecture?.name, lecture?.video?.url);
                            }}
                            className="w-full md:w-auto bg-[#2563eb] text-white px-4 py-3 rounded-[12px] font-black text-sm flex items-center justify-center gap-2 hover:bg-[#1d4ed8] transition-all shrink-0 shadow-lg shadow-blue-100 active:scale-95"
                          >
                            <Play size={18} fill="white" />
                            Play Now
                          </button>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </section>

          <section className="md:py-5">
            <h3 className="text-[#2563eb] font-black uppercase text-[11px] tracking-[0.2em] mb-3">
              FAQ
            </h3>
            <h2 className="text-[2.2rem] font-black text-[#1e293b] mb-10 tracking-tight leading-tight">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {singleOnlineCourse?.faqs?.map((faq, index) => {
                const isOpen = openIndices.includes(index);

                return (
                  <div
                    key={index}
                    className={`bg-white rounded-[12px] overflow-hidden transition-all duration-300 border-2 ${
                      isOpen
                        ? "border-[#1e293b]"
                        : "border-light-gray shadow-sm"
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between p-4 text-left group"
                    >
                      <span className="font-extrabold text-[#1e293b] text-base md:text-lg pr-4">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp
                          className="text-[#1e293b] shrink-0"
                          size={20}
                          strokeWidth={3}
                        />
                      ) : (
                        <ChevronDown
                          className="text-gray-400 shrink-0 group-hover:text-[#1e293b] transition-colors"
                          size={20}
                          strokeWidth={3}
                        />
                      )}
                    </button>

                    <div
                      className={`transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "max-h-[500px] border-t border-light-gray"
                          : "max-h-0"
                      } overflow-hidden`}
                    >
                      <div className="p-6 md:p-7 pt-0">
                        <p className="text-[#475569] text-base leading-relaxed font-medium">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* --- WHAT'S INCLUDED SECTION --- */}
        </div>

        {/* RIGHT SECTION (Sticky Sidebar) */}
        {/* 'top-24' accounts for your fixed navbar height */}
        <aside className="hidden lg:block w-[36%] sticky top-24 self-start">
          {singleOnlineCourse && (
            <CourseSidebar
              singleOnlineCourse={singleOnlineCourse}
              onTrialPurchase={onTrialPurchase}
              onContinue={onContinue}
              isEnrolled={isEnrolled}
            />
          )}
        </aside>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0  bg-white shadow-lg py-4 z-50 space-y-3 px-2">
        {/* Course Trial */}
        {trial ? (
          <button
            className="w-full bg-[#1e293b] text-white font-semibold text-[14px] py-2 rounded-lg  transition px-2 mt-4 "
            onClick={onTrialPurchase}
            disabled={isEnrolled}
          >
            {isEnrolled ? (
              "You're already enrolled"
            ) : (
              <div className=" flex items-center justify-center">
                {/* <Image
                    src={DiscountButton}
                    height={0}
                    width={0}
                    alt="DiscountButton"
                    className=""
                  /> */}

                <div className=" text-start p-2">
                  <h1 className="text-[16px]/4 text-white font-medium">{`Book trial class for just ₹${Math.floor(
                    trial?.gross_price,
                  )}!`}</h1>
                </div>
              </div>
            )}
          </button>
        ) : (
          <></>
        )}
        <div className="md:hidden flex items-center justify-between  z-50 space-x-4  border-[#E0E0E0] ">
          <div className="flex items-center justify-between ">
            <div>
              <h1 className="text-base pr-1 font-medium text-[#5A4BDA]">
                {price ? (
                  `₹${Math.floor(price)}`
                ) : (
                  <span className="bg-shimmer h-6 w-20 rounded animate-pulse"></span>
                )}
              </h1>
            </div>

            <div className="line-through text-sm text-[##787878] flex items-center w-full justify-start  ">
              <span className="text-[#71717A] line-through text-xs ml-1">
                {originalPrice ? (
                  `₹${Math.floor(originalPrice)}`
                ) : (
                  <div className="bg-shimmer h-6 w-20 rounded animate-pulse"></div>
                )}
              </span>
            </div>
          </div>

          <div className="bg-[#DFF1E4] text-[10px] w-[120px] text-[#1B7938] font-semibold px-2 py-1 rounded-md">
            {Math.floor(
              singleOnlineCourse?.one_time_pricing_details?.discount_percentage,
            )}{" "}
            % off
          </div>
          <button
            className="w-full bg-[#5A4BDA] text-white py-2 rounded-md text-md font-semibold hover:bg-[#6519C1] transition mt-2"
            onClick={onContinue}
            disabled={isEnrolled}
          >
            {isEnrolled ? "You're already enrolled" : "Buy Course"}
          </button>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white p-7 rounded-[20px] border border-light-gray shadow-sm hover:shadow-md transition-shadow">
    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-5">
      {icon}
    </div>
    <h4 className="font-bold text-[#1e293b] mb-2">{title}</h4>
    <p className="text-gray-500 text-sm leading-snug font-medium">{desc}</p>
  </div>
);

export default BatchDetailsNew;
