// import React, { useState, useRef, useEffect } from "react";
// import Footer from "../../../components/layout/Footer";
// import Navbar from "../../../components/pages/HomeLanding/Header/Navbar";
// import BatchDetail from "../../../components/pages/BatchDetail";
// import FAQ from "../../../components/Common/FAQ";
// import DownloadOurApp from "../../../components/Common/DownloadOuyApp";
// // import LearnOstello from "../../../components/LearnOstello";
// import axios from "axios";
// import { host } from "../../../utils/constant";
// import { useRouter } from "next/router";
// import { FaChevronDown, FaChevronUp, FaLock, FaStar } from "react-icons/fa";
// import profile2User from "../../../assets/Pages/PurchaseCourse/profile-2user.png";
// import taskSquare from "../../../assets/Pages/PurchaseCourse/task-square.png";
// import crown from "../../../assets/Pages/PurchaseCourse/crown.png";
// import ranking from "../../../assets/Pages/PurchaseCourse/ranking.png";

// import DiscountButton from "../../../assets/Pages/PurchaseCourse/DiscountButton.png";

// import medalStar from "../../../assets/Pages/PurchaseCourse/medal-star.png";
// import unlimited from "../../../assets/Pages/PurchaseCourse/unlimited.png";
// import monitorMobbile from "../../../assets/Pages/PurchaseCourse/monitor-mobbile.png";
// import musicplay from "../../../assets/Pages/PurchaseCourse/music-play.png";
// import tick from "../../../assets/Pages/PurchaseCourse/tick.png";
// import Banner1 from "../../../assets/Pages/PurchaseCourse/banner1.png";
// import Banner2 from "../../../assets/Pages/PurchaseCourse/banner2.png";
// import Banner1Mobile from "../../../assets/Pages/PurchaseCourse/banner1Mobile.png";
// import Banner2Mobile from "../../../assets/Pages/PurchaseCourse/banner2Mobile.png";
// import userAvatar from "../../../assets/Pages/PurchaseCourse/avatar.png";
// import dynamic from "next/dynamic";
// import Image from "next/image";
// import CostDistribution from "../../../components/CostDistribution";
// import StudentLogin from "../../../components/StudentLogin";
// import Link from "next/link";
// import Head from "next/head";
// import ScheduleCall from "../../../components/pages/Purchase-course/ScheduleCall";
// import { useSelector } from "react-redux";
// import { authSelector } from "../../../redux/slices/authSlice";
// import { cashfree } from "../../../components/cashfree/utils";
// import { LuCheckCircle2 } from "react-icons/lu";
// import { RxCheck, RxCross2 } from "react-icons/rx";
// import BatchDetailsNew from "components/pages/BatchDetailsNew";
// const courseFeatures = [
//   { feature: "Live Interactive", ostello: true, others: "Only few" },
//   { feature: "Recorded Sessions", ostello: true, others: false },
//   { feature: "CUET Study Material", ostello: true, others: false },
//   { feature: "Personalized Doubt Solving", ostello: true, others: false },
//   { feature: "Mock Tests & PYQ's", ostello: true, others: false },
//   { feature: "Comprehensive Courses", ostello: true, others: "Only few" },
//   { feature: "Goal Based Learning", ostello: true, others: "Only few" },
//   { feature: "AI Powered Recommendations", ostello: true, others: "Only few" },
//   {
//     feature: "Connected Learning Community",
//     ostello: true,
//     others: "Only few",
//   },
// ];

// const useIntersectionObserver = (targetRef, options) => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setIsVisible(entry.isIntersecting);
//       },
//       { threshold: 0.1, ...options },
//     );

//     if (targetRef.current) {
//       observer.observe(targetRef.current);
//     }

//     return () => {
//       if (targetRef.current) {
//         observer.unobserve(targetRef.current);
//       }
//     };
//   }, [targetRef, options]);

//   return isVisible;
// };

// const PurchaseCourse = () => {
//   const { isAuthenticated } = useSelector(authSelector);

//   console.log(isAuthenticated);

//   const [isExpanded, setIsExpanded] = useState(false);
//   const [singleOnlineCourse, setSingleOnlineCourse] = useState({});
//   const [reviews, setReviews] = useState([]);
//   const [priceDistribution, setPriceDistribution] = useState(null);
//   const [discountPercentage, setDiscountPercentage] = useState();
//   const [expandedSections, setExpandedSections] = useState({});
//   const [displayCostDistribution, setDisplayCostDistribution] = useState(false);
//   const [isEnrolled, setIsEnrolled] = useState(false);
//   const [demoVideoTitle, setDemoVideoTitle] = useState("");
//   const [demoVideoURL, setDemoVideoURL] = useState("");
//   const [videoPlayerModel, setVideoPlayerModel] = useState(false);
//   const [scheduleCallModel, setScheduleCallModel] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [currentVideoUrl, setCurrentVideoUrl] = useState("");
//   const [lectures, setLectures] = useState([]);
//   const [faculty, setFaculties] = useState([]);
//   const [toppers, setToppers] = useState([]);
//   const [stream, setStream] = useState("All");

//   const toggleSection = (index) => {
//     setExpandedSections((prev) => ({
//       ...prev,
//       [index]: !prev[index],
//     }));
//   };

//   const router = useRouter();
//   const { courseId } = router.query;

//   useEffect(() => {
//     const run = async () => {
//       setStream(window.localStorage.getItem("lastStream"));

//       try {
//         // Course Details
//         const res = await axios.get(
//           `${host}/onlineCourses/public?course_id=${courseId}`,
//         );
//         setSingleOnlineCourse(
//           res?.data?.data?.length ? res?.data?.data[0] : {},
//         );

//         // Fetch Sections and Lectures
//         const fetchLectures = async () => {
//           try {
//             const res = await axios.get(
//               `${host}/onlineCourses/section/public?online_course_id=${courseId}&order_by=created_at&order=DESC`,
//             );
//             setLectures(res?.data?.data);
//           } catch (error) {}
//         };

//         //Fetch Toppers
//         const fetchToppers = async () => {
//           try {
//             const res = await axios.get(
//               `${host}/toppers?online_course_id=${courseId}`,
//             );
//             setToppers(res?.data?.data);
//           } catch (error) {}
//         };

//         // Faculties
//         const fetchFaculties = async () => {
//           try {
//             const res = await axios.get(
//               `${host}/institute/faculty?limit=20&skip=0&online_course_id=${courseId}&order_by=name&order=ASC`,
//             );
//             setFaculties(res?.data?.message);
//           } catch (error) {}
//         };

//         if (courseId) {
//           fetchFaculties();
//           fetchToppers();
//           fetchLectures();
//         }

//         if (courseId) {
//           const review = await axios.get(
//             `${host}/review?limit=20&skip=0&sortBy=recent&online_course_id=${courseId}`,
//           );
//           setReviews(review?.data?.message);
//         }

//         if (courseId) {
//           const priceRes = await axios.post(
//             `${host}/payments/order/student/oneTimeCoursePurchaseCostDistribution`,
//             {
//               online_course_id: courseId,
//               fee_payment_type: "onetime",
//             },
//           );
//           setPriceDistribution(priceRes?.data);

//           const discountPercentage =
//             ((priceRes?.data?.courseGrossPrice - priceRes?.data?.totalAmount) /
//               priceRes?.data?.courseGrossPrice) *
//             100;
//           setDiscountPercentage(Math.floor(discountPercentage));
//         }
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     run();
//   }, [courseId, isAuthenticated]);

//   const fetchDemoLecture = async (lectureId) => {
//     if (isAuthenticated) {
//       // Play Now
//       const config = {
//         headers: {
//           "Content-Type": "application/json",
//           "Access-Control-Allow-Origin": "*",
//           Authorization: `Bearer ${window.localStorage.getItem(
//             "ACCESS_TOKEN",
//           )}`,
//         },
//       };
//       try {
//         const { data } = await axios.get(
//           `${host}/onlineCourses/lecture?online_lecture_id=${lectureId}&online_course_id=${courseId}`,
//           config,
//         );
//         if (data?.data[0]?.recorded_lecture_available) {
//           const { data } = await axios.get(
//             `${host}/onlineCourses/lecture/recorded?online_lecture_id=${lectureId}&online_course_id=${courseId}`,
//             config,
//           );
//           setIsModalOpen(true);
//           setDemoVideoTitle(data?.data[0]?.name);
//           setDemoVideoURL(data?.data[0]?.video?.url);
//         }
//       } catch (error) {
//         console.error(error);
//       }
//     }
//   };

//   const demoLecture = async (name, url) => {
//     if (isAuthenticated) {
//       setIsModalOpen(true);
//       setDemoVideoTitle(name);
//       setDemoVideoURL(url);
//     }
//   };

//   useEffect(() => {
//     if (displayCostDistribution) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "auto";
//     }
//     return () => {
//       document.body.style.overflow = "auto";
//     };
//   }, [displayCostDistribution]);

//   useEffect(() => {
//     const getUserID = async () => {
//       const token = window.localStorage.getItem("ACCESS_TOKEN");

//       const config = {
//         headers: {
//           "Content-Type": "application/json",
//           "Access-Control-Allow-Origin": "*",
//           Authorization: `Bearer ${token}`,
//         },
//       };
//       try {
//         const { data } = await axios.get(`${host}/users/student/own`, config);
//         window.localStorage.setItem("USER_ID", data?.data?.id);

//         if (courseId) {
//           const course = await axios.get(
//             `${host}/onlineCourses?course_id=${courseId}`,
//             config,
//           );

//           const enrolled = course?.data?.data[0]?.enrollments?.length > 0;

//           setIsEnrolled(enrolled);
//         }
//       } catch (error) {
//         console.log(error);

//         if (error.response && error.response.status === 401) {
//           window.localStorage.removeItem("ACCESS_TOKEN");
//           console.warn("Unauthorized (401). Token removed.");
//         }
//         console.error("Error fetching price distribution:", error);
//       }
//     };

//     if (isAuthenticated) {
//       getUserID();
//     }
//   }, [courseId, isAuthenticated]);

//   const section1Ref = useRef(null);
//   const section2Ref = useRef(null);

//   const isSection1Visible = useIntersectionObserver(section1Ref, {
//     rootMargin: "0px",
//   });

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setCurrentVideoUrl("");
//   };

//   const wordLimit = 45;

//   const words = singleOnlineCourse?.description?.split(" ") || [];
//   const isLongDescription = words.length > wordLimit;

//   const startDate = new Date(singleOnlineCourse?.start_date);
//   const endDate = new Date(singleOnlineCourse?.end_date);

//   const durationInMonths =
//     (endDate.getFullYear() - startDate.getFullYear()) * 12 +
//     (endDate.getMonth() - startDate.getMonth()) +
//     (endDate.getDate() - startDate.getDate()) / 30;

//   const toggleDescription = () => {
//     setIsExpanded(!isExpanded);
//   };

//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   const getOrderID = async () => {
//     try {
//       const config = {
//         headers: {
//           "Content-Type": "application/json",
//           "Access-Control-Allow-Origin": "*",
//           Authorization: `Bearer ${window.localStorage.getItem(
//             "ACCESS_TOKEN",
//           )}`,
//         },
//       };
//       const { data } = await axios.post(
//         `${host}/payments/order/student/purchaseCourseTrial/cashfree`,
//         {
//           online_course_id: courseId,
//         },
//         config,
//       );
//       if (data) {
//         handlePayment(data?.payment_session_id, data?.order_id);
//       }
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   // TrialPurchase
//   const [loginTrialPurchase, setLoginTrialPurchase] = useState(false);
//   useEffect(() => {
//     if (loginTrialPurchase && !displayCostDistribution) {
//       getOrderID();
//       setLoginTrialPurchase(false);
//     }
//   }, [loginTrialPurchase, displayCostDistribution, getOrderID]);

//   const handlePayment = (id, orderId) => {
//     let checkoutOptions = {
//       paymentSessionId: id,
//       returnUrl: `https://www.ostello.co.in/payment/status/${orderId}?courseId=${courseId}`,
//     };
//     cashfree.checkout(checkoutOptions).then(function (result) {
//       if (result.error) {
//         alert(result.error.message);
//         router.push(`https://www.ostello.co.in/purchase-course/${courseId}`);
//         return;
//       }

//       if (result.redirect) {
//       }
//     });
//   };

//   const [expanded, setExpanded] = useState({});

//   const toggleExpand = (index) => {
//     setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
//   };

//   console.log(singleOnlineCourse);

//   return (
//     <div>
//       <Head>
//         <title>{singleOnlineCourse?.name} – Enroll Now on Ostello</title>
//         <meta
//           name="description"
//           content={`Join ${singleOnlineCourse?.name} on Ostello to master CUET. Access comprehensive lessons, expert guidance, and flexible learning schedules. Enroll today to advance your CUET UG proficiency.`}
//         />
//         <meta
//           name="keywords"
//           content={`CUET UG course, learn CUET UG, online CUET UG course, CUET UG`}
//         />
//         <meta
//           property="og:title"
//           content={`${singleOnlineCourse?.name} – Enhance Your CUET UG with Ostello`}
//         />
//         <meta
//           property="og:description"
//           content={`Join ${singleOnlineCourse?.name} on Ostello to master CUET UG.`}
//         />
//         <meta property="og:image" content={singleOnlineCourse?.image?.url} />
//         <meta
//           property="og:url"
//           content={`https://www.ostello.co.in/purchase-course/${courseId}`}
//         />
//         <meta name="twitter:card" content="summary_large_image" />
//       </Head>
//       <main>
//         <div className="md:mb-[70px] md:max-w-[1350px] mx-auto">
//           <div className="fixed top-0 z-50 bg-white md:max-w-[1350px] w-full mx-auto shadow">
//             <Navbar usingFor="merchant" text="text-[#667085]" />
//           </div>
//         </div>

//         <div className="bg-gray-100">
//           <BatchDetailsNew
//             singleOnlineCourse={singleOnlineCourse}
//             category={
//               singleOnlineCourse?.competitive_exam_course_details?.exam_name
//             }
//             subCategory={`${stream} > ${singleOnlineCourse?.name}`}
//             batchTitle={singleOnlineCourse?.name}
//             description={singleOnlineCourse?.short_description}
//             createdBy={singleOnlineCourse?.institute?.name}
//             duration={durationInMonths.toFixed(1)}
//             startDate={singleOnlineCourse?.start_date}
//             endDate={singleOnlineCourse?.end_date}
//             course={singleOnlineCourse?.name}
//             price={
//               singleOnlineCourse?.one_time_pricing_details?.gross_price -
//               (singleOnlineCourse?.one_time_pricing_details?.gross_price *
//                 singleOnlineCourse?.one_time_pricing_details
//                   ?.discount_percentage) /
//                 100
//             }
//             originalPrice={
//               singleOnlineCourse?.one_time_pricing_details?.gross_price
//             }
//             discountPercentage={
//               singleOnlineCourse?.one_time_pricing_details?.discount_percentage
//             }
//             imageUrl={singleOnlineCourse?.image?.url}
//             display_videos={singleOnlineCourse?.display_videos}
//             trial={
//               singleOnlineCourse?.pricing_type?.includes("trial")
//                 ? singleOnlineCourse?.trial_pricing_details
//                 : false
//             }
//             isEnrolled={isEnrolled}
//             onContinue={() => setDisplayCostDistribution(true)}
//             onTrialPurchase={() => {
//               if (isAuthenticated) {
//                 getOrderID();
//               } else {
//                 setLoginTrialPurchase(true);
//                 setDisplayCostDistribution(true);
//               }
//             }}
//             setVideoPlayerModel={setVideoPlayerModel}
//             demoLecture={demoLecture}
//           />
//           <div>
//             <div className="w-full  ">
//               <BatchDetail
//                 singleOnlineCourse={singleOnlineCourse}
//                 category={
//                   singleOnlineCourse?.competitive_exam_course_details?.exam_name
//                 }
//                 subCategory={`${stream} > ${singleOnlineCourse?.name}`}
//                 batchTitle={singleOnlineCourse?.name}
//                 description={singleOnlineCourse?.short_description}
//                 createdBy={singleOnlineCourse?.institute?.name}
//                 duration={durationInMonths.toFixed(1)}
//                 startDate={singleOnlineCourse?.start_date}
//                 endDate={singleOnlineCourse?.end_date}
//                 course={singleOnlineCourse?.name}
//                 price={
//                   singleOnlineCourse?.one_time_pricing_details?.gross_price -
//                   (singleOnlineCourse?.one_time_pricing_details?.gross_price *
//                     singleOnlineCourse?.one_time_pricing_details
//                       ?.discount_percentage) /
//                     100
//                 }
//                 originalPrice={
//                   singleOnlineCourse?.one_time_pricing_details?.gross_price
//                 }
//                 discountPercentage={
//                   singleOnlineCourse?.one_time_pricing_details
//                     ?.discount_percentage
//                 }
//                 imageUrl={singleOnlineCourse?.image?.url}
//                 display_videos={singleOnlineCourse?.display_videos}
//                 trial={
//                   singleOnlineCourse?.pricing_type?.includes("trial")
//                     ? singleOnlineCourse?.trial_pricing_details
//                     : false
//                 }
//                 isEnrolled={isEnrolled}
//                 onContinue={() => setDisplayCostDistribution(true)}
//                 onTrialPurchase={() => {
//                   if (isAuthenticated) {
//                     getOrderID();
//                   } else {
//                     setLoginTrialPurchase(true);
//                     setDisplayCostDistribution(true);
//                   }
//                 }}
//               />
//               <div ref={section1Ref}></div>

//               {scheduleCallModel && isAuthenticated && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//                   <div className="p-6 rounded-lg shadow-lg">
//                     <ScheduleCall
//                       type={singleOnlineCourse?.category}
//                       onClose={() => {
//                         setScheduleCallModel(false);
//                       }}
//                     />
//                   </div>
//                 </div>
//               )}

//               {!isAuthenticated &&
//               (displayCostDistribution ||
//                 videoPlayerModel ||
//                 scheduleCallModel) ? (
//                 <div
//                   className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
//                   onClick={() => setDisplayCostDistribution(false)}
//                 >
//                   <div
//                     className="p-6 rounded-lg shadow-lg"
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     <StudentLogin
//                       onClose={() => {
//                         if (displayCostDistribution) {
//                           setDisplayCostDistribution(false);
//                         }

//                         if (videoPlayerModel) {
//                           setVideoPlayerModel(false);
//                         }

//                         if (scheduleCallModel) {
//                           setScheduleCallModel(false);
//                         }
//                       }}
//                     />
//                   </div>
//                 </div>
//               ) : (
//                 displayCostDistribution && (
//                   <div
//                     className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
//                     onClick={() => setDisplayCostDistribution(false)}
//                   >
//                     <div
//                       className="relative p-6 rounded-lg shadow-lg"
//                       onClick={(e) => e.stopPropagation()}
//                     >
//                       <CostDistribution
//                         batchTitle={singleOnlineCourse?.name}
//                         imageUrl={singleOnlineCourse?.image?.url}
//                         onClose={() => setDisplayCostDistribution(false)}
//                       />
//                     </div>
//                   </div>
//                 )
//               )}

//               {/* MID Content */}
//               <div className="md:max-w-[1350px] md:flex mx-auto relative justify-between  py-2">
//                 <div className="md:w-8/12 p-4 space-y-6 ">
//                   {/* About */}
//                   <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
//                     <h2 className="text-xl md:text-2xl font-bold mb-2">
//                       About the Batch
//                     </h2>

//                     <p className="text-base md:text-xl text-[#787878] text-start">
//                       {isLongDescription && !isExpanded
//                         ? `${words.slice(0, wordLimit).join(" ")}...`
//                         : singleOnlineCourse?.description
//                             ?.split("\n")
//                             .map((line, index) => (
//                               <span key={index}>
//                                 {line}
//                                 <br />
//                               </span>
//                             ))}
//                       <button
//                         className="text-[#7D23E0]"
//                         onClick={toggleDescription}
//                       >
//                         {!isExpanded ? "show more" : "show less"}
//                       </button>
//                     </p>
//                   </div>

//                   {/* Product Highlight */}
//                   <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
//                     <h2 className="text-2xl font-semibold mb-2">
//                       Product{" "}
//                       <span className="text-[#7D23E0] ">Highlight </span>
//                     </h2>

//                     <div className=" bg-gray-50 font-sans my-5">
//                       <div className=" border-2 border-[#EAECF0] rounded-xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
//                         {/* Section Header */}

//                         {/* Highlights Grid */}
//                         <div className="grid grid-cols-1 md:grid-cols-2  gap-6 md:gap-x-8">
//                           {singleOnlineCourse?.ordered_features?.map(
//                             (highlight, index) => (
//                               <div
//                                 key={index}
//                                 // The class structure is exactly as requested in the user's snippet
//                                 className="flex items-start space-x-4 bg-white  rounded-xl  transform hover:scale-[1.02] transition duration-500 ease-in-out"
//                               >
//                                 {/* Using CheckCircle2 from lucide-react (retaining the original import) */}
//                                 <div
//                                   className="bg-primary/20 p-1 rounded-md
//                                 "
//                                 >
//                                   <RxCheck className="w-3 h-3  text-primary flex-shrink-0 " />
//                                 </div>
//                                 <p className="text-lg font-medium text-gray-700 mt-[-5px]">
//                                   {/* Accessing feature_name as requested in your snippet */}
//                                   {highlight?.feature_name}
//                                 </p>
//                               </div>
//                             ),
//                           )}
//                         </div>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                       <div className="flex flex-col items-center text-center p-4 rounded-xl border-2 border-[#EAECF0]">
//                         <div className="bg-[#EDE9FE] p-4 rounded-full mb-4">
//                           <Image
//                             src={profile2User}
//                             height={28}
//                             width={28}
//                             alt="img"
//                           />
//                         </div>
//                         <h3 className="font-bold text-base mb-1">
//                           Expert Educators
//                         </h3>
//                         <p className="text-xs text-gray-600">
//                           Learn from highly qualified Mentors of India
//                         </p>
//                       </div>

//                       {/* Updated Syllabus */}
//                       <div className="flex flex-col items-center text-center p-4 rounded-xl border-2 border-[#EAECF0]">
//                         <div className="bg-[#DBEAFE] p-4 rounded-full mb-4">
//                           <Image
//                             src={taskSquare}
//                             height={28}
//                             width={28}
//                             alt="img"
//                           />
//                         </div>
//                         <h3 className="font-bold text-base mb-1">
//                           Updated Syllabus
//                         </h3>
//                         <p className="text-xs text-gray-600">
//                           Aligned with latest CUET exam patterns
//                         </p>
//                       </div>

//                       {/* Score Booster Kits */}
//                       <div className="flex flex-col items-center text-center p-4 rounded-xl border-2 border-[#EAECF0]">
//                         <div className="bg-[#FEE2E2] p-4 rounded-full mb-4">
//                           <Image src={crown} height={28} width={28} alt="img" />
//                         </div>
//                         <h3 className="font-bold text-base mb-1">
//                           Score Booster Kits
//                         </h3>
//                         <p className="text-xs text-gray-600 ">
//                           Topic-wise shortcuts & formula sheets
//                         </p>
//                       </div>

//                       {/* Success Guarantee */}
//                       <div className="flex flex-col items-center text-center p-4 rounded-xl border-2 border-[#EAECF0]">
//                         <div className="bg-[#D1FAE5] p-4 rounded-full mb-4">
//                           <Image
//                             src={ranking}
//                             height={28}
//                             width={28}
//                             alt="img"
//                           />
//                         </div>
//                         <h3 className="font-bold text-base mb-1">
//                           Success Guarantee
//                         </h3>
//                         <p className="text-xs text-gray-600">
//                           Free repeat batch if you don't clear CUET
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                   {/* Course Feature */}
//                   <div className="max-w-[850px] mx-auto py-4 md:p-4">
//                     <table className="w-full text-left border-collapse border-1 rounded-md border-[#EAECF0]">
//                       <thead>
//                         <tr>
//                           <th className="p-2 md:p-4 text-sm md:text-lg font-semibold">
//                             Course Features
//                           </th>
//                           <th className="p-2 md:p-4 text-sm md:text-lg font-semibold text-center">
//                             Ostello
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {courseFeatures.map((row, index) => (
//                           <tr key={index}>
//                             <td className="p-2 md:p-4 text-sm md:text-base">
//                               {row.feature}
//                             </td>
//                             <td className="p-2 md:p-4  mr-4  ">
//                               <div className="w-full flex justify-center items-center">
//                                 <Image
//                                   src={tick}
//                                   height={20}
//                                   width={20}
//                                   alt="tick"
//                                 />
//                               </div>
//                             </td>
//                           </tr>
//                         ))}

//                         <tr>
//                           <td className="p-2 md:p-4 font-semibold text-sm md:text-base">
//                             Course Fees
//                           </td>
//                           <td className="p-2 md:p-4  font-semibold text-center text-sm md:text-base">
//                             Very Affordable
//                           </td>
//                         </tr>
//                       </tbody>
//                     </table>
//                   </div>

//                   {/* Free Demo Lectures */}
//                   {singleOnlineCourse?.demo_lectures?.length > 0 ? (
//                     <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
//                       <div className="flex justify-between items-center mb-4">
//                         <h2 className="text-2xl font-semibold mb-2">
//                           Free <span className="text-[#7D23E0]">Lectures</span>
//                         </h2>
//                         {/* Uncomment if you want a "See all" link */}
//                         {/* <a href="#" className="text-gray-500 text-xl font-semibold hover:underline">
//         See all
//       </a> */}
//                       </div>

//                       <div className="space-y-4">
//                         {singleOnlineCourse.demo_lectures.map(
//                           (lecture, index) => (
//                             <div
//                               key={index}
//                               className="flex items-center bg-white rounded-lg shadow p-3 sm:p-4"
//                             >
//                               <img
//                                 src={lecture.thumbnail?.url}
//                                 alt={lecture.name}
//                                 className="w-20 h-20 sm:w-24 sm:h-16 md:w-32 md:h-20 object-fit rounded-lg"
//                               />
//                               <div className="ml-3 sm:ml-4 flex-1">
//                                 <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-800">
//                                   {lecture.name}
//                                 </p>
//                                 <p className="hidden md:block text-xs sm:text-sm text-gray-600 mt-1">
//                                   {lecture.description
//                                     .split(" ")
//                                     .slice(0, 10)
//                                     .join(" ") + "..."}
//                                 </p>
//                                 <p className="block md:hidden text-xs sm:text-sm text-gray-600 mt-1">
//                                   {lecture.description
//                                     .split(" ")
//                                     .slice(0, 4)
//                                     .join(" ") + "..."}
//                                 </p>
//                               </div>
//                               <button
//                                 onClick={() => {
//                                   setVideoPlayerModel(true);
//                                   demoLecture(
//                                     lecture?.name,
//                                     lecture?.video?.url,
//                                   );
//                                 }}
//                                 className="text-xs sm:text-sm font-bold text-[#7D23E0] whitespace-nowrap"
//                               >
//                                 Play Now
//                               </button>
//                             </div>
//                           ),
//                         )}
//                       </div>
//                     </div>
//                   ) : null}

//                   {/*  */}
//                   <div className="md:max-w-[850px] mx-auto py-4 md:p-4 relative">
//                     <div className="hidden md:block w-full relative">
//                       <Image
//                         height={0}
//                         width={0}
//                         alt="Banner1"
//                         src={Banner1}
//                         className="w-full h-auto rounded-2xl"
//                       />
//                     </div>

//                     <div className="block md:hidden w-full relative">
//                       <Image
//                         height={0}
//                         width={0}
//                         alt="Banner1Mobile"
//                         src={Banner1Mobile}
//                         className="w-full h-auto rounded-2xl"
//                       />
//                     </div>

//                     {/* Text and Button Section */}
//                     <div className="absolute top-2 md:top-0 md:left-0 w-full h-full flex flex-col md:flex-row justify-start md:justify-center items-center md:text-left p-4 md:p-12">
//                       <div className="w-full md:w-4/5 text-left ">
//                         <h2 className="text-xl md:text-3xl font-bold text-purple-700 pt-3 md:p-0">
//                           Unlock Your Potential with Expert-Led Courses
//                         </h2>
//                         <p className="text-[#494949] mt-2 text-sm md:text-base max-w-[600px] mx-auto md:mx-0 py-3 md:p-0">
//                           Comprehensive study materials, concept-based learning,
//                           and exam-focused preparation.
//                         </p>
//                       </div>
//                       <button
//                         className="bg-purple-600 text-white px-6 py-3 rounded-lg shadow hover:bg-purple-700 transition duration-300 mt-3 w-full md:w-3/12"
//                         onClick={() => setDisplayCostDistribution(true)}
//                         disabled={isEnrolled}
//                       >
//                         Start Your Learning
//                       </button>
//                     </div>
//                   </div>

//                   {/* DD */}

//                   <div className="bg-white md:max-w-[850px] mx-auto">
//                     {lectures.length > 0 ? (
//                       <h2 className="text-2xl font-semibold mb-2">
//                         Course Curriculum
//                       </h2>
//                     ) : (
//                       <></>
//                     )}
//                     {/* <p className="text-gray-500 mb-4">{courseData.summary}</p> */}

//                     <div>
//                       {lectures?.map((section, index) => (
//                         <div
//                           key={index}
//                           className="border border-light-gray mb-2"
//                         >
//                           <div
//                             className="flex justify-between items-center p-4 cursor-pointer bg-[#FCF9FF] rounded-md border-1 border-[#EAECF0]"
//                             onClick={() => toggleSection(index)}
//                           >
//                             <div className="flex items-center gap-2">
//                               {expandedSections[index] ? (
//                                 <FaChevronUp />
//                               ) : (
//                                 <FaChevronDown />
//                               )}
//                               <h3 className="font-semibold text-sm md:text-base">
//                                 {section.section_name}
//                               </h3>
//                             </div>
//                             {/* <p className="hidden md:flex text-sm text-gray-500"> {section.lectures.length}</p> */}
//                           </div>

//                           {expandedSections[index] &&
//                             section.lectures.length > 0 && (
//                               <div className="space-y-2 p-4 bg-white">
//                                 {section.lectures.map(
//                                   (lecture, lectureIndex) => (
//                                     <div
//                                       key={lectureIndex}
//                                       className="flex justify-between items-center text-sm text-gray-600 md:pl-6"
//                                     >
//                                       <div>
//                                         <span className="font-semibold">
//                                           {lecture.name}
//                                         </span>
//                                         {lecture.description && (
//                                           <p className="text-xs font-light text-gray-300">
//                                             {lecture.description}
//                                           </p>
//                                         )}
//                                       </div>

//                                       <div className=" md:flex items-center gap-2">
//                                         {lecture.is_demo ? (
//                                           <button
//                                             onClick={() => {
//                                               setVideoPlayerModel(true);
//                                               fetchDemoLecture(lecture?.id);
//                                             }}
//                                             className="flex items-center text-sm font-bold text-[#7D23E0]"
//                                           >
//                                             Play Now
//                                           </button>
//                                         ) : (
//                                           <FaLock className="flex items-center text-sm font-bold text-[#7D23E0]" />
//                                         )}
//                                       </div>
//                                     </div>
//                                   ),
//                                 )}
//                               </div>
//                             )}

//                           {expandedSections[index] &&
//                             section.lectures.length === 0 && (
//                               <div className="p-4 text-sm text-gray-500">
//                                 No lectures available in this section.
//                               </div>
//                             )}
//                         </div>
//                       ))}

//                       {isModalOpen && (
//                         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//                           <div className="bg-white p-4 rounded-md w-11/12 md:w-1/2">
//                             <div className="flex justify-between items-center">
//                               <h3 className="font-semibold text-xl">
//                                 {demoVideoTitle}
//                               </h3>
//                               <button
//                                 onClick={closeModal}
//                                 className="text-gray-500 text-2xl font-bold"
//                               >
//                                 &times;
//                               </button>
//                             </div>
//                             <div className="mt-4">
//                               <video
//                                 className="w-full"
//                                 controls
//                                 autoPlay
//                                 src={demoVideoURL}
//                               >
//                                 Your browser does not support the video tag.
//                               </video>
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>

//                   {/* Why Choose Ostello */}
//                   <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
//                     <h2 className="text-2xl font-bold mb-2">
//                       Why Choose <span className="text-[#7D23E0]">Ostello</span>{" "}
//                       for CUET?
//                     </h2>

//                     <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                       <div className="flex flex-col items-center text-center p-4 rounded-xl border-2 border-[#EAECF0]">
//                         <div className="bg-[#DBEAFE] p-4 rounded-full mb-4">
//                           <Image
//                             src={medalStar}
//                             height={28}
//                             width={28}
//                             alt="img"
//                           />
//                         </div>
//                         <h3 className="font-bold text-base mb-1">
//                           Proven Success
//                         </h3>
//                         <p className="text-xs text-gray-600">
//                           2000+ students trained for excellence
//                         </p>
//                       </div>

//                       {/* Updated Syllabus */}
//                       <div className="flex flex-col items-center text-center p-4 rounded-xl border-2 border-[#EAECF0]">
//                         <div className="bg-[#FEE2E2] p-4 rounded-full mb-4">
//                           <Image
//                             src={unlimited}
//                             height={28}
//                             width={28}
//                             alt="img"
//                           />
//                         </div>
//                         <h3 className="font-bold text-base mb-1">
//                           Elite Mentorship
//                         </h3>
//                         <p className="text-xs text-gray-600">
//                           Learn from top-performing mentors
//                         </p>
//                       </div>

//                       {/* Score Booster Kits */}
//                       <div className="flex flex-col items-center text-center p-4 rounded-xl border-2 border-[#EAECF0]">
//                         <div className=" bg-[#EDE9FE] p-4 rounded-full mb-4">
//                           <Image
//                             src={monitorMobbile}
//                             height={28}
//                             width={28}
//                             alt="img"
//                           />
//                         </div>
//                         <h3 className="font-bold text-base mb-1">
//                           Seamless Learning
//                         </h3>
//                         <p className="text-xs text-gray-600 ">
//                           Access courses anytime via mobile app
//                         </p>
//                       </div>

//                       {/* Success Guarantee */}
//                       <div className="flex flex-col items-center text-center p-4 rounded-xl border-2 border-[#EAECF0]">
//                         <div className="bg-[#D1FAE5] p-4 rounded-full mb-4">
//                           <Image
//                             src={musicplay}
//                             height={28}
//                             width={28}
//                             alt="img"
//                           />
//                         </div>
//                         <h3 className="font-bold text-base mb-1">
//                           Fast Doubt Solving
//                         </h3>
//                         <p className="text-xs text-gray-600">
//                           Get 1:1 answers within 30 minutes
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Learn from Expert Instructors*/}
//                   <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
//                     <h2 className="text-2xl font-bold mb-4">
//                       Learn from{" "}
//                       <span className="text-[#7D23E0]">Expert Instructors</span>
//                     </h2>
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                       {faculty?.map((instructor, index) => {
//                         const description = instructor?.description || "";
//                         const MAX_LENGTH = 70;
//                         const isLong = description.length > MAX_LENGTH;
//                         const isExpanded = expanded[index];
//                         const displayedText = isExpanded
//                           ? description
//                           : description.slice(0, MAX_LENGTH) +
//                             (isLong ? "..." : "");

//                         return (
//                           <div
//                             key={index}
//                             className="flex items-start p-4 border-[#EAECF0] border-2 rounded-lg space-x-4"
//                           >
//                             <img
//                               src={instructor?.images[0]?.url}
//                               alt="Instructor"
//                               className="rounded-lg w-20 h-20 object-cover"
//                             />

//                             <div className="flex flex-col">
//                               <span className="font-bold text-lg">
//                                 {instructor?.name}
//                               </span>
//                               <span className="font-medium text-xs text-[#787878]">
//                                 {instructor?.subjects?.[0]}
//                               </span>

//                               <div className="flex space-x-2 mb-1 text-sm text-[#333]">
//                                 <span className="font-bold text-md">
//                                   {instructor?.yoe}{" "}
//                                   <span className="font-medium text-xs text-[#787878]">
//                                     Years of Experience
//                                   </span>
//                                 </span>
//                               </div>

//                               <span className="text-md text-[#333]">
//                                 {displayedText}
//                                 {isLong && (
//                                   <button
//                                     onClick={() => toggleExpand(index)}
//                                     className=" text-blue-600 font-medium text-sm hover:underline"
//                                   >
//                                     {isExpanded ? "Read less" : "Read more"}
//                                   </button>
//                                 )}
//                               </span>
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Student Success Stories */}

//                   {/* {reviews.length > 0 && (
//                     <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
//                       <div className="flex justify-between items-center mb-6">
//                         <h2 className="text-2xl font-bold">
//                           Our Student{" "}
//                           <span className="text-purple-600">Success</span> Story
//                         </h2>

//                       </div>
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                         {reviews?.map((message) => (
//                           <div
//                             key={message.id}
//                             className="bg-white p-5 rounded-lg shadow-md border border-gray/20 max-w-xl mx-auto"
//                           >
//                             <div className="flex  justify-between">
//                               <div className="flex items-center mb-4">
//                                 <Image
//                                   src={message?.reviewer_image || userAvatar}
//                                   alt={message?.reviewer_name}
//                                   className="w-8 h-8 rounded-full mr-3"
//                                 />
//                                 <div>
//                                   <h3 className="text-gray-900 font-semibold text-sm">
//                                     {message?.reviewer_name}
//                                   </h3>

//                                 </div>
//                               </div>
//                               <div className="flex mt-1 items-baseline">
//                                 <h3 className="text-gray-900 font-semibold text-sm mx-1">
//                                   {message.rating}
//                                 </h3>
//                                 <FaStar size={14} className="text-yellow-400" />
//                               </div>
//                             </div>

//                             <p className="text-gray-700 text-sm mb-2 text-start">
//                               {isExpanded
//                                 ? message?.reviewtext
//                                 : message?.reviewtext
//                                     .split(" ")
//                                     .slice(0, 20)
//                                     .join(" ") + "..."}
//                               <button
//                                 className="text-blue-600 ml-1 hover:underline text-sm"
//                                 onClick={toggleDescription}
//                               >
//                                 {!isExpanded ? "Read more" : "Read less"}
//                               </button>
//                             </p>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )} */}

//                   <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
//                     <FAQ faqs={singleOnlineCourse?.faqs} />
//                   </div>

//                   {/* Student Success Stories */}
//                   <div className="md:max-w-[850px] mx-auto py-4 md:p-6">
//                     {toppers && (
//                       <h2 className="text-2xl font-bold mb-2">
//                         Our Student{" "}
//                         <span className="text-[#7D23E0]">Success</span> Story
//                       </h2>
//                     )}

//                     <div className="flex justify-between items-center mb-4">
//                       <div></div>
//                       {/* <a href="#" className="text-[#7D23E0] font-medium">See all</a> */}
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//                       {toppers?.slice(0, 4).map((student, index) => (
//                         <div
//                           key={index}
//                           className="flex flex-col items-center text-start bg-white  rounded-2xl  "
//                         >
//                           <img
//                             src={student?.image?.url}
//                             alt={student?.name}
//                             className="w-full h-32 object-contain  rounded-t-lg mb-4"
//                           />

//                           <h3 className="font-bold text-lg ">{student.name}</h3>
//                           <p className="text-sm text-gray-600">
//                             Topper @ {student.year} CUET
//                           </p>
//                           <button className="mt-3 bg-[#7D23E0] text-white w-full rounded-b-lg font-medium py-3">
//                             {student?.college_name}
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Need Any Help */}
//                   <div className="md:w-[900px] mx-auto py-4 md:p-4">
//                     <h2 className="text-2xl font-semibold mb-4">
//                       {/*  */}
//                       Need any <span className="text-[#7D23E0]">help?</span>
//                     </h2>

//                     <div className="flex flex-col md:flex-row gap-4">
//                       <div className="flex flex-col justify-center text-center  py-6 px-3 md:p-6 border-[#EAECF0] border-2 rounded-lg w-full">
//                         <h1 className="font-semibold text-base md:text-lg pb-4">
//                           For Any Enquiry book a call.
//                         </h1>
//                         <hr className="w-full border-t-2 border-[#EAECF0] my-4" />
//                         <h1 className="font-semibold  text-[#7D23E0] text-base">
//                           <button onClick={() => setScheduleCallModel(true)}>
//                             Schedule Call
//                           </button>
//                         </h1>
//                       </div>

//                       <div className="flex flex-col justify-center text-center  py-6 px-3 md:p-6 border-[#EAECF0] border-2 rounded-lg w-full">
//                         <h1 className="font-semibold text-base md:text-lg pb-4">
//                           Get help with our 24×7 Customer Service
//                         </h1>
//                         <hr className="w-full border-t-2 border-[#EAECF0] my-4" />
//                         <h1 className="font-semibold  text-[#7D23E0] text-base">
//                           <Link href="/contact-us">Contact us</Link>
//                         </h1>
//                       </div>

//                       <div className="flex flex-col justify-center text-center  py-6 px-3 md:p-6 border-[#EAECF0] border-2 rounded-lg w-full">
//                         <h1 className="font-semibold text-base md:text-lg">
//                           Call us directly for purchase related queries
//                         </h1>
//                         <p className="text-xs md:text-sm font-medium text-[#787878]">
//                           Mon - Sun | 7:00 am - 11:00 pm
//                         </p>
//                         <hr className="w-full border-t-2 border-[#EAECF0] my-4" />
//                         <h1 className="font-bold text-[#7D23E0] text-base">
//                           <Link href="tel:+918595262946">
//                             Call Now{" "}
//                             <span className="font-medium">(8595262946)</span>
//                           </Link>
//                         </h1>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Sticky Pricing Section on the Left */}
//                 <div
//                   ref={section2Ref}
//                   className={`  bg-white w-[420px] right-0  sticky h-fit top-20 z-20 shadow-lg rounded-md
//                              hidden transition-opacity duration-300   ${
//                                !isSection1Visible
//                                  ? "opacity-100 md:block"
//                                  : "opacity-0 none"
//                              }`}
//                 >
//                   <div className="md:sticky md:top-16 z-20 m-4">
//                     <div className="overflow-hidden rounded-lg">
//                       <img
//                         src={singleOnlineCourse?.image?.url}
//                         alt={"batchTitle"}
//                         className="w-full h-[250px] object-cover rounded-lg"
//                       />

//                       <div className="space-y-2 ">
//                         <div className="flex flex-wrap gap-2 mt-3">
//                           {singleOnlineCourse?.language?.map((e) => {
//                             return (
//                               <div
//                                 key={e}
//                                 className="bg-gray/20 text-[12px] rounded py-1 px-2 font-bold"
//                               >
//                                 {e}
//                               </div>
//                             );
//                           })}
//                         </div>

//                         <div>
//                           <h1 className=" font-medium text-xl">
//                             {singleOnlineCourse?.name}
//                           </h1>
//                         </div>

//                         <div className="flex items-center justify-between border-t-2 border-[#E5E7EB] pt-4">
//                           <div className="text-lg font-medium text-[#71717A]  flex items-center ">
//                             <span>
//                               {singleOnlineCourse?.one_time_pricing_details
//                                 ?.gross_price ? (
//                                 `₹ ${Math.floor(
//                                   singleOnlineCourse?.one_time_pricing_details
//                                     ?.gross_price -
//                                     (singleOnlineCourse
//                                       ?.one_time_pricing_details?.gross_price *
//                                       singleOnlineCourse
//                                         ?.one_time_pricing_details
//                                         ?.discount_percentage) /
//                                       100,
//                                 )}`
//                               ) : (
//                                 <div className="bg-shimmer h-6 w-24 rounded animate-pulse"></div>
//                               )}{" "}
//                             </span>

//                             <span className="text-[#71717A] line-through text-sm ml-2">
//                               {Math.floor(
//                                 singleOnlineCourse?.one_time_pricing_details
//                                   ?.gross_price,
//                               ) ? (
//                                 `₹${Math.floor(
//                                   singleOnlineCourse?.one_time_pricing_details
//                                     ?.gross_price,
//                                 )}`
//                               ) : (
//                                 <div className="bg-shimmer h-6 w-24 rounded animate-pulse"></div>
//                               )}
//                             </span>
//                           </div>

//                           <div className="bg-[#DFF1E4] text-[#1B7938] text-xs font-semibold px-3 py-1 rounded-md">
//                             {discountPercentage ? (
//                               `Discount of ${Math.floor(discountPercentage)}` +
//                               "% applied"
//                             ) : (
//                               <div className="bg-shimmer h-6 w-20 rounded animate-pulse"></div>
//                             )}
//                           </div>
//                         </div>

//                         {/* Early Bird Distributions */}

//                         {/* Trial */}

//                         {/* CTA Button */}
//                         <button
//                           className="w-full bg-[#5A4BDA] text-white py-3 px-4 rounded text-sm font-medium hover:bg-[#6519C1] transition mt-3"
//                           onClick={() => setDisplayCostDistribution(true)}
//                           disabled={isEnrolled}
//                         >
//                           {isEnrolled
//                             ? "You're already enrolled"
//                             : "Buy Course"}{" "}
//                         </button>

//                         {singleOnlineCourse?.pricing_type?.includes("trial") ? (
//                           <button
//                             className="w-full bg-[#3B4EFF] text-white font-semibold text-[14px] py-2 rounded-lg hover:bg-[#2F3BD7] transition px-2 mt-4"
//                             onClick={() => {
//                               isAuthenticated
//                                 ? getOrderID()
//                                 : setDisplayCostDistribution(true);
//                             }}
//                             disabled={isEnrolled}
//                           >
//                             {isEnrolled ? (
//                               "You're already enrolled"
//                             ) : (
//                               <div className=" flex items-center justify-center">
//                                 {/* Image */}
//                                 {/* <Image
//                                   src={DiscountButton}
//                                   height={0}
//                                   width={0}
//                                   alt="DiscountButton"
//                                   className=""
//                                 /> */}
//                                 {/* Info */}
//                                 <div className=" text-start p-2">
//                                   <h1 className="text-[14px]/3 text-white font-medium">
//                                     {`Book trial class for  ₹${Math.floor(
//                                       singleOnlineCourse?.trial_pricing_details
//                                         ?.gross_price,
//                                     )}!`}{" "}
//                                   </h1>
//                                   {/* <h2 className="text-[10px]/4 text-white font-normal">
//                                     Try the complete course before committing
//                                   </h2> */}
//                                 </div>
//                               </div>
//                             )}
//                           </button>
//                         ) : (
//                           <></>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           <div>
//             <div className=" rounded-2xl  flex flex-col justify-center items-center shadow-md md:max-w-[1350px] mx-auto relative">
//               <div className="hidden md:block w-full relative">
//                 <Image
//                   height={0}
//                   width={0}
//                   alt="Banner2"
//                   src={Banner2}
//                   className="w-full h-auto rounded-2xl"
//                 />
//               </div>

//               <div className="block md:hidden w-full relative">
//                 <Image
//                   height={0}
//                   width={0}
//                   alt="Banner2Mobile"
//                   src={Banner2Mobile}
//                   className="w-full h-auto rounded-2xl"
//                 />
//               </div>

//               <div className="absolute top-10 md:top-0 left-[10vw] md:left-20  w-4/5 m-auto md:w-full  h-full flex flex-col justify-start  md:justify-center items-center md:items-start  md:text-start ">
//                 <h2 className="text-2xl md:text-3xl font-bold text-red-700">
//                   Ace CUET UG with the Right Strategy
//                 </h2>
//                 <p className="text-gray-600 mt-2 text-base md:text-lg max-w-[600px] py-4 md:py-2">
//                   Master every subject with expert-led courses, structured study
//                   plans, and goal-based learning. Limited Seats! Enroll Now
//                 </p>
//                 <button
//                   className="bg-red-500 text-white p-3 md:px-3 md:py-2 rounded-lg shadow hover:bg-red-600 transition duration-300 mt-3  text-sm md:text-lg"
//                   onClick={() => setDisplayCostDistribution(true)}
//                   disabled={isEnrolled}
//                 >
//                   Start Your CUET UG Preparation Today!
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className=" md:pb-20 pt-10 md:border-b-2 md:border-[#E5E7EB] ">
//             <DownloadOurApp />
//           </div>
//           {/* <LearnOstello /> */}
//           <div className="pb-16 md:pb-2">
//             <Footer />
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default dynamic(() => Promise.resolve(PurchaseCourse), { ssr: false });

import React, { useState, useRef, useEffect } from "react";
import Footer from "../../../components/layout/Footer";
import Navbar from "../../../components/pages/HomeLanding/Header/Navbar";
import BatchDetail from "../../../components/pages/BatchDetail";
import FAQ from "../../../components/Common/FAQ";
import DownloadOurApp from "../../../components/Common/DownloadOuyApp";
// import LearnOstello from "../../../components/LearnOstello";
import axios from "axios";
import { host } from "../../../utils/constant";
import { useRouter } from "next/router";
import { FaChevronDown, FaChevronUp, FaLock, FaStar } from "react-icons/fa";
import profile2User from "../../../assets/Pages/PurchaseCourse/profile-2user.png";
import taskSquare from "../../../assets/Pages/PurchaseCourse/task-square.png";
import crown from "../../../assets/Pages/PurchaseCourse/crown.png";
import ranking from "../../../assets/Pages/PurchaseCourse/ranking.png";

import DiscountButton from "../../../assets/Pages/PurchaseCourse/DiscountButton.png";

import medalStar from "../../../assets/Pages/PurchaseCourse/medal-star.png";
import unlimited from "../../../assets/Pages/PurchaseCourse/unlimited.png";
import monitorMobbile from "../../../assets/Pages/PurchaseCourse/monitor-mobbile.png";
import musicplay from "../../../assets/Pages/PurchaseCourse/music-play.png";
import tick from "../../../assets/Pages/PurchaseCourse/tick.png";
import Banner1 from "../../../assets/Pages/PurchaseCourse/banner1.png";
import Banner2 from "../../../assets/Pages/PurchaseCourse/banner2.png";
import Banner1Mobile from "../../../assets/Pages/PurchaseCourse/banner1Mobile.png";
import Banner2Mobile from "../../../assets/Pages/PurchaseCourse/banner2Mobile.png";
import userAvatar from "../../../assets/Pages/PurchaseCourse/avatar.png";
import dynamic from "next/dynamic";
import Image from "next/image";
import CostDistribution from "../../../components/CostDistribution";
import StudentLogin from "../../../components/StudentLogin";
import Link from "next/link";
import Head from "next/head";
import ScheduleCall from "../../../components/pages/Purchase-course/ScheduleCall";
import { useSelector } from "react-redux";
import { authSelector } from "../../../redux/slices/authSlice";
import { cashfree } from "../../../components/cashfree/utils";
import { LuCheckCircle2 } from "react-icons/lu";
import { RxCheck, RxCross2 } from "react-icons/rx";
import BatchDetailsNew from "components/pages/BatchDetailsNew";
const courseFeatures = [
  { feature: "Live Interactive", ostello: true, others: "Only few" },
  { feature: "Recorded Sessions", ostello: true, others: false },
  { feature: "CUET Study Material", ostello: true, others: false },
  { feature: "Personalized Doubt Solving", ostello: true, others: false },
  { feature: "Mock Tests & PYQ's", ostello: true, others: false },
  { feature: "Comprehensive Courses", ostello: true, others: "Only few" },
  { feature: "Goal Based Learning", ostello: true, others: "Only few" },
  { feature: "AI Powered Recommendations", ostello: true, others: "Only few" },
  {
    feature: "Connected Learning Community",
    ostello: true,
    others: "Only few",
  },
];

const useIntersectionObserver = (targetRef, options) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, ...options },
    );

    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    return () => {
      if (targetRef.current) {
        observer.unobserve(targetRef.current);
      }
    };
  }, [targetRef, options]);

  return isVisible;
};

const PurchaseCourse = () => {
  const { isAuthenticated } = useSelector(authSelector);

  console.log(isAuthenticated);

  const [isExpanded, setIsExpanded] = useState(false);
  const [singleOnlineCourse, setSingleOnlineCourse] = useState({});
  const [reviews, setReviews] = useState([]);
  const [priceDistribution, setPriceDistribution] = useState(null);
  const [discountPercentage, setDiscountPercentage] = useState();
  const [expandedSections, setExpandedSections] = useState({});
  const [displayCostDistribution, setDisplayCostDistribution] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [demoVideoTitle, setDemoVideoTitle] = useState("");
  const [demoVideoURL, setDemoVideoURL] = useState("");
  const [videoPlayerModel, setVideoPlayerModel] = useState(false);
  const [scheduleCallModel, setScheduleCallModel] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [lectures, setLectures] = useState([]);
  const [faculty, setFaculties] = useState([]);
  const [toppers, setToppers] = useState([]);
  const [stream, setStream] = useState("All");

  const toggleSection = (index) => {
    setExpandedSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const router = useRouter();
  const { courseId } = router.query;

  useEffect(() => {
    const run = async () => {
      setStream(window.localStorage.getItem("lastStream"));

      try {
        // Course Details
        const res = await axios.get(
          `${host}/onlineCourses/public?course_id=${courseId}`,
        );
        setSingleOnlineCourse(
          res?.data?.data?.length ? res?.data?.data[0] : {},
        );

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

  const demoLecture = async (name, url) => {
    if (isAuthenticated) {
      setIsModalOpen(true);
      setDemoVideoTitle(name);
      setDemoVideoURL(url);
    }
  };

  useEffect(() => {
    if (displayCostDistribution) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [displayCostDistribution]);

  useEffect(() => {
    const getUserID = async () => {
      const token = window.localStorage.getItem("ACCESS_TOKEN");

      const config = {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${token}`,
        },
      };
      try {
        const { data } = await axios.get(`${host}/users/student/own`, config);
        window.localStorage.setItem("USER_ID", data?.data?.id);

        if (courseId) {
          const course = await axios.get(
            `${host}/onlineCourses?course_id=${courseId}`,
            config,
          );

          const enrolled = course?.data?.data[0]?.enrollments?.length > 0;

          setIsEnrolled(enrolled);
        }
      } catch (error) {
        console.log(error);

        if (error.response && error.response.status === 401) {
          window.localStorage.removeItem("ACCESS_TOKEN");
          console.warn("Unauthorized (401). Token removed.");
        }
        console.error("Error fetching price distribution:", error);
      }
    };

    if (isAuthenticated) {
      getUserID();
    }
  }, [courseId, isAuthenticated]);

  const section1Ref = useRef(null);
  const section2Ref = useRef(null);

  const isSection1Visible = useIntersectionObserver(section1Ref, {
    rootMargin: "0px",
  });

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentVideoUrl("");
  };

  const wordLimit = 45;

  const words = singleOnlineCourse?.description?.split(" ") || [];
  const isLongDescription = words.length > wordLimit;

  const startDate = new Date(singleOnlineCourse?.start_date);
  const endDate = new Date(singleOnlineCourse?.end_date);

  const durationInMonths =
    (endDate.getFullYear() - startDate.getFullYear()) * 12 +
    (endDate.getMonth() - startDate.getMonth()) +
    (endDate.getDate() - startDate.getDate()) / 30;

  const toggleDescription = () => {
    setIsExpanded(!isExpanded);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const getOrderID = async () => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem(
            "ACCESS_TOKEN",
          )}`,
        },
      };
      const { data } = await axios.post(
        `${host}/payments/order/student/purchaseCourseTrial/cashfree`,
        {
          online_course_id: courseId,
        },
        config,
      );
      if (data) {
        handlePayment(data?.payment_session_id, data?.order_id);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // TrialPurchase
  const [loginTrialPurchase, setLoginTrialPurchase] = useState(false);
  useEffect(() => {
    if (loginTrialPurchase && !displayCostDistribution) {
      getOrderID();
      setLoginTrialPurchase(false);
    }
  }, [loginTrialPurchase, displayCostDistribution, getOrderID]);

  const handlePayment = (id, orderId) => {
    let checkoutOptions = {
      paymentSessionId: id,
      returnUrl: `https://www.ostello.co.in/payment/status/${orderId}?courseId=${courseId}`,
    };
    cashfree.checkout(checkoutOptions).then(function (result) {
      if (result.error) {
        alert(result.error.message);
        router.push(`https://www.ostello.co.in/purchase-course/${courseId}`);
        return;
      }

      if (result.redirect) {
      }
    });
  };

  const [expanded, setExpanded] = useState({});

  const toggleExpand = (index) => {
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  console.log(singleOnlineCourse);

  return (
    <div>
      <Head>
        <title>{singleOnlineCourse?.name} – Enroll Now on Ostello</title>
        <meta
          name="description"
          content={`Join ${singleOnlineCourse?.name} on Ostello to master CUET. Access comprehensive lessons, expert guidance, and flexible learning schedules. Enroll today to advance your CUET UG proficiency.`}
        />
        <meta
          name="keywords"
          content={`CUET UG course, learn CUET UG, online CUET UG course, CUET UG`}
        />
        <meta
          property="og:title"
          content={`${singleOnlineCourse?.name} – Enhance Your CUET UG with Ostello`}
        />
        <meta
          property="og:description"
          content={`Join ${singleOnlineCourse?.name} on Ostello to master CUET UG.`}
        />
        <meta property="og:image" content={singleOnlineCourse?.image?.url} />
        <meta
          property="og:url"
          content={`https://www.ostello.co.in/purchase-course/${courseId}`}
        />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <main>
        <div className="md:mb-[70px] md:max-w-[1350px] mx-auto">
          <div className="fixed top-0 z-50 bg-white md:max-w-[1350px] w-full mx-auto shadow">
            <Navbar usingFor="merchant" text="text-[#667085]" />
          </div>
        </div>

        <div className="bg-gray-100">
          <BatchDetailsNew
            singleOnlineCourse={singleOnlineCourse}
            price={
              singleOnlineCourse?.one_time_pricing_details?.gross_price -
              (singleOnlineCourse?.one_time_pricing_details?.gross_price *
                singleOnlineCourse?.one_time_pricing_details
                  ?.discount_percentage) /
                100
            }
            originalPrice={
              singleOnlineCourse?.one_time_pricing_details?.gross_price
            }
            discountPercentage={
              singleOnlineCourse?.one_time_pricing_details?.discount_percentage
            }
            imageUrl={singleOnlineCourse?.image?.url}
            display_videos={singleOnlineCourse?.display_videos}
            trial={
              singleOnlineCourse?.pricing_type?.includes("trial")
                ? singleOnlineCourse?.trial_pricing_details
                : false
            }
            setVideoPlayerModel={setVideoPlayerModel}
            demoLecture={demoLecture}
            isEnrolled={isEnrolled}
            onContinue={() => setDisplayCostDistribution(true)}
            onTrialPurchase={() => {
              if (isAuthenticated) {
                getOrderID();
              } else {
                console.log("Is authenticated");

                setLoginTrialPurchase(true);
                setDisplayCostDistribution(true);
              }
            }}
          />

          <div className=" md:pb-20 pt-10 md:border-b-2 md:border-[#E5E7EB] ">
            <DownloadOurApp />
          </div>
          {/* <LearnOstello /> */}
          <div className="pb-16 md:pb-2">
            <Footer />
          </div>
        </div>
      </main>

      {!isAuthenticated &&
      (displayCostDistribution || videoPlayerModel || scheduleCallModel) ? (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
          onClick={() => setDisplayCostDistribution(false)}
        >
          <div
            className="p-6 rounded-lg shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <StudentLogin
              onClose={() => {
                if (displayCostDistribution) {
                  setDisplayCostDistribution(false);
                }

                if (videoPlayerModel) {
                  setVideoPlayerModel(false);
                }

                if (scheduleCallModel) {
                  setScheduleCallModel(false);
                }
              }}
            />
          </div>
        </div>
      ) : (
        displayCostDistribution && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
            onClick={() => setDisplayCostDistribution(false)}
          >
            <div
              className="relative p-6 rounded-lg shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <CostDistribution
                batchTitle={singleOnlineCourse?.name}
                imageUrl={singleOnlineCourse?.image?.url}
                onClose={() => setDisplayCostDistribution(false)}
              />
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default dynamic(() => Promise.resolve(PurchaseCourse), { ssr: false });
