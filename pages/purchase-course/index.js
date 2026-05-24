import React, { useState, useRef, useEffect } from "react";
import Footer from "../../components/layout/Footer";
import Navbar from "../../components/pages/HomeLanding/Header/Navbar";
import BatchDetail from "../../components/pages/BatchDetail";
import { HiOutlineLightningBolt } from "react-icons/hi";
import FAQ from "../../components/Common/FAQ";
import DownloadOurApp from "../../components/Common/DownloadOuyApp";
import LearnOstello from "../../components/LearnOstello";
import axios from "axios";
import { host } from "../../utils/constant";
// import { getDateAndMonth } from "../../../utils/utils";


import dynamic from "next/dynamic";

const courseData = {
  title: "Course content",
  summary: "68 sections • 520 lectures • 31h 43m total length",
  sections: [
    {
      title: "Part 1: Introduction",
      totalLectures: "3 lectures • 19m",
      isExpanded: false,
      lectures: [
        {
          title: "A Practical Example: What You Will Learn in This Course",
          duration: "05:05",
          isPreview: true,
        },
        {
          title: "What Does the Course Cover",
          duration: "03:34",
          isPreview: true,
        },
        {
          title: "Download All Resources and Important FAQ",
          duration: "10:42",
          isPreview: false,
        },
      ],
    },
    {
      title: "The Field of Data Science - The Various Data Science Disciplines",
      totalLectures: "5 lectures • 31m",
      isExpanded: false,
      lectures: [],
    },
    {
      title:
        "The Field of Data Science - Connecting the Data Science Disciplines",
      totalLectures: "1 lecture • 7m",
      isExpanded: false,
      lectures: [],
    },
    {
      title: "The Field of Data Science - Popular Data Science Techniques",
      totalLectures: "11 lectures • 54m",
      isExpanded: false,
      lectures: [],
    },
    {
      title: "Part 2: Probability",
      totalLectures: "4 lectures • 23m",
      isExpanded: false,
      lectures: [
        {
          title: "Probability - Combinatorics",
          duration: "11:43",
          isPreview: false,
        },
      ],
    },
  ],
};

const details = [
  {
    title: 'Duration:',
    description: '23 Sep 2024 – 30 June 2024'
  },
  {
    title: 'Validity',
    description: 'Till The Exams 2025.'
  },
  {
    title: 'Subjects:',
    description: 'Physics, Chemistry & Maths'
  },
  {
    title: 'Recorded lectures'
  },
  {
    title: 'DPPs and Test With Solutions'
  },
  {
    title: 'Online counseling at Vidyapeeth Centers.'
  },
  {
    title: 'One to One Telephonic PTM based on SPD'
  },
  {
    title: 'Physical support and helpdesk at Vidyapeeth offline Centers.'
  },
];

const moreDetails = [
  'Lorem ipsum dolor sit amet consectetur. Gravida sit.',
  'Lorem ipsum dolor sit amet consectetur. Viverra tortor.',
  'Lorem ipsum dolor sit amet consectetur.',
  'Lorem ipsum dolor sit amet consectetur. Sed lacus.',
  'Lorem ipsum dolor sit amet consectetur. Ut in viverra aliquet maecenas.',
  'Lorem ipsum dolor sit amet consectetur. Sit ipsum non in dignissim volutpat. Diam.',
  'Lorem ipsum dolor sit amet consectetur. Maecenas dictum non libero a. Egestas.',
  'Lorem ipsum dolor sit amet',
  'Lorem ipsum dolor sit amet consectetur. Tristique metus elit rhoncus pellentesque ipsum diam massa viverra luctus. Lorem fermentum sollicitudin in auctor nibh. Libero sapien tincidunt ultrices condimentum odio elementum dolor. Lectus nec viverra pulvinar vivamus. Porta sem sit faucibus pellentesque nisl urna tortor posuere viverra. Arcu sagittis consequat ultricies congue diam. Quis nisi amet ornare purus tincidunt montes sapien a sagittis. Adipiscing pretium fusce odio et dui aliquam.'
];


const demoLectures = [
  {
    title: "Demo Lecture - VA +LR + GT",
    description: "See how you can crack GT+LR",
    duration: "28 Mins",
    image: "../../assets/Pages/PurchaseCourse/emoLectures.png",
  },
  {
    title: "Demo Lecture - VA +LR + GT",
    description: "See how you can crack GT+LR",
    duration: "28 Mins",
    image: "../../assets/Pages/PurchaseCourse/demoLectures.png",
  },
  {
    title: "Demo Lecture - VA +LR + GT",
    description: "See how you can crack GT+LR",
    duration: "28 Mins",
    image: "../../assets/Pages/PurchaseCourse/demoLectures.png",
  },
];

const Syllabus = [
  {
    'subject': "Physics",
    'classes': 10
  },
  {
    'subject': "Maths",
    'classes': 20
  },
  {
    'subject': "Chemistry",
    'classes': 30
  }

]

const instructors = [
  {
    name: "Katrina Lang",
    subject: "Mathematics",
    rating: 4.3,
    experience: "12+",
    image: "https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg",
  },
  {
    name: "Katrina Lang",
    subject: "Mathematics",
    rating: 4.3,
    experience: "12+",
    image: "https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg",
  },

  {
    name: "Katrina Lang",
    subject: "Mathematics",
    rating: 4.3,
    experience: "12+",
    image: "https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg",
  },
];

const instructorData = {
  category: "NEET",
  subCategory: "Dropper Batch > Target Batch",
  batchTitle: "Power Batch : 2 year Program NEET Target 2027",
  description: "Become a Pro Copywriter with the Complete Copywriting and Content Marketing Course. Use ChatGPT. Get 70+ Pro Templates",
  createdBy: "Rajbeer Singh",
  duration: "2 Years NEET Target 2027",
  startDate: "07 Apr 2025",
  endDate: "07 Apr 2027",
  course: "The Complete AI-Powered Copywriting Course & ChatGPT Course",
  price: 2500,
  originalPrice: 4300,
  discountPercentage: 42,
  imageUrl: "/assets/Pages/PurchaseCourse/demoCourse.png"
};

const useIntersectionObserver = (targetRef, options) => {
  const [isVisible, setIsVisible] = useState(false);


  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, ...options }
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
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [isExpanded, setIsExpanded] = useState(false);
  const toggleContent = () => setIsExpanded(!isExpanded);

  const [sections, setSections] = useState(courseData.sections);
  const toggleSection = (index) => {
    const updatedSections = sections.map((section, i) =>
      i === index ? { ...section, isExpanded: !section.isExpanded } : section
    );
    setSections(updatedSections);
  };

  const [showMore, setShowMore] = useState(false);

  const [price, setPrice] = useState(79.99);
  const [coupon, setCoupon] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const handleApplyCoupon = () => {
    const validCoupons = { SAVE10: 10, SAVE20: 20 };

    if (validCoupons[coupon]) {
      setPrice(price - validCoupons[coupon]);
      setDiscountApplied(true);
    } else {
      alert("Invalid coupon code");
    }
  };

  const renderStars = (rating) => {
    const fullStars = Array(rating).fill("★");
    const emptyStars = Array(5 - rating).fill("☆");
    return [...fullStars, ...emptyStars].join("");
  };

  const [singleOnlineCourse, setSingleOnlineCourse] = useState({});
  const [priceDistribution, setPriceDistribution] = useState(null);


  useEffect(() => {

    const run = async () => {
      const config = {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          Authorization: `${window.localStorage.getItem(
            "ACCESS_TOKEN"
          )}`,
        },
      };

      try {
        const res = await axios.get(
          `${host}/onlineCourses?course_id=9456bbaf-f36a-4b22-9008-944507ae8f6d`,
          config
        );
        setSingleOnlineCourse(
          res?.data?.data?.length ? res?.data?.data[0] : {}
        );

        if (course_id) {
          const priceRes = await axios.post(
            `${host}/payments/order/student/oneTimeCoursePurchaseCostDistribution`,
            {
              online_course_id: "9456bbaf-f36a-4b22-9008-944507ae8f6d",
              fee_payment_type: "onetime"
            },
            config
          );
          setPriceDistribution(priceRes?.data);
        }
      } catch (err) {
        console.error(err);
        // toast.error(err.message);
      }
    };

    run();

  }, []);


  // Section visibility tracking
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);

  const isSection1Visible = useIntersectionObserver(section1Ref, { rootMargin: "0px" });

  return (
    <div>
      <main>
        <div className="md:mb-[70px] md:max-w-[1350px] mx-auto">
          <div className="fixed top-0 z-50 bg-white md:max-w-[1350px] w-full mx-auto shadow">
            <Navbar usingFor="merchant" text="text-[#667085]" />
          </div>
        </div>

        <div className="bg-gray-100">
          <div>
            <div className="w-full  ">
              {/* Left Content */}

              <BatchDetail
                category="NEET"
                subCategory="Dropper Batch > Target Batch"
                batchTitle={singleOnlineCourse?.name}
                description={singleOnlineCourse?.description}
                createdBy="Rajbeer Singh"
                duration="2 Years NEET Target 2027"
                startDate={singleOnlineCourse?.start_date}
                endDate={singleOnlineCourse?.end_date}
                course={singleOnlineCourse?.name}
                price={priceDistribution?.totalAmount}
                originalPrice={priceDistribution?.courseGrossPrice}
                discountPercentage={42}
                imageUrl={singleOnlineCourse?.image?.url}
              />
              <div ref={section1Ref}></div>


              {/* MID Content */}
              <div className="md:max-w-[1350px] md:flex mx-auto relative justify-between  py-2">
                <div className="md:w-7/12 p-4 ">
                  {/* About */}

                  <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
                    <h2 className="text-xl md:text-2xl font-bold mb-2">About the Batch</h2>
                    <p className="text-lg  md:text-xl text-[#787878]">
                      Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                    </p>
                  </div>

                  {/* Course Details */}
                  <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
                    <h2 className="text-2xl font-semibold mb-2">Course Details</h2>
                    <div className="space-y-4">
                      {details.map((detail, index) => (
                        <div key={index} className="flex items-start">
                          <HiOutlineLightningBolt className="bg-[#7D23E0] text-white rounded-lg mt-1 mr-3 w-4 h-4" />
                          <div>
                            {detail.title && <span className=" text-[#787878]">{detail.title} <br /></span>}
                            <span className="text-sm md:text-lg font-semibold">{detail.description}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* More Details */}
                  <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
                    <h2 className="text-2xl font-bold mb-2">More Details</h2>
                    <div className="space-y-4">
                      {singleOnlineCourse?.ordered_features?.map((detail, index) => (
                        <li key={index} className="flex items-start border-[#EFEFEF] border-b md:py-2">
                          <span className="font-medium text-gray-600 mr-2">{String(index + 1).padStart(2, '0')}.</span>
                          <span className="text-sm ms:text-base font-medium">{detail?.feature_name}</span>
                        </li>
                      ))}
                    </div>
                  </div>

                  {/* Syllabus */}
                  <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
                    <h2 className="text-2xl font-bold mb-2">Syllabus</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Syllabus.map((syllabus, index) => (
                        <div key={index} className="flex items-center p-4 border-[#EAECF0] border-2 rounded-lg space-x-4">
                          <div className="bg-[#7D23E0] text-2xl text-white rounded-lg mt-1 w-16 h-16 flex items-center justify-center">
                            {syllabus.subject ? syllabus.subject.slice(0, 1).toUpperCase() : ''}
                          </div>
                          <div>
                            {syllabus.subject && <span className="font-bold text-xl">{syllabus.subject}</span>}
                            {syllabus.classes && <p className="font-medium text-lg text-[#787878]">{syllabus.classes}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="block bg-[#7D23E0]  rounded-lg text-white p-3 m-2 mx-auto text-xl w-full md:w-auto">
                      Download Curriculum
                    </button>
                  </div>

                  {/* Free Demo Lectures */}
                  <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-2xl font-bold mb-2">Free Demo Lectures</h2>
                      <a href="#" className="text-gray-500 text-xl font-semibold hover:underline">
                        See all
                      </a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {singleOnlineCourse?.demo_lectures?.map((lecture, index) => (
                        <div key={index} className="rounded-lg shadow-lg p-4">
                          <div>
                            <img
                              src="https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg"
                              alt={lecture.thumbnail.url}
                              className="w-full h-28 object-cover rounded-lg"
                            />
                            {/* lecture?.video?.url */}
                            {/* <div className="flex items-center text-gray-500 text-xs mt-2">
                              ⏱ {lecture.duration}
                            </div> */}
                          </div>
                          <p className="text-sm md:text-lg font-semibold text-gray-600 mt-2">{lecture.name}</p>
                          <p className="text-sm  md:text-lg">{lecture.description}</p>

                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
                    <FAQ faqs={singleOnlineCourse?.faqs} />
                  </div>

                  {/* Learn from Expert Instructors*/}
                  <div className="md:max-w-[850px] mx-auto py-4 md:p-4">
                    <h2 className="text-2xl font-bold mb-4">
                      Learn from <span className="text-[#7D23E0]">Expert Instructors</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {singleOnlineCourse?.faculty?.map((instructor, index) => (
                        <div
                          key={index}
                          className="flex items-center p-4 border-[#EAECF0] border-2 rounded-lg space-x-4"
                        >
                          <img
                            src={instructor?.images[0]?.url}
                            alt={instructor?.name}
                            className="rounded-lg w-20 h-20 object-cover"
                          />
                          <div className="flex flex-col">
                            <span className="font-bold text-lg">{instructor?.name}</span>
                            <span className="font-medium text-xs text-[#787878]">
                              {instructor?.subjects[0]}
                            </span>
                            <div className="flex space-x-4 mt-1 text-sm text-[#333]">
                              <span className="font-bold text-md"> {instructor?.rating} <br /> <span className="font-medium text-xs text-[#787878]"> Total Rating </span> </span>
                              <span className="font-bold text-md">{instructor?.experience} <br /> <span className="font-medium text-xs text-[#787878]">  Years of Experience </span></span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sticky Pricing Section on the Left */}
                <div
                  ref={section2Ref}
                  className={`md:block bg-white w-[380px]  right-0  sticky h-fit   top-10 z-20 shadow-md rounded-md
                             hidden transition-opacity duration-300   ${!isSection1Visible ? "opacity-100" : "opacity-0"
                    }`}
                >
                  <div className="md:sticky md:top-16 z-20 m-4">
                    <div className="overflow-hidden rounded-lg">
                      <img src={singleOnlineCourse?.image?.url}
                        alt={"batchTitle"} className="w-full h-40 object-cover rounded-lg" />

                      <div className="space-y-4 p-4">
                        <div>
                          <h1 className=" font-medium text-xl py-2">{singleOnlineCourse?.name}</h1>
                        </div>

                        <div className="flex items-center justify-between border-t-2 border-[#E5E7EB] py-4">
                          <div className="text-2xl font-bold text-[#5A4BDA]">
                            ₹{instructorData.price}{" "}
                            <span className="text-[#71717A] line-through text-lg">₹{instructorData.originalPrice}</span>
                          </div>
                          <div className="bg-[#DFF1E4] text-[#1B7938] text-sm font-semibold px-2 py-1 rounded-md">
                            {instructorData.discountPercentage}% OFF
                          </div>
                        </div>

                        {/* CTA Button */}
                        <button className="w-full bg-[#5A4BDA] text-white py-4 px-4 rounded text-sm font-medium hover:bg-[#6519C1] transition mt-3">
                          Continue
                        </button>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>
          <DownloadOurApp />
          <LearnOstello />
          <Footer />
        </div>
      </main>
    </div>
  );
};

export default dynamic(() => Promise.resolve(PurchaseCourse), { ssr: false });
