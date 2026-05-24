"use client";
import { Rating } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/system";
import axios from "axios";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import instituteImage from "../../../assets/images/institute.png";
import banner from "../../../assets/toplocationbanner.png";
import ninetynineImage from "../../../assets/images/99rs.png";
import {
  selectCourse,
  setFields,
  setSearch,
} from "../../../redux/slices/courseSlice";
import { institutesSelector } from "../../../redux/slices/instituteSlice";
import {
  selectSearch,
  setClass,
  setExam,
  setFilteredCourses,
  setFilteredInstitutes,
  setLocationQuery,
  setPrice,
  setRating,
  setSortBy,
  setSubjects,
} from "../../../redux/slices/SearchSlice";
import { host } from "../../../utils/constant";
import { isEmpty, urlToTitle } from "../../../utils/utils";
import { useClickOutside } from "../../hooks/useClickOutside";
import Card from "../HomeLanding/Header/SearchBar/card";
import { capitalizeFirst } from "../../utils";
import { GoChevronDown } from "react-icons/go";
import { BiCategory } from "react-icons/bi";
import CourseCard from "../Course/MetaCourseSection/CourseCard";
import InstituteCard from "../../UI/InstituteCard";
import OstelloConnect from "../HomeLanding/OstelloConnect";
import CoursesAndInstitutes from "./CoursesAndInstitutes";
import Head from "next/head";
import { TiChartArea, TiTick } from "react-icons/ti";
import { AiFillStar, AiOutlineSelect } from "react-icons/ai";
import { TbBuildingEstate } from "react-icons/tb";
import { FaBook, FaUniversity } from "react-icons/fa";
import { addLocationData, authSelector } from "../../../redux/slices/authSlice";
import useGeoLocation from "../../hooks/useGeoLocation";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",

  borderRadius: "5px",
  backgroundColor: "white",
  color: "black",
  overflow: "hidden",
};

const streamData = [
  {
    name: "Science",
    value: "Science",
  },
  {
    name: "Humanities",
    value: "Humanities",
  },
  {
    name: "Commerce",
    value: "Commerce",
  },
  {
    name: "Clear All",
    value: "",
  },
];

const sortData = [
  {
    name: "Institutes",
  },
  {
    name: "Courses",
  },
];
const modeData = [
  {
    name: "Hybrid",
    value: 1,
    type: "Institutes",
  },
  {
    name: "Online",
    value: 2,
    type: "Institutes",
  },
  {
    name: "Offline",
    value: 3,
    type: "Institutes",
  },
  {
    name: "Hybrid",
    value: 1,
    type: "Courses",
  },
  {
    name: "Online",
    value: 2,
    type: "Courses",
  },
  {
    name: "Offline",
    value: 3,
    type: "Courses",
  },
  {
    name: "Clear All",
    value: "",
    type: "Courses",
  },
  {
    name: "Clear All",
    value: "",
    type: "Institutes",
  },
];

const categoryData = [
  {
    name: "Classes 5th-6th",
    value: "Classes 5th-6th",
  },
  {
    name: "Classes 7th-8th",
    value: "Classes 7th-8th",
  },
  {
    name: "Higher Secondary School",
    value: "Higher Secondary School (Class 9-10th)",
  },
  {
    name: "Senior Secondary School",
    value: "Senior Secondary School (Class 11-12th)",
  },
  {
    name: "Competitive Exams",
    value: "Competitive Exams",
    type: "fields",
    field: [
      "Medical",
      "Engineering",
      "SSC",
      "Civil Services",
      "Defence Services",
      "LAW",
      "Fashion & Design",
      "Commerce",
      // "Foreign English ",
      "MBA",
      "Banking",
      "College Entrance Exams",
      "Current Affairs",
    ],
  },
  {
    name: "Skill Based Courses",
    value: "Skill Based Courses",
    type: "skills",
    field: [
      "Designing ",
      "Marketing ",
      "Photography ",
      "Animation and VFX",
      "Leadership & Management Training",
      "Spoken English",
      "Personality Development",
      "Interview Skill Training",
      "Public Speaking ",
      "Computer Science",
      "Digital Marketing ",
      "Data Science & Analytics",
      "Cybersecurity",
      "Project Management",
      "Artificial Intelligence & Machine Learning",
      "Video Production & Editing",
      "Mobile App Development",
      "Cloud Computing",
      "3D Modeling & Animation",
      "Entrepreneurship & Business Strategy",
      "Financial Analysis & Trading",
      "UX/UI Design",
      "Photography & Image Editing",
      "Microsoft Excel",
      "Microsoft Power BI",
      "Other",
    ],
  },
  {
    name: "Test Prep",
    value: "Test Prep",
    type: "courses",
    field: [
      "GMAT",
      "GRE",
      "SAT",
      "IELTS",
      "TOEFL",
      "PTE",
      "SSC",
      "OET",
      "CS Executive Entrance Test ( CSEET )",
    ],
  },
  // { name: "Graduation", value: "Graduation", field: [] },
  // { name: "Post Graduation", value: "Post Graduation" },
  {
    name: "Language Courses",
    value: "Language Courses",
    type: "language",
    field: [
      "Spoken English",
      "French",
      "German",
      "Spanish",
      "Japanese",
      "International English Language Testing System ( IELTS )",
      "Business English",
      "Pearson Test of English ( PTE )",
      "Test of English as a Foreign Language ( TOEFL )",
    ],
  },
  {
    name: "Teaching Entrance Exams",
    value: "Teaching Entrance Exams",
    type: "exam",
    field: [
      "CTET",
      "HTET",
      "DSSSB",
      "KVS",
      "TGT",
      "PGT",
      "PRT",
      "STET",
      "NET",
      "UGC NET",
      "CSIR NET",
      "JRF",
    ],
  },
  {
    name: "Computer",
    value: "Computer",
    type: "computer",
    field: [
      "VBA Macro",
      "Machine Learning",
      "R",
      "Programming",
      "Graphics design",
      "Ms Word",
      "Course on Computer Concept (CCC)",
      "Data Science",
      "Data Analytics",
      "Diploma in Animation and Multimedia",
      "Good and Service Text (GST)",
      "Hypertext Preprocessor (PHP)",
      "Just Another Virtual Accelerator (JAVA)",
      "Personality Development",
      "Coding",
      "Adobe Learning",
      "Corel Training",
      "3D Animation",
      "Desktop Publishing",
      "Photoshop",
      "Stocks Market",
      "Website Development",
      "Amazon Web Services (AWS)",
      "Roboting Training",
      "Visual Basic Analysis (VBS)",
      "Big Data",
      "Net Suit",
      "Internship Workshop",
      "Statistical Package For the Social (SPSS)",
      "Digital Marketing",
      "Full Stack Web Development",
      "E - Accounting",
      "Software development",
      "C Language",
      "C++ Language",
      "Programing Language",
      "Web Designing",
      "Web Development",
      "Graphic Designing",
      "Tally",
      "Advance Excel",
      "Python",
    ],
  },
  {
    name: "Clear All",
    value: "",
  },
];

const examsData = [
  {
    name: "Civil Services",
    value: "Civil Services",
    exams: [
      "UPSC",

      "CAPF",
      "IES ISS",
      "RAS",
      "Combined Geo-Scientist and Geologist Examination",
      "ESE",
      "KAS",
      "CMS",
      "ESE",
    ],
  },
  {
    name: "Defence Services",
    value: "Defence Services",
    exams: [
      "NDA",
      "CDS",
      "Indian Air Force Recruitment",
      "Indian Naval Academy Recruitment",
      "AFCAT",
      "SSB",
    ],
  },
  {
    name: "Fashion & Design",
    value: "Fashion & Design",
    exams: ["NIFT", "NID", "DAT", "CEED", "UCEED", "SOFT "],
  },
  {
    name: "Foreign English",
    value: "Foreign English",
    exams: ["OET", "IELTS", "PTE", "TOEFL", "CELPIP"],
  },
  {
    name: "Medical",
    value: "Medical",
    exams: [
      "NEET",
      "NEET PG",
      "AIIMS",
      "AIIMS PG",
      "PGIMER",
      "CMSE",
      "FPMT",
      "NPE FET",
    ],
  },
  {
    name: "Commerce",
    value: "Commerce",
    exams: [
      "CA Foundation",
      "CA Intermediate",
      "CA Final",
      "CMA",
      "CFA",
      "Company Secretary (CS)",
      "PG",
      "CA",
      "CS",
    ],
  },
  {
    name: "Foreign English",
    value: "Foreign English",
    exams: ["OET, IELTS , PTE , TOEFL , CELPIP"],
  },
  {
    name: "Engineering",
    value: "Engineering",
    exams: [
      "IIT-JEE-MAIN",
      "IIT-JEE-ADVANCE",
      "BITSAT",
      "VITEEE",
      "SRMJEE",
      "COMEDK",
      "KIITEE",
      "WBJEE",
      "MHTCET",
      "MET",
    ],
  },
  {
    name: "Railways",
    value: "Railways",
    exams: ["RRB NTPC", "RRB GROUP D", "RRB JE", "RRB ALP"],
  },
  {
    name: "MBA",
    value: "MBA",
    exams: [
      "CAT",
      "XAT",
      "MAT",
      "GMAT",
      "CMAT",
      "IIFT",
      "NMAT",
      "SNAP",
      "TISSNET",
      "IBSAT",
    ],
  },
  {
    name: "College Entrance Exams",
    value: "College Entrance Exams",
    exams: [
      "DUET",
      "CUET",
      "CUCET",
      "CET",
      "IIMC Entrance Exam",
      "Jamia Milia Islamia Entrance",
      "NMAT",
      "SNAP",
      "TISSNET",
      "IBSAT",
    ],
  },
  {
    name: "LAW",
    value: "LAW",
    exams: [
      "CLAT",
      "DU LLB",
      "CLAT PG",
      "AIBE",
      "DU LLM",
      "LSAT INDIA",
      "HPNET",
      "AILET",
    ],
  },
  {
    name: "Banking",
    value: "Banking",
    exams: [
      "SBI PO",
      "SBI SO",
      "SBI Clerk",
      "IBPS PO (CWE PO/MT)",
      "IBPS SO (CWE SO)",
      "IBPS Clerk (CWE Clerical)",
      " IBPS RRB (CWE RRB)",
      "RBI Officer Grade B",
      " RBI Officer Grade C",
      " RBI Office Assistant",
      "NABARD",
    ],
  },
  {
    name: "Clear All",
    value: "",
  },
];

//   {
//     name: "NEET",
//     instituteValue: "NEET",
//     value: "NEET",
//   },
//   {
//     name: "NEET-PG",
//     instituteValue: "NEET-PG",
//     value: "NEET PG",
//   },
//   {
//     name: "AIIMS",
//     instituteValue: "AIIMS",
//     value: "AIIMS",
//   },
//   {
//     name: "AIIMS-PG",
//     instituteValue: "AIIMS-PG",
//     value: "AIIMS PG",
//   },
//   {
//     name: "PGIMER",
//     instituteValue: "PGIMER",
//     value: "PGIMER",
//   },
//   {
//     name: "CMSE",
//     instituteValue: "CMSE",
//     value: "CMSE",
//   },
//   {
//     name: "FPMT",
//     instituteValue: "FPMT",
//     value: "FPMT",
//   },
//   {
//     name: "NPE-FET",
//     instituteValue: "NPE-FET",
//     value: "NPE FET",
//   },

//   {
//     name: "IIT-JEE-MAIN",
//     instituteValue: "IIT-JEE-MAIN",
//     value: "JEE Mains",
//   },
//   {
//     name: "IIT-JEE-ADVANCE",
//     instituteValue: "IIT-JEE-ADVANCE",
//     value: "JEE Advanced",
//   },
//   {
//     name: "GATE",
//     instituteValue: "GATE",
//     value: "GATE",
//   },
//   {
//     name: "NATA",
//     instituteValue: "NATA",
//     value: "NATA",
//   },
//   {
//     name: "DUET",
//     instituteValue: "DUET",
//     value: "DUET",
//   },
//   {
//     name: "AMET",
//     instituteValue: "AMET",
//     value: "AMET",
//   },
//   {
//     name: "BITSAT",
//     instituteValue: "BITSAT",
//     value: "BITSAT",
//   },
//   {
//     name: "VITEEE",
//     instituteValue: "VITEEE",
//     value: "VITEEE",
//   },
//   {
//     name: "SRMJEE",
//     instituteValue: "SRMJEE",
//     value: "SRMJEE",
//   },
//   {
//     name: "COMEDK",
//     instituteValue: "COMEDK",
//     value: "COMEDK",
//   },
//   {
//     name: "KIITEE",
//     instituteValue: "KIITEE",
//     value: "KIITEE",
//   },
//   {
//     name: "WBJEE",
//     instituteValue: "WBJEE",
//     value: "WBJEE",
//   },
//   {
//     name: "MHTCET",
//     instituteValue: "MHTCET",
//     value: "MHTCET",
//   },
//   {
//     name: "MET",
//     instituteValue: "MET",
//     value: "MET",
//   },
//   ,
//   {
//     name: "CUET",
//     instituteValue: "Common University Entrance Test (CUET)",
//     value: "Common University Entrance Test (CUET)",
//   },
//   {
//     name: "Clear All",
//     instituteValue: "",
//     value: "",
//   },
// ];

const classData = [
  {
    name: "Class 1",
    value: "Class 1",
    streams: ["Classes 5th-6th"],
  },
  {
    name: "Class 2",
    value: "Class 2",
    streams: ["Classes 5th-6th"],
  },
  {
    name: "Class 3",
    value: "Class 3",
    streams: ["Classes 5th-6th"],
  },
  {
    name: "Class 4",
    value: "Class 4",
    streams: ["Classes 5th-6th"],
  },
  {
    name: "Class 5",
    value: "Class 5",
    streams: ["Classes 5th-6th"],
  },
  {
    name: "Class 6",
    value: "Class 6",
    streams: ["Classes 5th-6th"],
  },
  {
    name: "Class 7",
    value: "Class 7",
    streams: ["Classes 7th-8th"],
  },
  {
    name: "Class 8",
    value: "Class 8",
    streams: ["Classes 7th-8th"],
  },
  {
    name: "Class 9",
    value: "Class 9",
    streams: ["Higher Secondary School (Class 9-10th)"],
  },
  {
    name: "Class 10",
    value: "Class 10",
    streams: ["Higher Secondary School (Class 9-10th)"],
  },
  {
    name: "Class 11",
    value: "Class 11",
    streams: [
      "Science",
      "Commerce",
      "Humanities",
      "Senior Secondary School (Class 11-12th)",
    ],
  },
  {
    name: "Class 12",
    value: "Class 12",
    streams: [
      "Science",
      "Commerce",
      "Humanities",
      "Senior Secondary School (Class 11-12th)",
    ],
  },
  {
    name: "Clear All",
    value: "",
    streams: [
      "Science",
      "Commerce",
      "Humanities",
      "Senior Secondary School (Class 11-12th)",
      "Higher Secondary School (Class 9-10th)",
      "Junior Secondary School (Class 1-8th)",
    ],
  },
];

const subjectData = [
  {
    name: "English",
    value: "Upper Primary/English",
    streams: ["Upper Primary"],
  },
  {
    name: "Hindi",
    value: "Upper Primary/Hindi",
    streams: ["Upper Primary"],
  },

  {
    name: "Maths",
    value: "Upper Primary/Maths",
    streams: ["Upper Primary"],
  },
  {
    name: "Social Studies",
    value: "Upper Primary/Social Studies",
    streams: ["Upper Primary"],
  },
  {
    name: "Science",
    value: "Upper Primary/Science",
    streams: ["Upper Primary"],
  },
  {
    name: "Computer Science",
    value: "Upper Primary/Computer Science",
    streams: ["Upper Primary"],
  },
  {
    name: "English",
    value: "High School/English",
    streams: ["High School"],
  },
  {
    name: "Hindi",
    value: "High School/Hindi",
    streams: ["High School"],
  },
  {
    name: "Physics",
    value: "High School/Physics",
    streams: ["High School"],
  },
  {
    name: "Chemistry",
    value: "High School/Chemistry",
    streams: ["High School"],
  },
  {
    name: "Biology",
    value: "High School/Biology",
    streams: ["High School"],
  },
  {
    name: "Maths",
    value: "High School/Maths",
    streams: ["High School"],
  },
  {
    name: "Social Studies",
    value: "High School/Social Studies",
    streams: ["High School"],
  },
  {
    name: "Science",
    value: "High School/Science",
    streams: ["High School"],
  },

  {
    name: "Computer Science",
    value: "High School/Computer Science",
    streams: ["High School"],
  },

  {
    name: "English",
    value: "Science/English",
    streams: ["Science"],
  },
  {
    name: "Physics",
    value: "Science/Physics",
    streams: ["Science"],
  },
  {
    name: "Chemistry",
    value: "Science/Chemistry",
    streams: ["Science"],
  },
  {
    name: "Biology",
    value: "Science/Biology",
    streams: ["Science"],
  },
  {
    name: "Maths",
    value: "Science/Maths",
    streams: ["Science"],
  },
  {
    name: "Botany",
    value: "Science/Botany",
    streams: ["Science"],
  },
  {
    name: "Zoology",
    value: "Science/Zoology",
    streams: ["Science"],
  },
  {
    name: "IP",
    value: "Science/IP",
    streams: ["Science"],
  },
  {
    name: "Computer Science",
    value: "Science/Computer Science",
    streams: ["Science"],
  },
  {
    name: "Java",
    value: "Science/Java",
    streams: ["Science"],
  },
  {
    name: "English",
    value: "Commerce/English",
    streams: ["Commerce"],
  },
  {
    name: "Accounts",
    value: "Commerce/Accounts",
    streams: ["Commerce"],
  },
  {
    name: "Economics",
    value: "Commerce/Economics",
    streams: ["Commerce"],
  },
  {
    name: "Business Studies",
    value: "Commerce/Business Studies",
    streams: ["Commerce"],
  },
  {
    name: "Mathematics",
    value: "Commerce/Mathematics",
    streams: ["Commerce"],
  },
  {
    name: "Statistics",
    value: "Commerce/Statistics",
    streams: ["Commerce"],
  },
  {
    name: "IP",
    value: "Commerce/IP",
    streams: ["Commerce"],
  },
  {
    name: "Computer Science",
    value: "Commerce/Computer Science",
    streams: ["Commerce"],
  },
  {
    name: "Java",
    value: "Commerce/Java",
    streams: ["Commerce"],
  },
  {
    name: "Economics",
    value: "Humanities/Economics",
    streams: ["Humanities"],
  },
  {
    name: "History",
    value: "Humanities/History",
    streams: ["Humanities"],
  },
  {
    name: "Philosophy",
    value: "Humanities/Philosophy",
    streams: ["Humanities"],
  },
  {
    name: "Sociology",
    value: "Humanities/Sociology",
    streams: ["Humanities"],
  },
  {
    name: "Anthropology",
    value: "Humanities/Anthropology",
    streams: ["Humanities"],
  },
  {
    name: "Political Science",
    value: "Humanities/Political Science",
    streams: ["Humanities"],
  },
  {
    name: "Journalism",
    value: "Humanities/Journalism",
    streams: ["Humanities"],
  },
  {
    name: "Law",
    value: "Humanities/Law",
    streams: ["Humanities"],
  },
  {
    name: "English",
    value: "Humanities/English",
    streams: ["Humanities"],
  },
  {
    name: "Clear All",
    value: "",
    streams: [
      "Science",
      "Commerce",
      "Upper Primary",
      "High School",
      "Humanities",
    ],
  },
];

const AllSubjectData = [
  {
    name: "Classes 5th-6th",
    type: ["Science", "Humanities", "Commerce"],
    subjects: [
      "English",
      "Hindi",
      "Maths",
      "Science",
      "Social Studies",
      "Computer Science",
      "Chemistry",
      "Physics",
      "Biology",
      "Other ",
    ],
  },
  {
    name: "Classes 7th-8th",
    type: ["Science", "Humanities", "Commerce"],
    subjects: [
      "English",
      "Hindi",
      "Maths",
      "Science",
      "Social Studies",
      "Computer Science",
      "Chemistry",
      "Physics",
      "Biology",
      "Other ",
    ],
  },

  {
    name: "Higher Secondary School (Class 9-10th)",
    type: ["Science", "Humanities", "Commerce"],
    subjects: [
      "English",
      "Hindi",
      "Maths",
      "Science",
      "Social Studies",
      "Computer Science",
      "Chemistry",
      "Physics",
      "Biology",
      "Other ",
    ],
  },
  {
    name: "Senior Secondary School (Class 11-12th)",
    type: ["Science"],
    subjects: [
      "English",
      "Chemistry",
      "Biology",
      "Physics",
      "Maths",
      "Botany",
      "Zoology",
      "IP",
      "Computer Science ",
      "Java",
      "Other",
    ],
  },
  {
    name: "Senior Secondary School (Class 11-12th)",
    type: ["Commerce"],
    subjects: [
      "Commerce",
      "English",
      "Accountancy",
      "Economics",
      "Business Studies",
      "Mathematics",
      "Statistics",
      "IP",
      "Computer Science",
      "Java",
      "Other",
    ],
  },
  {
    name: "Senior Secondary School (Class 11-12th)",
    type: ["Humanities"],
    subjects: [
      "Economics",
      "Psychology",
      "History",
      "Geography ",
      "Philosophy",
      "Sociology",
      "Anthropology",
      "Political Science",
      "Journalism",
      "English",
      "Law",
      "Other",
    ],
  },
];

const states = [
  {
    name: "Delhi",
    value: "Delhi",
  },
  {
    name: "Uttar Pradesh",
    value: "Uttar Pradesh",
  },
  {
    name: "Haryana",
    value: "Haryana",
  },
  {
    name: "Jharkhand",
    value: "Jharkhand",
  },
  {
    name: "Clear All",
    value: "",
  },
];

const LocationRecommended = ({ name, content }) => {
  const [isViewMore, setIsViewMore] = useState(false);
  const [itemCount, setItemCount] = useState(0);
  const router = useRouter();
  const [searchShow, setSearchShow] = useState(false);
  const {
    selectedInstituteName,
    filteredCourses,
    filteredInstitutes,
    locationQuery,
    searchQuery,
    filters,
    areaLocation,
    searchByName,
  } = useSelector(selectSearch);
  const { courses, search, fields } = useSelector(selectCourse);
  const [filteredItems, setFilteredItems] = useState([]);

  const dispatch = useDispatch();

  const [institutes, setInstitutes] = useState([]);
  const [allInstitutes, setAllInstitutes] = useState([]);
  const [sort, setSort] = useState(false);
  const [searchField, setSearchField] = useState("");
  const [academics, setAcademics] = useState(true);
  const [engineering, setEngineering] = useState(false);
  const [entranceExam, setEntranceExam] = useState(false);
  const [medical, setMedical] = useState(false);
  const [skillBase, setSkillBased] = useState(false);

  const [state, setState] = useState("");
  const [examBy, setExamBy] = useState(null);
  const [subjectBy, setSubjectBy] = useState(null);
  const [classBy, setClassBy] = useState(null);
  const [streamBy, setStreamBy] = useState("Science");
  const [ratings, setRatings] = useState(null);

  const [skip, setSkip] = useState(0);
  const [paginationButton, setPaginationButton] = useState();
  const [limit, setLimit] = useState(15);

  const getLocation = useGeoLocation();

  const { locationData } = useSelector(authSelector);

  useEffect(() => {
    if (getLocation?.loaded === true) {
      dispatch(addLocationData(getLocation));
    }
  }, [getLocation, locationData, dispatch]);

  // console.log(
  //   locationData,
  //   JSON.parse(sessionStorage.getItem("location")),
  //   getLocation
  // );
  const [liveLocation, setLiveLocation] = useState({});
  const [url, setUrl] = useState(`${host}/institute?approval=1`);

  useEffect(() => {
    setLiveLocation(
      JSON.parse(
        typeof window !== "undefined" &&
          window.sessionStorage.getItem("location")
      ) ||
        locationData ||
        {}
    );
  }, [locationData]);

  console.log(
    url,
    liveLocation,
    typeof window !== "undefined" && window.sessionStorage.getItem("location"),
    locationData
  );

  useEffect(() => {
    if (liveLocation?.loaded) {
      setUrl(
        `${host}/institute/recommendations?coordinates={"latitude":"${
          liveLocation?.coordinates?.lat
        }","longitude":"${
          liveLocation?.coordinates?.lng
        }","distance":30000000}&strictlySortedByDistance=true${
          typeof window !== "undefined" &&
          window.localStorage.getItem("USER_TYPE") === "3"
            ? `&studentId=${
                typeof window !== "undefined" &&
                window.localStorage.getItem("OWNER_ID")
              }`
            : ""
        }`
      );
    } else {
      setUrl(
        `${host}/institute?approval=1${
          typeof window !== "undefined" &&
          window.localStorage.getItem("USER_TYPE") === "3"
            ? `&studentId=${
                typeof window !== "undefined" &&
                window.localStorage.getItem("OWNER_ID")
              }`
            : ""
        }`
      );
    }
  }, [liveLocation]);

  const filterByLocation = async (locName) => {
    try {
      const { data } = await axios.get(
        `${url}&location=${
          locName.includes("Jangpura") ? "Jungpura" : locName
        }${
          ratings ? `&lrating=${ratings}&hrating=${ratings}` : ""
        }&limit=${limit}&skip=${skip * 15}`
      );
      console.log(
        data,
        `${url}&location=${
          locName.includes("Jangpura") ? "Jungpura" : locName
        }${
          ratings ? `&lrating=${ratings}&hrating=${ratings}` : ""
        }&limit=${limit}&skip=${skip * 15}`
      );
      setItemCount(data?.count);
      setPaginationButton(Math.ceil(data?.count / 15));
      dispatch(setFilteredInstitutes(data.message));
      setAllInstitutes(data.message);
    } catch (error) {
      toast.error(error.toString());
      console.log(error);
    }
  };

  // useEffect(() => {

  // },[])

  useEffect(() => {
    if (router.query.toplocation) {
      const { toplocation } = router.query;
      const loc = urlToTitle(toplocation);

      dispatch(setLocationQuery(loc));
      filterByLocation(loc);

      dispatch(
        setSearch({
          type: "institute",
          name: "",
        })
      );
    } else if (router.query.location) {
      const { location } = router.query;
      const loc = urlToTitle(location);

      dispatch(setLocationQuery(loc));
      filterByLocation(loc);
      dispatch(
        setSearch({
          type: "institute",
          name: "",
        })
      );
    }
  }, [router.query.toplocation, router.query.location, skip, limit]);

  // useEffect(() => {
  //   if (searchQuery?.length > 1) {
  //     filterBySearch(searchQuery, "");
  //   }
  //   if (selectedInstituteName?.length > 0) {
  //     const filterByName = courses.filter((course) => {
  //       return course.institute?.name
  //         .toLowerCase()
  //         .includes(selectedInstituteName.toLowerCase());
  //     });
  //
  //     dispatch(setFilteredCourses(filterByName));
  //   }
  // }, [selectedInstituteName, searchQuery, courses]);

  const [open, setOpen] = useState(false);

  const theme = useTheme();

  const [classOpen, setClassOpen] = useState(true);
  const [subjectOpen, setSubjectOpen] = useState(false);
  const [ratingOpen, setRatingOpen] = useState(false);
  const [distanceOpen, setDistanceOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);

  let {
    classType,
    duration,
    // sortBy,
    rating,
    price,
    classes,
    subjects,
    board,
    exam,
    skill,
  } = filters;

  // useEffect(() => {
  //   dispatch(fetchInstitutes());
  // }, []);

  const [locationWiseIns, setLocationWiseIns] = useState([]);

  const [instituteData, setInstituteData] = useState([]);
  const [courseData, setCourseData] = useState([]);
  const [course, setCourse] = useState([]);
  const [currentInstituteCourse, setCurrentInstituteCourse] = useState([]);

  // useEffect(() => {
  //   if (searchField?.length > 1) {
  //     getCourses();
  //   }
  // }, [searchField]);

  const filterBySearch = async (text, area) => {
    // dispatch(setLocationQuery(""));

    try {
      const { data } = await axios.get(
        `${url}&name=${text}&location=${area}${
          ratings ? `&lrating=${ratings}&hrating=${ratings}` : ""
        }&limit=${limit}&skip=${skip * 15}`
      );
      const sortInstitutes = data.message?.filter(
        (items) => "classmode" in items
      );

      const sortCourses = data.message?.filter((items) => "classtype" in items);
      setItemCount(data?.count);
      dispatch(setFilteredInstitutes(sortInstitutes));

      setAllInstitutes(sortInstitutes);

      dispatch(setFilteredCourses(sortCourses));

      setCourse(sortCourses);
      setCurrentInstituteCourse(sortCourses);
      //  if(area?.length > 1){
      //   filterByArea(area,sortInstitutes);
      // }
    } catch (error) {
      toast.error(error.toString());
    }
  };

  const [type, setType] = useState(null);
  const [category, setCategory] = useState(null);
  const [field, setField] = useState(null);
  const [sortBy, setSortBy] = useState("Institutes");
  const [locationBy, setLocationBy] = useState(null);
  const [locationName, setLocationName] = useState("");
  const [jsonData, setJsonData] = useState();

  const filterByCategory = async (cat) => {
    if (cat) {
      setJsonData(cat);
      try {
        const query = JSON.stringify(cat);
        const { data } = await axios.get(
          `${url}&services=${query}&location=${locationBy || locationQuery}${
            ratings ? `&lrating=${ratings}&hrating=${ratings}` : ""
          }&limit=${limit}&skip=${skip * 15}`
        );

        const sortInstitutes = data?.message;
        setPaginationButton(Math.ceil(data?.count / 15));
        setItemCount(data?.count);

        // const sortCourses = data.message?.filter((items) => "classtype" in items);
        dispatch(setFilteredInstitutes(sortInstitutes));
        setAllInstitutes(sortInstitutes);

        // dispatch(
        //   setFilteredCourses(
        //     sortCourses
        //       .slice()
        //       .sort((a, b) => b?.images?.length - a?.images?.length)
        //       .sort((a, b) => b?.reviews?.length - a?.reviews?.length)
        //       .sort((a, b) => b?.rating?.length - a?.rating?.length) || []
        //   )
        // );
        //  if(area?.length > 1){
        //    filterByArea(area,sortInstitutes);
        //  }
      } catch (error) {
        toast.error(error.toString());
      }
    }
  };

  // const allInstitutesResult = async (limit) => {
  //   try {
  //     const { data } = await axios.get(`${host}/institute?limit=${limit}`);
  //     setItemCount(data?.count);
  //     dispatch(setFilteredInstitutes(data?.message));
  //
  //     setAllInstitutes(data?.message);
  //   } catch (error) {
  //     toast.error(error.toString());
  //   }
  // };

  useEffect(() => {
    filterByCategory(jsonData);
  }, [ratings, skip, limit, url]);

  useEffect(() => {
    if (classBy?.length) {
      if (classBy === "Class 11" || classBy === "Class 12") {
        const sortInstitutes = allInstitutes?.filter(
          (a) => a?.services["Senior Secondary School (Class 11-12th)"]
        );
        dispatch(setFilteredInstitutes(sortInstitutes));
        // setInstitutes(sortInstitutes);
      } else {
        const sortInstitutes = allInstitutes?.filter((a) =>
          a?.services[
            "Junior Secondary School (Class 6-10th)"
          ]?.classes?.includes(classBy)
        );
        dispatch(setFilteredInstitutes(sortInstitutes));
        // setInstitutes(sortInstitutes);
      }
    }
    if (classBy === "") {
      dispatch(setFilteredInstitutes(allInstitutes));
      setInstitutes(allInstitutes);
    }
  }, [allInstitutes, classBy]);

  useEffect(() => {
    if (locationBy) {
      setCurrentInstituteCourse(
        course.filter((a) =>
          a?.institute?.area_tags?.includes(locationBy.toLowerCase())
        )
      );
      setInstitutes(
        allInstitutes.filter((a) =>
          a?.area_tags?.includes(locationBy.toLowerCase())
        )
      );
      dispatch(
        setFilteredInstitutes(
          allInstitutes.filter((a) =>
            a?.area_tags?.includes(locationBy.toLowerCase())
          )
        )
      );
      dispatch(
        setFilteredCourses(
          course.filter((a) =>
            a?.institute?.area_tags?.includes(locationBy.toLowerCase())
          )
        )
      );
    }
    if (locationBy === "") {
      setCurrentInstituteCourse(course);
      setInstitutes(allInstitutes);
      dispatch(setFilteredInstitutes(allInstitutes));
      dispatch(setFilteredCourses(course));
    }
  }, [course, locationBy, allInstitutes]);

  useEffect(() => {
    if (state) {
      setCurrentInstituteCourse(
        course.filter((a) =>
          a?.institute?.area_tags?.includes(state.toLowerCase())
        )
      );

      dispatch(
        setFilteredCourses(
          course.filter((a) =>
            a?.institute?.area_tags?.includes(state.toLowerCase())
          )
        )
      );
    }
    if (state === "") {
      setCurrentInstituteCourse(course);
      dispatch(setFilteredCourses(course));
    }
  }, [course, state]);

  useEffect(() => {
    // if (!isEmpty(search)) {
    //   if (
    //     search?.type === "institute" ||
    //     search?.type === null ||
    //     search?.type === "course"
    //   ) {
    //     if (search?.name?.length > 1) {
    //       filterBySearch(search?.name, "");
    //     }
    //   }
    //   if (search?.type === "exam") {
    //     let json = {};
    //     if (search?.name?.toUpperCase() === "CUET") {
    //       json = {
    //         "Competitive Exams": {
    //           examsPerFields: ["Common University Entrance Test (CUET)"],
    //         },
    //       };
    //     } else {
    //       json = {
    //         "Competitive Exams": {
    //           examsPerFields: [search?.name],
    //         },
    //       };
    //       setExamBy({
    //         name: search?.name.toUpperCase(),
    //         value: search?.name.toUpperCase(),
    //       });
    //     }
    //

    //     filterByCategory(json);
    //   }
    // }
    if (locationQuery?.length > 1) {
      // if (!locationQuery.includes(",")) {
      filterByLocation(locationQuery);
    }
    // else {
    //   allInstitutes(10);
    // }
  }, [locationQuery, search?.type, search, url]);

  const [searchList, setSearchList] = useState([]);

  useEffect(() => {
    const data = [];
    if (classes) {
      data.push(...data, ...classes);
    }
    if (subjects) {
      subjects.forEach((s) => {
        const subject = s.split("/")[1];
        data.push(...data, subject);
      });
    }
    // if (fields) {
    //   data.push(...data, fields);
    // }
    if (rating) {
      const rate = `${rating} Rated`;
      data.push(...data, rate);
    }
    if (category) {
      data.push(
        ...data,
        category.split("/")[1] ? category.split("/")[1] : category
      );
    }

    if (exam) {
      data.push(...data, ...exam);
    }

    let uniqueChars = [...new Set(data)];

    setSearchList(uniqueChars);
  }, [classes, subjects, category, exam, rating]);

  const removeHandle = (n) => {
    dispatch(setLocationQuery(""));

    // allInstitutes(10);

    if (classes) {
      const filterClasses = classes?.filter((c) => c !== n);
      dispatch(setClass(filterClasses));
    }
    if (subjects) {
      const filterSubject = subjects?.filter((c) => c.split("/")[1] !== n);

      dispatch(setSubjects(filterSubject));
    }
    if (exam) {
      const filterExam = exam?.filter((c) => c !== n);

      dispatch(setExam(filterExam));
    }
    if (fields) {
      dispatch(setFields(""));
    }

    if (rating) {
      dispatch(setRating(null));
    }
  };

  const [searchText, setSearchText] = useState("");
  const [ratingShow, setRatingShow] = useState(false);
  const [sortShow, setSortShow] = useState(false);
  const [locationShow, setLocationShow] = useState(false);
  const [stateShow, setStateShow] = useState(false);
  const [classShow, setClassShow] = useState(false);
  const [streamShow, setStreamShow] = useState(false);
  const [subjectShow, setSubjectShow] = useState(false);
  const [categoryShow, setCategoryShow] = useState(false);
  const [fieldShow, setFieldShow] = useState(false);
  const [typeShow, setTypeShow] = useState(false);
  const [examShow, setExamShow] = useState(false);

  const [dropDownClose, setDropDownClose] = useState(false);

  useEffect(() => {
    document.body.addEventListener("click", removeDropdown);
  }, []);

  const [darkMode, setDarkMode] = useState(false);

  const handleBgColorChange = () => {
    setDarkMode(!darkMode);
  };

  const removeDropdown = (e) => {
    setRatingShow(false);
    setSortShow(false);
    setLocationShow(false);
    setClassShow(false);
    setStreamShow(false);
    setSubjectShow(false);
    setCategoryShow(false);
    setTypeShow(false);
    setExamShow(false);
    setStateShow(false);
    setFieldShow(false);
    setDarkMode(false);
    e.stopPropagation();
  };

  const handleSearch = () => {};

  useEffect(() => {
    if (search?.type === "institute") {
      setSortBy("Institutes");
    }
    if (search?.type === "course") {
      setSortBy("Courses");
    }
  }, [search?.type]);

  const [totalCount, setTotalCount] = useState();
  const [streams, setStreams] = useState();
  const [subjectStreams, setSubjectStreams] = useState();
  const [examStreams, setExamStreams] = useState();

  useEffect(() => {
    const run = async () => {
      let category = {};
      // if (classBy) {
      //   category.classes = [classBy];
      // }
      // if (subjectBy) {
      //   category.subjects = [subjectBy];
      // }
      if (examBy?.name) {
        category.exams = [examBy?.value];
      }

      try {
        const res = await axios.get(
          `${host}/course?category=${JSON.stringify(
            category
          )}&name=${searchText}&location=${locationBy || locationQuery}${
            type ? `&classtype=${type}` : ""
          }${ratings ? `&lrating=${ratings}&hrating=${ratings}` : ""}&limit=50`
        );
        // setPaginationButton(res?.data?.count);

        dispatch(setFilteredCourses(res?.data?.message));
        setTotalCount(res?.data?.totalCount);
        setCourse(res?.data?.message);
        setCurrentInstituteCourse(res?.data?.message);
      } catch (err) {
        toast.error(err.message);
      }
    };

    if (
      searchText?.length ||
      type ||
      ratings?.length ||
      examBy?.name ||
      Object.keys(search).length ||
      search?.name?.length === 0
    ) {
      run();
    }
  }, [searchText, examBy, search, type, ratings]);

  useEffect(() => {
    if (classBy) {
      setCurrentInstituteCourse(
        course.filter((a) => a.category.classes.includes(classBy))
      );
      dispatch(
        setFilteredCourses(
          course.filter((a) => a.category.classes.includes(classBy))
        )
      );
    }
    if (classBy === "") {
      setCurrentInstituteCourse(course);
      dispatch(setFilteredCourses(course));
    }
  }, [course, classBy]);

  // useEffect(() => {
  //   if (ratings) {
  //     setCurrentInstituteCourse(course.filter((a) => a.rating === ratings));
  //     setInstitutes(allInstitutes.filter((a) => a.rating === ratings));
  //     dispatch(
  //       setFilteredInstitutes(allInstitutes.filter((a) => a.rating === ratings))
  //     );
  //     dispatch(setFilteredCourses(course.filter((a) => a.rating === ratings)));
  //   }
  //   if (ratings === "") {
  //     setCurrentInstituteCourse(course);
  //     setInstitutes(allInstitutes);
  //     dispatch(setFilteredInstitutes(allInstitutes));
  //     dispatch(setFilteredCourses(course));
  //   }
  // }, [course, ratings, allInstitutes]);

  useEffect(() => {
    if (type) {
      setCurrentInstituteCourse(course.filter((a) => a.classtype === type));
      setInstitutes(allInstitutes.filter((a) => a.classmode === type));
      dispatch(
        setFilteredInstitutes(allInstitutes.filter((a) => a.classmode === type))
      );
      dispatch(setFilteredCourses(course.filter((a) => a.classtype === type)));
    }
    if (type === "") {
      setCurrentInstituteCourse(course);
      setInstitutes(allInstitutes);
      dispatch(setFilteredInstitutes(allInstitutes));
      dispatch(setFilteredCourses(course));
    }
  }, [course, type, allInstitutes]);

  useEffect(() => {
    if (state) {
      setCurrentInstituteCourse(
        course?.filter((a) =>
          a?.institute?.area_tags.includes(state.toLowerCase())
        )
      );
      setInstitutes(
        allInstitutes.filter((a) => a.area_tags.includes(state.toLowerCase()))
      );
      dispatch(
        setFilteredInstitutes(
          allInstitutes.filter((a) => a.area_tags.includes(state.toLowerCase()))
        )
      );
      dispatch(
        setFilteredCourses(
          course?.filter((a) =>
            a?.institute?.area_tags.includes(state.toLowerCase())
          )
        )
      );
    }
    if (!state) {
      setCurrentInstituteCourse(course);
      setInstitutes(allInstitutes);
      dispatch(setFilteredInstitutes(allInstitutes));
      dispatch(setFilteredCourses(course));
    }
  }, [course, state, allInstitutes]);

  const [topLocationData, setTopLocationData] = useState([]);

  useEffect(() => {
    try {
      axios
        .get(`${host}/locations?state=${state}&name=${locationName}&limit=100`)
        .then(function (response) {
          setTopLocationData(response.data.message);
        });
    } catch (err) {}
  }, [state, locationName]);

  const [locations, setLocations] = useState([]);

  useEffect(() => {
    let uniqueIds = [];

    const unique = topLocationData?.filter((element) => {
      const isDuplicate = uniqueIds.includes(element.name);

      if (!isDuplicate) {
        uniqueIds.push({
          name: element.name,
          value: element.name,
        });

        return true;
      }

      return false;
    });

    uniqueIds.push({
      name: "Delhi",
      value: "Delhi",
    });

    setLocations(uniqueIds);
  }, [topLocationData]);

  let domNode = useClickOutside(() => {
    setSearchShow(false);
  });

  // useEffect(() => {
  //   if (searchText) {
  //     setInstitutes(
  //       allInstitutes.filter((a) =>
  //         a.name.toLowerCase().includes(searchText.toLowerCase())
  //       )
  //     );
  //     dispatch(
  //       setFilteredInstitutes(
  //         allInstitutes.filter((a) =>
  //           a.name.toLowerCase().includes(searchText.toLowerCase())
  //         )
  //       )
  //     );
  //   }
  //   if (searchText === "") {
  //     setInstitutes(allInstitutes);
  //     dispatch(setFilteredInstitutes(allInstitutes));
  //   }
  // }, [course, allInstitutes, searchText]);

  const [searchData, setSearchData] = useState([]);

  useEffect(() => {
    if (searchText.length) {
      const run = async () => {
        try {
          const res = await axios.get(
            `${url}&name=${searchText}&limit=${limit}&skip=${skip * 15}`
          );
          setSearchData(res?.data?.message);
          setPaginationButton(Math.ceil(res?.data?.count / 15));
        } catch (err) {
          toast.error(err.message);
        }
      };
      run();
    }
  }, [searchText, skip, limit, url]);

  return (
    <div className={`p-5 sm:p-10`}>
      <div
        className={`${
          darkMode
            ? "visible fixed inset-0 bg-black opacity-50 z-30"
            : "invisible"
        }`}
      ></div>
      <div className="md:flex justify-between items-center my-5">
        <p className=" md:text-[38px] text-[28px] text-[#1D2939]">
          Search Result of{" "}
          <span className="text-primary">{search?.name || locationQuery}</span>
        </p>
        <div className="search relative">
          {" "}
          <div
            className={` shrink md:w-96 px-3 py-2    rounded-md text-base font-normal text-slate bg-white bg-clip-padding bg-no-repeat border-2 border-solid border-light-gray first-letter:transition ease-in-out flex items-center justify-between `}
          >
            <input
              type="text"
              placeholder="Search Institute"
              autoFocus
              className="text-xl bg-white  focus:outline-none w-full"
              defaultValue={searchText || ""}
              onChange={(e) => {
                setSearchText(e.target.value);
              }}
            />
            <FiSearch
              onClick={(e) => {
                handleSearch();
                e.stopPropagation();
              }}
              className="text-gray text-xl cursor-pointer"
            />
          </div>
          {searchText.length > 0 ? (
            <div className="absolute left-0 z-10 mt-2 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none ">
              <div
                className="p-1 divide-y divide-gray/20 max-h-[300px] overflow-y-scroll"
                role="none"
              >
                {searchData?.map((element, idx) => {
                  return (
                    <div
                      key={idx}
                      className={`flex text-[#000000]
                         cursor-pointer  items-center`}
                      onClick={() => {
                        router.push(`/institute/${element.slug}`);
                      }}
                    >
                      <img
                        src={
                          element?.images?.length
                            ? `https://cdn.ostello.co.in/${element?.images[0]?.key}`
                            : instituteImage.src
                        }
                        className="w-[40px] h-[40px]"
                        alt=""
                      />
                      <p className={`  text-[15px]  px-4 py-2 `}>
                        {element.name}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
      <div className=" top-[109px]  bg-white p-2">
        <div className=" md:flex grid grid-cols-2 gap-2  items-center my-5">
          <div className={`relative my-1 bg-white ${sortShow ? " z-40" : ""}`}>
            <p
              onClick={(e) => {
                setSortShow(!sortShow);
                setRatingShow(false);
                setTypeShow(false);
                setLocationShow(false);
                setSubjectShow(false);
                setExamShow(false);
                setCategoryShow(false);
                setStateShow(false);
                setClassShow(false);
                handleBgColorChange();
                e.stopPropagation();
              }}
              className={`flex w-full justify-between md:w-36 items-center  cursor-pointer border-4 border-solid border-primary  bg-white  p-2 ${
                sortShow ? " z-40" : ""
              }`}
            >
              <div
                className={` text-primary text-[13px] font-bold flex items-center`}
              >
                {sortBy ? sortBy : "Sort By"}

                <FaUniversity className="ml-2" />
              </div>
              {sortShow ? (
                <GoChevronDown className="ml-1 text-primary text-[13px] rotate-180" />
              ) : (
                <GoChevronDown className="ml-1 text-primary text-[13px]" />
              )}
            </p>
            {sortShow ? (
              <>
                {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                <div
                  className={`absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none `}
                >
                  <div className="realtive ">
                    <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                    <div className="py-1 divide-y divide-gray/20" role="none">
                      {sortData?.map((element, idx) => {
                        return (
                          <div
                            key={idx}
                            className={`flex ${
                              sortBy === element.name
                                ? "text-primary"
                                : "text-[#000000]"
                            }   justify-between cursor-pointer  items-center`}
                            onClick={() => {
                              setSortBy(element.name);
                            }}
                          >
                            <p className={`  text-[13px]  px-4 py-2 `}>
                              {element.name}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              ""
            )}
          </div>

          <div className={`relative my-1 ${stateShow ? " z-40" : ""}`}>
            <p
              onClick={(e) => {
                setStateShow(!stateShow);
                setLocationShow(false);
                setSortShow(false);
                setRatingShow(false);
                setTypeShow(false);
                setSubjectShow(false);
                setExamShow(false);
                setCategoryShow(false);
                setClassShow(false);
                handleBgColorChange();
                e.stopPropagation();
              }}
              className="flex w-full justify-between  items-center  cursor-pointer border-2 border-solid border-light-gray bg-white p-2 "
            >
              <div
                className={` text-[#000000] text-[13px] font-[600px] flex items-center`}
              >
                {state ? state : "States"}

                <TbBuildingEstate className="ml-2" />
              </div>
              {stateShow ? (
                <GoChevronDown className="ml-1 text-[13px] rotate-180" />
              ) : (
                <GoChevronDown className="ml-1 text-[13px]" />
              )}
            </p>
            {stateShow ? (
              <>
                {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="reative">
                    <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                    <div className="py-1 divide-y divide-gray/20 " role="none">
                      {states?.map((element, idx) => {
                        return (
                          <div
                            key={idx}
                            className={`flex ${
                              state === element.value
                                ? "text-primary"
                                : "text-[#000000]"
                            }   justify-between cursor-pointer  items-center`}
                            onClick={() => {
                              setState(element.value);
                              setStateShow(false);
                              if (
                                (element?.value &&
                                  element?.value?.toLowerCase() === "delhi") ||
                                element?.value?.toLowerCase() === "haryana" ||
                                element?.value?.toLowerCase() ===
                                  "uttar-pradesh"
                              ) {
                              }
                              const json = {};
                              // filterByCategory(json, element.value);
                            }}
                          >
                            <p className={`  text-[13px]  px-4 py-2 `}>
                              {element.name}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              ""
            )}
          </div>

          <div className={`relative my-1 ${locationShow ? " z-40" : ""}`}>
            {locationShow ? (
              <input
                className="border-2 border-solid border-light-gray outline-none  p-2"
                onChange={(e) => setLocationName(e.target.value)}
                autoFocus
                type="text"
              />
            ) : (
              <p
                onClick={(e) => {
                  setLocationShow(!locationShow);
                  setSortShow(false);
                  setRatingShow(false);
                  setTypeShow(false);
                  setSubjectShow(false);
                  setExamShow(false);
                  setCategoryShow(false);
                  setStateShow(false);
                  setClassShow(false);
                  handleBgColorChange();
                  e.stopPropagation();
                }}
                className="flex w-full justify-between  items-center  cursor-pointer border-2 border-solid border-light-gray bg-white  p-2"
              >
                <div
                  className={` text-[#000000] text-[13px] flex items-center`}
                >
                  {locationBy
                    ? locationBy
                    : locationQuery
                    ? locationQuery
                    : "Location"}

                  <TiChartArea className="ml-2" />
                </div>
                {locationShow ? (
                  <GoChevronDown className="ml-1 text-[13px] rotate-180" />
                ) : (
                  <GoChevronDown className="ml-1 text-[13px]" />
                )}
              </p>
            )}
            {locationShow ? (
              <>
                {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="relative">
                    <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                    <div
                      className="py-1 divide-y divide-gray/20 max-h-[400px] overflow-y-scroll"
                      role="none"
                    >
                      {locations?.map((element, idx) => {
                        return (
                          <div
                            key={idx}
                            className={`flex ${
                              locationBy === element.value
                                ? "text-primary"
                                : "text-[#000000]"
                            }   justify-between cursor-pointer  items-center`}
                            onClick={(e) => {
                              e.preventDefault();
                              setLocationBy(element.value);

                              filterByLocation(element.value || locationQuery);
                              router.push(
                                `/search/${element.value
                                  ?.toLowerCase()
                                  ?.replace(/ /g, "-")}`
                              );
                            }}
                          >
                            <p className={`  text-[13px]  px-4 py-2 `}>
                              {element.name}
                            </p>
                          </div>
                        );
                      })}
                      <div
                        className={`flex ${
                          locationBy === "" ? "text-primary" : "text-[#000000]"
                        }   justify-between cursor-pointer  items-center`}
                        onClick={(e) => {
                          e.preventDefault();
                          setLocationBy("");
                          dispatch(setLocationQuery(""));
                          router.push("/search/");
                        }}
                      >
                        <p className={`  text-[13px]  px-4 py-2 `}>Clear All</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              ""
            )}
          </div>
          <div className={`relative my-1 ${typeShow ? " z-40" : ""}`}>
            <p
              onClick={(e) => {
                setTypeShow(!typeShow);
                setRatingShow(false);
                setLocationShow(false);
                setSubjectShow(false);
                setExamShow(false);
                setCategoryShow(false);
                setStateShow(false);
                setClassShow(false);
                setSortShow(false);
                handleBgColorChange();
                e.stopPropagation();
              }}
              className="flex w-full justify-between md:w-36 items-center  cursor-pointer border-2 border-solid border-light-gray bg-white  p-2 "
            >
              <div className={` text-[#000000] text-[13px] flex items-center`}>
                {type
                  ? type === 1
                    ? "Hybrid"
                    : type === 3
                    ? "Offline"
                    : "Online"
                  : "Select Type"}

                <AiOutlineSelect className="ml-2" />
              </div>
              {typeShow ? (
                <GoChevronDown className="ml-1 text-[13px] rotate-180" />
              ) : (
                <GoChevronDown className="ml-1 text-[13px]" />
              )}
            </p>
            {typeShow ? (
              <>
                {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="relative">
                    <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                    <div className="py-1 divide-y divide-gray/20" role="none">
                      {modeData
                        .filter((a) => a.type === sortBy)
                        ?.map((element, idx) => {
                          return (
                            <div
                              key={idx}
                              className={`flex ${
                                type === element.value
                                  ? "text-primary"
                                  : "text-[#000000]"
                              }   justify-between cursor-pointer  items-center`}
                              onClick={() => {
                                setType(element.value);
                              }}
                            >
                              <p className={`  text-[13px]  px-4 py-2 `}>
                                {element.name}
                              </p>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              ""
            )}
          </div>
          {sortBy === "Institutes" ? (
            <div className={`relative my-1 ${categoryShow ? " z-40" : ""}`}>
              <p
                onClick={(e) => {
                  setCategoryShow(!categoryShow);
                  setRatingShow(false);
                  setLocationShow(false);
                  setSubjectShow(false);
                  setExamShow(false);
                  setFieldShow(false);
                  setClassShow(false);
                  setSortShow(false);
                  handleBgColorChange();
                  e.stopPropagation();
                }}
                className="flex w-full justify-between  items-center  cursor-pointer border-2 border-solid border-light-gray  bg-white p-2 "
              >
                <div
                  className={` text-[#000000] text-[13px] flex items-center`}
                >
                  {category
                    ? category.split(" ").slice(0, 2).join(" ")
                    : "Select Category"}

                  <BiCategory className="ml-2" />
                </div>
                {categoryShow ? (
                  <GoChevronDown className="ml-1 text-[13px] rotate-180" />
                ) : (
                  <GoChevronDown className="ml-1 text-[13px]" />
                )}
              </p>
              {categoryShow ? (
                <>
                  <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="relative">
                      <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                      <div className="py-1 divide-y divide-gray/20" role="none">
                        {categoryData?.map((element, idx) => {
                          return (
                            <div
                              key={idx}
                              className={`flex ${
                                category === element.value
                                  ? "text-primary"
                                  : "text-[#000000]"
                              }   justify-between cursor-pointer  items-center`}
                              onClick={() => {
                                setCategory(element.value);
                                setField("");
                                setClass("");
                                let json = {};
                                if (element.value) {
                                  json = {
                                    [element.value]: {
                                      domainName: element.value,
                                    },
                                  };
                                } else {
                                  json = {};
                                }
                                // if (element.value === "Academics") {
                                //   json = {
                                //     "Junior Secondary School (Class 6-8th)": {
                                //       domainName:
                                //         "Junior Secondary School (Class 6-8th)",
                                //     },
                                //     "Higher Secondary School (Class 9-10th)": {
                                //       domainName:
                                //         "Higher Secondary School (Class 9-10th)",
                                //     },
                                //     "Senior Secondary School (Class 11-12th)": {
                                //       domainName:
                                //         "Senior Secondary School (Class 11-12th)",
                                //     },
                                //   };
                                // } else if (element.value === "Humanities") {
                                //   json = {
                                //     "Senior Secondary School (Class 11-12th)": {
                                //       streams: ["Arts/Humanities"],
                                //     },
                                //   };
                                // } else if (element.value === "Commerce") {
                                //   json = {
                                //     "Senior Secondary School (Class 11-12th)": {
                                //       streams: ["Commerce"],
                                //     },
                                //   };
                                // } else if (element.value === "Medical") {
                                //   json = {
                                //     "Competitive Exams": {
                                //       fields: ["Medical"],
                                //     },
                                //   };
                                // } else if (element.value === "Engineering") {
                                //   json = {
                                //     "Competitive Exams": {
                                //       fields: ["Engineering"],
                                //     },
                                //   };
                                // } else if (element.value === "Law") {
                                //   json = {
                                //     "Competitive Exams": {
                                //       fields: ["Law"],
                                //     },
                                //   };
                                // } else if (element.value === "Skill") {
                                //   3;
                                //   json = {
                                //     "Skill Based Courses": {
                                //       skills: ["Skill Based"],
                                //     },
                                //   };
                                // } else {
                                //   json = {};
                                // }

                                filterByCategory(json);
                              }}
                            >
                              <p className={`  text-[13px]  px-4 py-2 `}>
                                {element.name}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                ""
              )}
            </div>
          ) : (
            ""
          )}
          {category !== "Classes 5th-6th" &&
          category !== "Classes 7th-8th" &&
          category !== "Higher Secondary School (Class 9-10th)" &&
          category !== "Senior Secondary School (Class 11-12th)" &&
          category !== "" &&
          category !== null ? (
            <div className={`relative my-1 ${fieldShow ? " z-40" : ""}`}>
              <p
                onClick={(e) => {
                  setFieldShow(!fieldShow);
                  setCategoryShow(false);
                  setRatingShow(false);
                  setLocationShow(false);
                  setSubjectShow(false);
                  setExamShow(false);
                  setClassShow(false);
                  setSortShow(false);
                  handleBgColorChange();
                  e.stopPropagation();
                }}
                className="flex w-full justify-between md:w-36 items-center  cursor-pointer border-2 border-solid border-light-gray bg-white  p-2 "
              >
                <p className={` text-[#000000] text-[13px] `}>
                  {field
                    ? field.split(" ").slice(0, 2).join(" ")
                    : "Select Field"}
                </p>
                {fieldShow ? (
                  <GoChevronDown className="ml-1 text-[13px] rotate-180" />
                ) : (
                  <GoChevronDown className="ml-1 text-[13px]" />
                )}
              </p>
              {fieldShow ? (
                <>
                  <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="relative">
                      <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                      <div
                        className="py-1 divide-y divide-gray/20 max-h-[300px] h-full overflow-y-scroll"
                        role="none"
                      >
                        {categoryData
                          .find((a) => a.value === category)
                          ?.field?.map((element, idx) => {
                            return (
                              <div
                                key={idx}
                                className={`flex ${
                                  field === element
                                    ? "text-primary"
                                    : "text-[#000000]"
                                }   justify-between cursor-pointer  items-center `}
                                onClick={() => {
                                  setField(element);
                                  let json = {};
                                  if (element) {
                                    json = {
                                      [category]: {
                                        [categoryData.find(
                                          (a) => a.value === category
                                        ).type]: [element],
                                      },
                                    };
                                  } else {
                                    json = {};
                                  }
                                  // if (element.value === "Academics") {
                                  //   json = {
                                  //     "Junior Secondary School (Class 6-8th)": {
                                  //       domainName:
                                  //         "Junior Secondary School (Class 6-8th)",
                                  //     },
                                  //     "Higher Secondary School (Class 9-10th)": {
                                  //       domainName:
                                  //         "Higher Secondary School (Class 9-10th)",
                                  //     },
                                  //     "Senior Secondary School (Class 11-12th)": {
                                  //       domainName:
                                  //         "Senior Secondary School (Class 11-12th)",
                                  //     },
                                  //   };
                                  // } else if (element.value === "Humanities") {
                                  //   json = {
                                  //     "Senior Secondary School (Class 11-12th)": {
                                  //       streams: ["Arts/Humanities"],
                                  //     },
                                  //   };
                                  // } else if (element.value === "Commerce") {
                                  //   json = {
                                  //     "Senior Secondary School (Class 11-12th)": {
                                  //       streams: ["Commerce"],
                                  //     },
                                  //   };
                                  // } else if (element.value === "Medical") {
                                  //   json = {
                                  //     "Competitive Exams": {
                                  //       fields: ["Medical"],
                                  //     },
                                  //   };
                                  // } else if (element.value === "Engineering") {
                                  //   json = {
                                  //     "Competitive Exams": {
                                  //       fields: ["Engineering"],
                                  //     },
                                  //   };
                                  // } else if (element.value === "Law") {
                                  //   json = {
                                  //     "Competitive Exams": {
                                  //       fields: ["Law"],
                                  //     },
                                  //   };
                                  // } else if (element.value === "Skill") {
                                  //   3;
                                  //   json = {
                                  //     "Skill Based Courses": {
                                  //       skills: ["Skill Based"],
                                  //     },
                                  //   };
                                  // } else {
                                  //   json = {};
                                  // }

                                  filterByCategory(json);
                                }}
                              >
                                <p className={`  text-[13px]  px-4 py-2 `}>
                                  {element}
                                </p>
                              </div>
                            );
                          })}
                        <div
                          className={`flex ${
                            field === "" ? "text-primary" : "text-[#000000]"
                          }   justify-between cursor-pointer  items-center `}
                          onClick={() => {
                            setField("");

                            let json = {
                              [category]: { domainName: category },
                            };

                            filterByCategory(json);
                          }}
                        >
                          <p className={`  text-[13px]  px-4 py-2 `}>Clear</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                ""
              )}
            </div>
          ) : (
            ""
          )}

          {search?.type !== "exam" ? (
            <>
              {category === "Classes 5th-6th" ||
              category === "Classes 7th-8th" ||
              category === "Higher Secondary School (Class 9-10th)" ||
              category === "Senior Secondary School (Class 11-12th)" ||
              sortBy === "Courses" ? (
                <div className={`relative my-1 ${classShow ? " z-40" : ""}`}>
                  <p
                    onClick={(e) => {
                      setClassShow(!classShow);
                      setTypeShow(false);
                      setCategoryShow(false);
                      setRatingShow(false);
                      setLocationShow(false);
                      setSubjectShow(false);
                      setExamShow(false);
                      setSortShow(false);
                      handleBgColorChange();
                      e.stopPropagation();
                    }}
                    className="flex w-full justify-between md:w-36 items-center  cursor-pointer border-2 border-solid border-light-gray bg-white  p-2"
                  >
                    <p className={` text-[#000000] text-[13px] `}>
                      {classBy ? classBy : "Select Class"}
                    </p>
                    {classShow ? (
                      <GoChevronDown className="ml-1 text-[13px] rotate-180" />
                    ) : (
                      <GoChevronDown className="ml-1 text-[13px]" />
                    )}
                  </p>
                  {classShow ? (
                    <>
                      {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                      <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="relative">
                          <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                          <div
                            className="py-1 divide-y divide-gray/20 max-h-[400px] overflow-y-scroll"
                            role="none"
                          >
                            {classData
                              ?.filter((a) => a?.streams?.includes(category))
                              .map((element, idx) => {
                                return (
                                  <div
                                    key={idx}
                                    className={`flex ${
                                      classBy === element.value
                                        ? "text-primary"
                                        : "text-[#000000]"
                                    }   justify-between cursor-pointer  items-center`}
                                    onClick={() => {
                                      setClassBy(element.value);

                                      if (
                                        !search?.name?.length ||
                                        Object.keys(search).length
                                      ) {
                                        let json = {};
                                        if (element.value.length) {
                                          if (
                                            element?.value?.toString() ==
                                              "Class 11" ||
                                            element?.value?.toString() ==
                                              "Class 12"
                                          ) {
                                            json = {
                                              "Senior Secondary School (Class 11-12th)":
                                                {
                                                  domainName:
                                                    "Senior Secondary School (Class 11-12th)",
                                                },
                                            };
                                          }
                                          if (
                                            element?.value?.toString() ==
                                              "Class 9" ||
                                            element?.value?.toString() ==
                                              "Class 10"
                                          ) {
                                            json = {
                                              "Higher Secondary School (Class 9-10th)":
                                                {
                                                  classes: [
                                                    element?.value?.toString(),
                                                  ],
                                                },
                                            };
                                          }
                                          if (
                                            element?.value?.toString() ==
                                              "Class 1" ||
                                            element?.value?.toString() ==
                                              "Class 2" ||
                                            element?.value?.toString() ==
                                              "Class 3" ||
                                            element?.value?.toString() ==
                                              "Class 4" ||
                                            element?.value?.toString() ==
                                              "Class 5" ||
                                            element?.value?.toString() ==
                                              "Class 6"
                                          ) {
                                            json = {
                                              "Classes 5th-6th": {
                                                classes: [
                                                  element?.value?.toString(),
                                                ],
                                              },
                                            };
                                          }
                                          if (
                                            element?.value?.toString() ==
                                              "Class 7" ||
                                            element?.value?.toString() ==
                                              "Class 8"
                                          ) {
                                            json = {
                                              "Classes 7th-8th": {
                                                classes: [
                                                  element?.value?.toString(),
                                                ],
                                              },
                                            };
                                          }
                                        }
                                        filterByCategory(json);
                                      }
                                    }}
                                  >
                                    <p className={`  text-[13px]  px-4 py-2 `}>
                                      {element.name}
                                    </p>
                                  </div>
                                );
                              })}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    ""
                  )}
                </div>
              ) : (
                ""
              )}
              {/* <div className="relative  my-1"> */}
              {/* subjects name */}

              {/* <p
                onClick={(e) => {
                  setSubjectShow(!subjectShow);
                  setExamShow(false);
                  setTypeShow(false);
                  setExamShow(false);
                  setRatingShow(false);
                  setLocationShow(false);
                  setClassShow(false);
                  setSortShow(false);
                  e.stopPropagation();
                }}
                className="flex w-full justify-between w-44 items-center  cursor-pointer border-2 border-solid border-light-gray  p-3 "
              >
                <p className={` text-[#000000] text-[13px] `}>
                  {" "}
                  {subjectBy ? subjectBy.split("/")[1] : "Select Subject"}
                </p>
                {subjectShow ? (
                  <GoChevronDown className="ml-1 text-[13px] rotate-180" />
                ) : (
                  <GoChevronDown className="ml-1 text-[13px]" />
                )}
              </p> */}

              {/* {subjectShow ? (
                  <>
 
                    <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div
                        className="py-1 divide-y divide-gray/20 max-h-[400px] overflow-y-scroll"
                        role="none"
                      >
                        {subjectData
                          .filter((a) => a?.streams?.includes(subjectStreams))
                          ?.map((element, idx) => {
                            return (
                              <div
                                key={idx}
                                className={`flex ${
                                  subjectBy === element.value
                                    ? "text-primary"
                                    : "text-[#000000]"
                                }   justify-between cursor-pointer  items-center`}
                                onClick={() => {
                                  setSubjectBy(element.value);

                                  if (
                                    streams === "Humanities" ||
                                    streams === "Commerce"
                                  ) {
                                    let json;
                                    if (element.value.length) {
                                      json = {
                                        "Senior Secondary School (Class 11-12th)":
                                          {
                                            subjectsForStreams: {
                                              [element.streams]: [element.name],
                                            },
                                          },
                                      };
                                    }
                                    if (!element.value.length) {
                                      json = {
                                        "Senior Secondary School (Class 11-12th)":
                                          {
                                            streams: [streams],
                                          },
                                      };
                                    }
                                    filterByCategory(json);
                                  }
                                }}
                              >
                                <p className={`  text-[13px]  px-4 py-2 `}>
                                  {element.name}
                                </p>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </>
                ) : (
                  ""
                )} */}
              {/* </div> */}

              {classBy === "Class 11" ||
              (classBy === "Class 12" &&
                category === "Senior Secondary School (Class 11-12th)") ? (
                <div
                  className={`relative my-1 bg-white ${
                    streamShow ? " z-40" : ""
                  }`}
                >
                  <p
                    onClick={(e) => {
                      setStreamShow(!streamShow);
                      setTypeShow(false);
                      setRatingShow(false);
                      setLocationShow(false);
                      setStateShow(false);
                      setSubjectShow(false);
                      handleBgColorChange();
                      setExamShow(false);
                      setCategoryShow(false);
                      setSortShow(false);
                      e.stopPropagation();
                    }}
                    className="flex w-full justify-between w-44 items-center  cursor-pointer border-2 border-solid border-light-gray  p-2 "
                  >
                    <p className={` text-[#000000] text-[14px] `}>
                      {streamBy ? streamBy : "Select Stream"}
                    </p>
                    {streamShow ? (
                      <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                    ) : (
                      <GoChevronDown className="ml-1 text-[14px]" />
                    )}
                  </p>
                  {streamShow ? (
                    <>
                      {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                      <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="relative">
                          <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                          <div
                            className="py-1 divide-y divide-gray/20 max-h-[400px] overflow-y-scroll"
                            role="none"
                          >
                            {streamData
                              // .filter((a) => a?.streams?.includes(streams))
                              ?.map((element, idx) => {
                                return (
                                  <div
                                    key={idx}
                                    className={`flex ${
                                      classBy === element.value
                                        ? "text-primary"
                                        : "text-[#000000]"
                                    }   justify-between cursor-pointer  items-center`}
                                    onClick={() => {
                                      setStreamBy(element.value);
                                      setStreamShow(false);
                                      let json = {};
                                      if (element.value.length) {
                                        json = {
                                          "Senior Secondary School (Class 11-12th)":
                                            {
                                              streams: [element.value],
                                            },
                                        };
                                      } else {
                                        json = {
                                          [category]: {
                                            domainName: category,
                                          },
                                        };
                                      }
                                      filterByCategory(
                                        json,
                                        locationBy.length
                                          ? locationBy
                                          : meta_area
                                      );
                                    }}
                                  >
                                    <p className={`  text-[14px]  px-4 py-2 `}>
                                      {element.name}
                                    </p>
                                  </div>
                                );
                              })}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    ""
                  )}
                </div>
              ) : (
                ""
              )}
              {sortBy !== "Courses" ? (
                <>
                  {category === "Senior Secondary School (Class 11-12th)" ||
                  category === "Higher Secondary School (Class 9-10th)" ||
                  category === "Classes 5th-6th" ||
                  category === "Classes 7th-8th" ? (
                    <>
                      {category ===
                      "Senior Secondary School (Class 11-12th)" ? (
                        <>
                          {classBy?.length ? (
                            <div
                              className={`relative my-1 bg-white ${
                                subjectShow ? " z-40" : ""
                              }`}
                            >
                              <p
                                onClick={(e) => {
                                  setSubjectShow(!subjectShow);
                                  setExamShow(false);
                                  setTypeShow(false);
                                  setExamShow(false);
                                  setRatingShow(false);
                                  setLocationShow(false);
                                  handleBgColorChange();
                                  setStateShow(false);
                                  setClassShow(false);
                                  setSortShow(false);
                                  e.stopPropagation();
                                }}
                                className="flex w-full justify-between w-44 items-center  cursor-pointer border-2 border-solid border-light-gray  p-2 "
                              >
                                <p className={` text-[#000000] text-[14px] `}>
                                  {" "}
                                  {subjectBy ? subjectBy : "Select Subject"}
                                </p>
                                {subjectShow ? (
                                  <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                                ) : (
                                  <GoChevronDown className="ml-1 text-[14px]" />
                                )}
                              </p>
                              {subjectShow ? (
                                <>
                                  <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                    <div className="relative">
                                      <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                                      <div
                                        className="py-1 divide-y divide-gray/20 max-h-[400px] overflow-y-scroll"
                                        role="none"
                                      >
                                        {AllSubjectData.filter(
                                          (a) => a?.name === category
                                        )
                                          .find((a) =>
                                            a.type.includes(streamBy)
                                          )
                                          ?.subjects?.map((element, idx) => {
                                            return (
                                              <div
                                                key={idx}
                                                className={`flex ${
                                                  subjectBy === element
                                                    ? "text-primary"
                                                    : "text-[#000000]"
                                                }   justify-between cursor-pointer  items-center`}
                                                onClick={(e) => {
                                                  setSubjectShow(false);
                                                  setSubjectBy(element);
                                                  let json;
                                                  if (
                                                    category ===
                                                    "Senior Secondary School (Class 11-12th)"
                                                  ) {
                                                    json = {
                                                      "Senior Secondary School (Class 11-12th)":
                                                        {
                                                          subjectsForStreams: {
                                                            [streamBy]: [
                                                              element,
                                                            ],
                                                          },
                                                        },
                                                    };
                                                  } else {
                                                    if (classBy !== "") {
                                                      json = {
                                                        [category]: {
                                                          classes: [classBy],
                                                          subjects: [element],
                                                        },
                                                      };
                                                    } else {
                                                      json = {
                                                        [category]: {
                                                          subjects: [element],
                                                        },
                                                      };
                                                    }
                                                  }
                                                  filterByCategory(
                                                    json,
                                                    locationBy.length
                                                      ? locationBy
                                                      : meta_area
                                                  );
                                                }}
                                              >
                                                <p
                                                  className={`  text-[14px]  px-4 py-2 `}
                                                >
                                                  {element}
                                                </p>
                                              </div>
                                            );
                                          })}
                                      </div>
                                    </div>
                                  </div>
                                </>
                              ) : (
                                ""
                              )}
                            </div>
                          ) : (
                            ""
                          )}
                        </>
                      ) : (
                        <div
                          className={`relative my-1 bg-white ${
                            subjectShow ? " z-40" : ""
                          }`}
                        >
                          <p
                            onClick={(e) => {
                              setSubjectShow(!subjectShow);
                              setExamShow(false);
                              setTypeShow(false);
                              setExamShow(false);
                              setRatingShow(false);
                              setLocationShow(false);
                              handleBgColorChange();
                              setStateShow(false);
                              setClassShow(false);
                              setSortShow(false);
                              e.stopPropagation();
                            }}
                            className="flex w-full justify-between w-44 items-center  cursor-pointer border-2 border-solid border-light-gray  p-2 "
                          >
                            <p className={` text-[#000000] text-[14px] `}>
                              {" "}
                              {subjectBy ? subjectBy : "Select Subject"}
                            </p>
                            {subjectShow ? (
                              <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                            ) : (
                              <GoChevronDown className="ml-1 text-[14px]" />
                            )}
                          </p>
                          {subjectShow ? (
                            <>
                              <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                <div className="relative">
                                  <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                                  <div
                                    className="py-1 divide-y divide-gray/20 max-h-[400px] overflow-y-scroll"
                                    role="none"
                                  >
                                    {AllSubjectData.filter(
                                      (a) => a?.name === category
                                    )
                                      .find((a) => a.type.includes(streamBy))
                                      ?.subjects?.map((element, idx) => {
                                        return (
                                          <div
                                            key={idx}
                                            className={`flex ${
                                              subjectBy === element
                                                ? "text-primary"
                                                : "text-[#000000]"
                                            }   justify-between cursor-pointer  items-center`}
                                            onClick={() => {
                                              setSubjectShow(false);
                                              setSubjectBy(element);
                                              let json;
                                              if (
                                                category ===
                                                "Senior Secondary School (Class 11-12th)"
                                              ) {
                                                json = {
                                                  "Senior Secondary School (Class 11-12th)":
                                                    {
                                                      subjectsForStreams: {
                                                        [streamBy]: [element],
                                                      },
                                                    },
                                                };
                                              } else {
                                                if (classBy !== "") {
                                                  json = {
                                                    [category]: {
                                                      classes: [classBy],
                                                      subjects: [element],
                                                    },
                                                  };
                                                } else {
                                                  json = {
                                                    [category]: {
                                                      subjects: [element],
                                                    },
                                                  };
                                                }
                                              }
                                              filterByCategory(
                                                json,
                                                locationBy.length
                                                  ? locationBy
                                                  : meta_area
                                              );
                                            }}
                                          >
                                            <p
                                              className={`  text-[14px]  px-4 py-2 `}
                                            >
                                              {element}
                                            </p>
                                          </div>
                                        );
                                      })}
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            ""
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    ""
                  )}
                </>
              ) : (
                ""
              )}
            </>
          ) : (
            ""
          )}

          {search?.type === "exam" || category === "Competitive Exams" ? (
            <div className={`relative my-1 ${examShow ? " z-40" : ""}`}>
              <p
                onClick={(e) => {
                  setSubjectShow(false);
                  setExamShow(!examShow);
                  setTypeShow(false);
                  setRatingShow(false);
                  setLocationShow(false);
                  setClassShow(false);
                  setSortShow(false);
                  setCategoryShow(false);
                  handleBgColorChange();
                  e.stopPropagation();
                }}
                className="flex w-full justify-between w-44 items-center  cursor-pointer border-2 border-solid border-light-gray bg-white p-3 "
              >
                <p className={` text-[#000000] text-[13px] `}>
                  {examBy ? examBy : "Select Exams"}
                </p>
                {examShow ? (
                  <GoChevronDown className="ml-1 text-[13px] rotate-180" />
                ) : (
                  <GoChevronDown className="ml-1 text-[13px]" />
                )}
              </p>
              {examShow ? (
                <>
                  {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                  <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="relative">
                      <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                      <div
                        className="py-1 divide-y divide-gray/20 max-h-[300px] h-full overflow-y-scroll"
                        role="none"
                      >
                        {examsData
                          .find((a) => a.value === field)
                          ?.exams?.map((element, idx) => {
                            return (
                              <div
                                key={idx}
                                className={`flex ${
                                  examBy === element
                                    ? "text-primary"
                                    : "text-[#000000]"
                                }   justify-between cursor-pointer  items-center `}
                                onClick={() => {
                                  setExamBy(element);
                                  let json = {};
                                  if (element) {
                                    json = {
                                      [category]: {
                                        examsPerFields: [element],
                                      },
                                    };
                                  } else {
                                    json = {};
                                  }

                                  filterByCategory(json);
                                }}
                              >
                                <p className={`  text-[13px]  px-4 py-2 `}>
                                  {element}
                                </p>
                              </div>
                            );
                          })}
                        <div
                          className={`flex ${
                            examBy === "" ? "text-primary" : "text-[#000000]"
                          }   justify-between cursor-pointer  items-center `}
                          onClick={() => {
                            setExamBy("");
                            let json = {
                              [category]: {
                                [categoryData.find((a) => a.value === category)
                                  .type]: [field],
                              },
                            };

                            filterByCategory(json);
                          }}
                        >
                          <p className={`  text-[13px]  px-4 py-2 `}>
                            Clear ALL
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                ""
              )}
            </div>
          ) : (
            ""
          )}
          <div className={`relative my-1 ${ratingShow ? " z-40" : ""}`}>
            <p
              onClick={(e) => {
                setRatingShow(!ratingShow);
                setTypeShow(false);
                setLocationShow(false);
                setSubjectShow(false);
                setExamShow(false);
                setClassShow(false);
                setSortShow(false);
                setCategoryShow(false);
                handleBgColorChange();
                e.stopPropagation();
              }}
              className="flex w-full justify-between items-center md:w-28 cursor-pointer border-2 border-solid border-light-gray bg-white  p-2"
            >
              <div className={` text-[#000000] text-[13px] flex items-center`}>
                {ratings ? `${ratings} Star` : "Ratings"}

                <AiFillStar className="ml-2" />
              </div>
              {ratingShow ? (
                <GoChevronDown className="ml-1 text-[13px] rotate-180" />
              ) : (
                <GoChevronDown className="ml-1 text-[13px]" />
              )}
            </p>
            {ratingShow ? (
              <>
                {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                <div className="absolute left-0 z-10 mt-5 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="relative">
                    <div className="left-[39px] absolute top-[-12px] transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white "></div>
                    <div className="py-1 divide-y divide-gray/20" role="none">
                      <div
                        className={`flex  ${
                          ratings === 5 ? "text-primary" : "text-[#000000]"
                        } justify-between cursor-pointer  items-center`}
                        onClick={() => {
                          setRatings(5);
                        }}
                      >
                        <p className={`  text-[13px]  px-4 py-2 `}>5 star</p>
                        <Rating
                          className={`mr-2`}
                          name="read-only"
                          value={5}
                          size="small"
                          readOnly
                        />
                      </div>
                      <div
                        onClick={() => {
                          setRatings(4);
                        }}
                        className={`flex   ${
                          ratings === 4 ? "text-primary" : "text-[#000000]"
                        } justify-between cursor-pointer  items-center`}
                      >
                        <p className={`  text-[13px]  px-4 py-2 `}>4 star</p>
                        <Rating
                          className={`mr-2`}
                          name="read-only"
                          value={4}
                          size="small"
                          readOnly
                        />
                      </div>
                      <div
                        onClick={() => {
                          setRatings(3);
                        }}
                        className={`flex   ${
                          ratings === 3 ? "text-primary" : "text-[#000000]"
                        } justify-between cursor-pointer  items-center`}
                      >
                        <p className={`  text-[13px]  px-4 py-2 `}>3 star</p>
                        <Rating
                          className={`mr-2`}
                          name="read-only"
                          value={3}
                          size="small"
                          readOnly
                        />
                      </div>
                      <div
                        onClick={() => {
                          setRatings(2);
                        }}
                        className={`flex   ${
                          ratings === 2 ? "text-primary" : "text-[#000000]"
                        } justify-between cursor-pointer  items-center`}
                      >
                        <p className={`  text-[13px]  px-4 py-2 `}>2 star</p>
                        <Rating
                          className={`mr-2`}
                          name="read-only"
                          value={2}
                          size="small"
                          readOnly
                        />
                      </div>
                      <div
                        onClick={() => {
                          setRatings(1);
                        }}
                        className={`flex   ${
                          ratings === 1 ? "text-primary" : "text-[#000000]"
                        } justify-between cursor-pointer  items-center`}
                      >
                        <p className={`  text-[13px]  px-4 py-2 `}>1 star</p>
                        <Rating
                          className={`mr-2`}
                          name="read-only"
                          value={1}
                          size="small"
                          readOnly
                        />
                      </div>
                      <div
                        onClick={() => {
                          setRatings("");
                        }}
                        className={`flex   ${
                          ratings === "" ? "text-primary" : "text-[#000000]"
                        } justify-between cursor-pointer  items-center`}
                      >
                        <p className={`  text-[13px]  px-4 py-2 `}>Clear All</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>

      {/* Course Card */}

      {sortBy === "Courses" ? (
        <div className="grid xl:grid-cols-3 grid-cols-1 md-mx-auto gap-x-[50px] gap-y-[25px] my-10">
          {filteredCourses?.length > 0 &&
            filteredCourses
              ?.slice(0, 12)
              .map((item, key) => <CourseCard {...item} key={key} />)}
        </div>
      ) : (
        <div className="grid xl:grid-cols-3 grid-cols-1 md-mx-auto gap-x-[50px] gap-y-[25px] my-10">
          {institutes?.length > 0 &&
            institutes
              ?.slice(0, 12)
              .map((item, key) => <InstituteCard {...item} key={key} />)}
        </div>
      )}

      {/* <div className="md:p-5 container mx-auto">
        <img
          className="md:w-full md:h-full h-[120px] cursor-pointer"
          src={ninetynineImage.src}
          onClick={() => router.push("/coaching-in-99")}
          alt=""
        />
      </div> */}

      <OstelloConnect />
      <CoursesAndInstitutes
        setSkip={setSkip}
        paginationButton={paginationButton}
      />

      <div className="my-5">
        {content?.length ? (
          <div dangerouslySetInnerHTML={{ __html: content }}></div>
        ) : (
          ""
        )}
      </div>

      {/* <div className="bg-white shadow-md p-5">
        <p className="text-[18px] font-semibold mb-3">
          Explore more coworking spaces in Gurugram with Himanshu Sheakher
        </p>

        <div className="flex justify-between items-center">
          <div className="flex">
            <img
              className="w-[60px] h-[60px]"
              src="https://imglarger.com/Images/before-after/ai-image-enlarger-1-after-2.jpg"
              alt=""
            />
            <div className="ml-2">
              <p className="text-[18px] font-semibold">Himanshu Sheakher</p>
              <p>+91-813*****71</p>
            </div>
          </div>

          <div>
            <p className="bg-primary px-2 py-2 text-[20px] text-white cursor-pointer">
              Contact Himanshu
            </p>
          </div>
        </div>

        <div className="my-3">
          <p className="text-[17px]">
            Himanshu is a myHQ expert who handles coworking workspace in
            Gurugram.
          </p>

          <div className="bg-primary text-white px-3 py-2 text-[17px] my-3">
            Himanshu Sheakher and his team have helped 150+ companies find their
            coworking office spaces in Gurugram.
          </div>

          <div>
            <p className="font-semibold text-[16px]">
              Himanshu Sheakher and his team have helped 150+ companies find
              their coworking office spaces in Gurugram.
            </p>

            <div className="flex justify-between my-3">
              <div className="flex items-center">
                <div className="bg-primary p-2 rounded-full mr-2">
                  <TiTick className="text-white text-[16px]" />
                </div>
                <p className="text-[16px] font-semibold">Space Selection</p>
              </div>
              <div className="flex items-center">
                <div className="bg-primary p-2 rounded-full mr-2">
                  <TiTick className="text-white text-[16px]" />
                </div>
                <p className="text-[16px] font-semibold">Price negotiation</p>
              </div>
              <div className="flex items-center">
                <div className="bg-primary p-2 rounded-full mr-2">
                  <TiTick className="text-white text-[16px]" />
                </div>
                <p className="text-[16px] font-semibold">KYC verification</p>
              </div>
              <div className="flex items-center">
                <div className="bg-primary p-2 rounded-full mr-2">
                  <TiTick className="text-white text-[16px]" />
                </div>
                <p className="text-[16px] font-semibold">Documents as per your need</p>
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default LocationRecommended;
