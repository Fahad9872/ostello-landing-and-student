import React, { useEffect, useRef, useState } from "react";
import Footer from "../../components/layout/Footer";
import OstelloSubscribe from "../../components/pages/HomeLanding/OstelloSubscribe";
import Navbar from "../../components/pages/HomeLanding/Header/Navbar";
import { FaBook, FaStar, FaUserGraduate } from "react-icons/fa";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { AiOutlinePlayCircle } from "react-icons/ai";

// IntersectionObserver Setup Hook

const useIntersectionObserver = (targetRef, options) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting); // Entry's intersection status
      },
      { threshold: 0.1, ...options }
    );

    if (targetRef.current) {
      observer.observe(targetRef.current); // Observe the target element
    }

    return () => {
      if (targetRef.current) {
        observer.unobserve(targetRef.current); // Clean up observer
      }
    };
  }, [targetRef, options]);

  return isVisible;
};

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

const reviews = [
  {
    id: 1,
    name: "Nyárai-Horváth E.",
    time: "2 days ago",
    rating: 5,
    review:
      "It was a really good way of getting to know the basics of Data Science. From this, one can start to deepen their knowledge and start projects on their own too.",
    helpful: true,
  },
  {
    id: 2,
    name: "Swapnali Manohar P.",
    time: "a week ago",
    rating: 4,
    review:
      "Yes it was Great learning this course, I get to know about new concepts about data science. It will be good if there's zoom in and out option in videos for the students who are watching on mobile applications.",
    helpful: false,
  },
  {
    id: 3,
    name: "Giorgi K.",
    time: "a month ago",
    rating: 5,
    review:
      "I recently completed this course, and it was an incredibly engaging and rewarding experience. The journey was both insightful and comprehensive, making it an excellent starting point for anyone looking to explore this field.",
    helpful: true,
  },
  {
    id: 4,
    name: "Giga C.",
    time: "a month ago",
    rating: 3,
    review:
      "I think it would be better if lectures are longer and exercises more comprehensive and doable several at a time, like CS50 for example.",
    helpful: false,
  },
];

const instructorData = {
  name: "365 Careers",
  tagline: "Creating opportunities for Data Science and Finance students",
  rating: 4.5,
  reviews: 926214,
  students: 3144748,
  courses: 117,
  description: `
    365 Careers is the #1 best-selling provider of business, finance, and data science courses on Udemy. 
    The company's courses have been taken by more than 3,100,000 students in 210 countries. 
    People working at world-class firms like Apple, PayPal, and Citibank have completed 365 Careers trainings.
  `,
  topics: [
    "Finance – Finance fundamentals, Financial modeling in Excel, Valuation, Accounting, Capital budgeting",
    "Financial statement analysis (FSA), Investment banking (IB), Leveraged buyout (LBO)",
    "Financial planning and analysis (FP&A), Corporate budgeting, applying Python for Finance",
    "Tesla valuation case study, CFA, ACCA, and CPA",
  ],
  profileImage: "/images/instructor-placeholder.png", // Placeholder image
};

const PurchaseCourse = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [isExpanded, setIsExpanded] = useState(false);

  const toggleContent = () => {
    setIsExpanded(!isExpanded);
  };

  const [sections, setSections] = useState(courseData.sections);

  const toggleSection = (index) => {
    const updatedSections = sections.map((section, i) =>
      i === index ? { ...section, isExpanded: !section.isExpanded } : section
    );
    setSections(updatedSections);
  };

  const [showMore, setShowMore] = useState(false);

  const [price, setPrice] = useState(79.99); // Original price
  const [coupon, setCoupon] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const handleApplyCoupon = () => {
    // Define valid coupon and discount
    const validCoupons = {
      SAVE10: 10, // $10 off
      SAVE20: 20, // $20 off
    };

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

  const section1Ref = useRef(null); // Ref for section 1
  const section2Ref = useRef(null); // Ref for section 2

  const isSection1Visible = useIntersectionObserver(section1Ref, {
    rootMargin: "0px",
  });

  return (
    <div className="">
      <main className=" ">
        <div className="md:mb-[70px] md:max-w-[1350px] mx-auto">
          <div className="fixed top-0 z-50 bg-white md:max-w-[1350px] w-full mx-auto shadow">
            <Navbar usingFor="merchant" text={"text-[#667085]"} />
          </div>
        </div>
        <div>
          <div className="bg-gray-100 ">
            <div className="  ">
              <div className=" w-full  ">
                {/* Left Content */}
                <div className=" bg-white ">
                  <div ref={section1Ref} className="bg-[#1c1d1f]">
                    <div className="md:max-w-[1350px] mx-auto px-10 py-20 flex relative">
                      {/* Left content */}
                      <div
                        className="text-white flex-1"
                      >
                        <p className="text-sm text-gray-500">
                          <span className="text-white font-medium">
                            Development
                          </span>{" "}
                          › Data Science › Data Science
                        </p>
                        <h1 className="text-2xl font-medium text-white mt-2 leading-tight">
                          The Data Science Course: Complete Data Science
                          Bootcamp 2024
                        </h1>
                        <p className="text-sm text-gray-600 mt-2">
                          Complete Data Science Training: Math, Statistics,
                          Python, Advanced Statistics in Python, Machine and
                          Deep Learning
                        </p>

                        {/* Ratings */}
                        <div className="flex items-center mt-4">
                          <span className="bg-yellow-400 text-xs text-white px-4 py-1 rounded-md mr-2">
                            Bestseller
                          </span>
                          <div className="flex text-yellow-500">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                          </div>
                          <span className="text-sm text-gray-600 ml-2">
                            4.6
                          </span>
                          <span className="text-sm text-gray-500 ml-1">
                            (147,490 ratings)
                          </span>
                          <span className="text-sm text-gray-500 ml-2">
                            727,886 students
                          </span>
                        </div>

                        <p className="text-sm text-gray-500 mt-2">
                          Created by{" "}
                          <span className="text-gray-800">365 Careers</span>
                        </p>
                        <p className="text-sm text-gray-500">
                          Last updated 11/2024
                        </p>
                        <p className="text-sm text-gray-500">English</p>
                        <p className="text-sm text-gray-500 mt-2">
                          English [CC]
                        </p>
                      </div>

                      {/* Right Sidebar */}
                      <div
                        className={`md:block hidden bg-white w-[300px] top-5 right-0  absolute top-5 z-20
                            md:w-[300px]  z-20`}
                      >
                        <div className="bg-[#1c1d1f] z-20">
                          <div className="bg-white shadow-md overflow-hidden">
                            <div className="relative mb-6">
                              <img
                                src="https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg"
                                alt="Course Image"
                                className="w-full"
                              />
                            </div>

                            {/* Pricing Section */}
                            <div className="p-3">
                              <div className="text-2xl font-semibold mb-2 text-gray-800">
                                ${price.toFixed(2)}
                              </div>
                              <button
                                className="w-full bg-black text-white py-2 px-4 rounded text-sm font-medium hover:bg-gray-800 transition"
                                disabled={discountApplied}
                              >
                                Buy Now
                              </button>
                              <div className="text-sm text-gray-500 mt-4">
                                <p>30-Day Money-Back Guarantee</p>
                                <p>Full Lifetime Access</p>
                              </div>

                              <div className="mt-4 flex">
                                <input
                                  type="text"
                                  placeholder="Enter Coupon"
                                  value={coupon}
                                  onChange={(e) => setCoupon(e.target.value)}
                                  className="flex-grow border rounded-l py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                                />
                                <button
                                  className="bg-black text-white px-4 py-2 rounded-r text-sm font-medium hover:bg-gray-800 transition"
                                  onClick={handleApplyCoupon}
                                >
                                  Apply
                                </button>
                              </div>
                              {discountApplied && (
                                <p className="mt-2 text-sm text-green-500">
                                  Coupon applied! Discounted price: $
                                  {price.toFixed(2)}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:hidden block">
                    <div className="bg-white shadow-md overflow-hidden">
                      <div className="relative mb-6">
                        <img
                          src="https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg"
                          alt=""
                          className="w-full"
                        />
                      </div>

                      {/* Pricing Section */}
                      <div className="p-3">
                        <div className="text-2xl font-semibold mb-2 text-gray-800">
                          ${price.toFixed(2)}
                        </div>
                        <button
                          className="w-full bg-black text-white py-2 px-4 rounded text-sm font-medium hover:bg-gray-800 transition"
                          disabled={discountApplied}
                        >
                          Buy Now
                        </button>
                        <div className="text-sm text-gray-500 mt-4">
                          <p>30-Day Money-Back Guarantee</p>
                          <p>Full Lifetime Access</p>
                        </div>

                        <div className="mt-4 flex">
                          <input
                            type="text"
                            placeholder="Enter Coupon"
                            value={coupon}
                            onChange={(e) => setCoupon(e.target.value)}
                            className="flex-grow border rounded-l py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                          />
                          <button
                            className="bg-black text-white px-4 py-2 rounded-r text-sm font-medium hover:bg-gray-800 transition"
                            onClick={handleApplyCoupon}
                          >
                            Apply
                          </button>
                        </div>
                        {discountApplied && (
                          <p className="mt-2 text-sm text-green-500">
                            Coupon applied! Discounted price: $
                            {price.toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className=" md:max-w-[1350px] mx-auto">
                    <div className="md:flex w-full relative justify-between">
                      <div className="md:w-[70%]">
                        <div className="px-4 py-4 bg-white ">
                          <h2 className="text-lg font-semibold mb-2">
                            What you'll learn
                          </h2>
                          <div className="relative">
                            <ul className={`space-y-2`}>
                              {/* Fully visible items */}
                              <li className="flex items-start space-x-2">
                                <span className="text-green-500">✔</span>
                                <p>
                                  The course provides the entire toolbox you
                                  need to become a data scientist
                                </p>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-green-500">✔</span>
                                <p>
                                  Impress interviewers by showing an
                                  understanding of the data science field
                                </p>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-green-500">✔</span>
                                <p>
                                  Understand the mathematics behind Machine
                                  Learning (an absolute must which other courses
                                  don't teach!)
                                </p>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-green-500">✔</span>
                                <p>Perform linear and logistic regressions</p>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-green-500">✔</span>
                                <p>
                                  Fill up your resume with in-demand data
                                  science skills: Statistical analysis, Python
                                  programming with NumPy, pandas, matplotlib,
                                  and Seaborn
                                </p>
                              </li>

                              {/* Blurred partially visible item */}
                              {!isExpanded && (
                                <li className="flex items-start space-x-2 relative blur">
                                  <span className="text-green-500">✔</span>
                                  <p>
                                    The partially visible blurred item (example
                                    content)
                                  </p>
                                  {/* Blurry overlay */}
                                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-transparent backdrop-blur-md pointer-events-none"></div>
                                </li>
                              )}

                              {/* Hidden items */}
                              {isExpanded && (
                                <>
                                  <li className="flex items-start space-x-2">
                                    <span className="text-green-500">✔</span>
                                    <p>Learn how to pre-process data</p>
                                  </li>
                                  <li className="flex items-start space-x-2">
                                    <span className="text-green-500">✔</span>
                                    <p>
                                      Start coding in Python and learn how to
                                      use it for statistical analysis
                                    </p>
                                  </li>
                                  <li className="flex items-start space-x-2">
                                    <span className="text-green-500">✔</span>
                                    <p>Carry out cluster and factor analysis</p>
                                  </li>
                                </>
                              )}
                            </ul>

                            {/* Show more/less button */}
                            <button
                              onClick={toggleContent}
                              className="mt-4 text-indigo-600 hover:text-indigo-800 focus:outline-none"
                            >
                              {isExpanded ? "Show less" : "Show more"}
                            </button>
                          </div>
                        </div>

                        <div className="px-4 py-4 bg-white md:max-w-[1350px] mx-auto ">
                          <h2 className="text-2xl font-semibold mb-2">
                            {courseData.title}
                          </h2>
                          <p className="text-gray-500 mb-4">
                            {courseData.summary}
                          </p>
                          <div className="">
                            {sections.map((section, index) => (
                              <div
                                key={index}
                                className="border border-light-gray "
                              >
                                {/* Section Header */}
                                <div
                                  className="flex justify-between items-center p-4 cursor-pointer bg-[#f7f9fa] hover:bg-gray-200"
                                  onClick={() => toggleSection(index)}
                                >
                                  <div className="">
                                    <div className="flex items-center gap-2">
                                      <div className="">
                                        {section.isExpanded ? (
                                          <FaChevronUp />
                                        ) : (
                                          <FaChevronDown />
                                        )}
                                      </div>
                                      <h3 className="font-medium">
                                        {section.title}
                                      </h3>
                                    </div>
                                  </div>
                                  <p className="text-sm text-gray-500">
                                    {section.totalLectures}
                                  </p>
                                </div>

                                {/* Section Content */}
                                {section.isExpanded &&
                                  section.lectures.length > 0 && (
                                    <div className="space-y-2 p-4 bg-white">
                                      {section.lectures.map(
                                        (lecture, lectureIndex) => (
                                          <div
                                            key={lectureIndex}
                                            className="flex justify-between items-center text-sm text-gray-600"
                                          >
                                            <div className="flex items-center">
                                              {lecture.isPreview && (
                                                <span className="text-blue-500 text-xs flex items-center mr-2">
                                                  <AiOutlinePlayCircle className="mr-1" />
                                                  Preview
                                                </span>
                                              )}
                                              <span>{lecture.title}</span>
                                            </div>
                                            <span className="text-gray-500">
                                              {lecture.duration}
                                            </span>
                                          </div>
                                        )
                                      )}
                                    </div>
                                  )}

                                {/* Placeholder for sections without lectures */}
                                {section.isExpanded &&
                                  section.lectures.length === 0 && (
                                    <div className="p-4 text-sm text-gray-500">
                                      No lectures available in this section.
                                    </div>
                                  )}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="px-4 py-4 bg-white  md:max-w-[1350px] mx-auto ">
                          {/* Header Section */}
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="w-20 h-20 rounded-full border-2 border-light-gray">
                              {" "}
                              <img
                                src={
                                  "https://img-c.udemycdn.com/user/200_H/8280056_7887_3.jpg"
                                }
                                alt={instructorData.name}
                                className="w-full h-full rounded-full border border-light-gray "
                              />
                            </div>

                            <div>
                              <h2 className="text-xl font-semibold text-gray-800">
                                {instructorData.name}
                              </h2>
                              <p className="text-gray-600">
                                {instructorData.tagline}
                              </p>
                            </div>
                          </div>

                          {/* Stats Section */}
                          <div className="flex items-center space-x-6 text-gray-600 mb-4">
                            <div className="flex items-center space-x-1">
                              <FaStar className="text-yellow-500" />
                              <span className="font-medium">
                                {instructorData.rating}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FaUserGraduate className="text-gray-500" />
                              <span>
                                {instructorData.students.toLocaleString()}{" "}
                                Students
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <FaBook className="text-gray-500" />
                              <span>{instructorData.courses} Courses</span>
                            </div>
                          </div>

                          {/* Description Section */}
                          <p className="text-gray-700">
                            {instructorData.description}
                            {showMore && (
                              <span>
                                {" "}
                                Currently, 365 focuses on the following topics
                                on Udemy:
                                <ul className="list-disc list-inside mt-2 text-gray-700">
                                  {instructorData.topics.map((topic, index) => (
                                    <li key={index}>{topic}</li>
                                  ))}
                                </ul>
                              </span>
                            )}
                          </p>

                          {/* Show More Button */}
                          <button
                            className="mt-4 text-indigo-600 font-medium hover:underline"
                            onClick={() => setShowMore(!showMore)}
                          >
                            {showMore ? "Show less" : "Show more"}
                          </button>
                        </div>

                        <div className="px-4 py-4 bg-white md:max-w-[1350px] mx-auto  ">
                          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                            ⭐ 4.6 course rating • 147K ratings
                          </h2>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {reviews.map((review) => (
                              <div
                                key={review.id}
                                className="p-4 border-b border-light-gray rounded-lg bg-gray-50 "
                              >
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center">
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-300 text-gray-800 font-semibold  mr-3">
                                      <img
                                        src="https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg"
                                        alt=""
                                        className="w-full h-full rounded-full"
                                      />
                                    </div>
                                    <div>
                                      <h3 className="font-semibold text-gray-800">
                                        {review.name}
                                      </h3>
                                      <p className="text-sm text-gray-500">
                                        {review.time}
                                      </p>
                                    </div>
                                  </div>
                                  <span className="text-yellow-500">
                                    {renderStars(review.rating)}
                                  </span>
                                </div>
                                <p className="text-gray-700 mb-3">
                                  {review.review}
                                </p>
                                <div className="flex items-center text-sm text-gray-500">
                                  <p className="mr-2">Helpful?</p>
                                  <button className="mr-2 flex items-center text-gray-600 hover:text-black">
                                    👍
                                  </button>
                                  <button className="flex items-center text-gray-600 hover:text-black">
                                    👎
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>



                      <div
                        ref={section2Ref}
                        className={`md:block bg-white w-[450px]  right-0  sticky h-fit   top-5 z-20
                             hidden transition-opacity duration-300 p-10  ${
                               !isSection1Visible ? "opacity-100" : "opacity-0"
                             }`}
                      >
                        <div className="bg-[#1c1d1f] ">
                          <div className="bg-white shadow-md overflow-hidden">
                            <div className="relative mb-6">
                              <img
                                src="https://letsenhance.io/static/8f5e523ee6b2479e26ecc91b9c25261e/1015f/MainAfter.jpg"
                                alt="Course Image"
                                className="w-full"
                              />
                            </div>

                            {/* Pricing Section */}
                            <div className="p-3">
                              <div className="text-2xl font-semibold mb-2 text-gray-800">
                                ${price.toFixed(2)}
                              </div>
                              <button
                                className="w-full bg-black text-white py-2 px-4 rounded text-sm font-medium hover:bg-gray-800 transition"
                                disabled={discountApplied}
                              >
                                Buy Now
                              </button>
                              <div className="text-sm text-gray-500 mt-4">
                                <p>30-Day Money-Back Guarantee</p>
                                <p>Full Lifetime Access</p>
                              </div>

                              <div className="mt-4 flex">
                                <input
                                  type="text"
                                  placeholder="Enter Coupon"
                                  value={coupon}
                                  onChange={(e) => setCoupon(e.target.value)}
                                  className="flex-grow border rounded-l py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                                />
                                <button
                                  className="bg-black text-white px-4 py-2 rounded-r text-sm font-medium hover:bg-gray-800 transition"
                                  onClick={handleApplyCoupon}
                                >
                                  Apply
                                </button>
                              </div>
                              {discountApplied && (
                                <p className="mt-2 text-sm text-green-500">
                                  Coupon applied! Discounted price: $
                                  {price.toFixed(2)}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>


                    </div>
                  </div>
                </div>

                {/* Right Sticky Section */}
              </div>
            </div>
          </div>
          <OstelloSubscribe />
          <Footer />
        </div>
      </main>
    </div>
  );
};

export default PurchaseCourse;
