import React from "react";
import NavBar from "../../components/pages/HomeLanding/Header/Navbar";
import App from "../../components/pages/HomeLanding/App";
import Footer from "../../components/layout/Footer";
import image1 from "../../assets/Pages/Exams/neet (1).png";
import image2 from "../../assets/Pages/Exams/neet (2).png";
import image3 from "../../assets/Pages/Exams/neet (3).png";
import image4 from "../../assets/Pages/Exams/clat (4).png";
import { HiChevronRight } from "react-icons/hi";
import MetaHelmet from "../../components/MetaHelmet";
import LearnOstello from "../../components/LearnOstello";

export default function NEETPage({ meta }) {
  return (
    <>
      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
      />
      <main>
        <div className="md:max-w-[1440px] mx-auto ">
        <NavBar />
        </div>
        <div className="md:max-w-[1440px] mx-auto ">
          <div className="bg-white py-5">
            <div className="mx-auto px-4 sm:px-6 md:px-20">
              <div className="flex items-center space-x-2 text-gray-600 text-[14px]">
                {/* Home */}
                <span className="hover:text-gray-800 cursor-pointer">Home</span>
                <HiChevronRight className="text-gray-400" />

                {/* Exam we cover */}
                <span className="hover:text-gray-800 cursor-pointer">
                  Exam we cover
                </span>
                <HiChevronRight className="text-gray-400" />

                {/* NEET */}
                <span className="text-purple-600 font-semibold">NEET</span>
              </div>
              <p className="md:text-[48px] text-[36px] md:leading-[50px] leading-[42px] mt-3 font-bold text-gray-900 mb-4">
                NEET (National Eligibility Entrance Test)
              </p>

              <div className="my-3 md:hidden block">
                <img
                  src={image3.src} // Replace with your Next.js Image URL
                  alt="NEET Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              <p className="text-[#535862] md:text-[20px] text-[18px] mb-6">
                The National Eligibility cum Entrance Test (NEET) is a
                nationwide medical entrance examination conducted in India for
                admission to undergraduate medical, dental, and allied
                healthcare courses. It is the gateway to prestigious
                institutions offering MBBS, BDS, and AYUSH courses in government
                and private colleges across the country
              </p>

              {/* Image Section */}
              <div className="mb-8 md:block hidden">
                <img
                  src={image1.src} // Replace with your Next.js Image URL
                  alt="NEET Students"
                  className="rounded-lg shadow-md w-full"
                />
              </div>

              {/* What is NEET Section */}
              <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                What is NEET ?
              </p>
              <p className="text-[#535862] text-[18px] mb-6">
                Ace the NEET with Ostello’s expert-designed resources and
                comprehensive modules. NEET is one of the most challenging exams
                for aspiring medical students, and we ensure you’re prepared to
                tackle it with confidence. Covering all topics in Physics,
                Chemistry, and Biology, our courses emphasize clarity and
                retention
              </p>
              <div className="mb-8 md:block hidden">
                <img
                  src={image2.src} // Replace with your Next.js Image URL
                  alt="NEET Preparation"
                  className="rounded-lg shadow-md w-full"
                />
              </div>

              <div className="my-3 md:hidden block">
                <img
                  src={image4.src} // Replace with your Next.js Image URL
                  alt="NEET Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              {/* Quote Section */}
              <blockquote className="border-l-4 border-[#6941C6] pl-4 italic text-gray-600 mb-6 md:text-[24px] text-[20px]">
                "Education is the key to unlocking the world, and NEET is the
                door that leads you to limitless <br /> opportunities."
              </blockquote>

              <div className="bg-gray-50 md:py-12 py-5">
                <div className="mx-auto ">
                  {/* Why Choose Section */}
                  <h2 className="md:text-[24px] text-[20px] font-bold text-gray-900 mb-6">
                    Why Ostello is Your Best Partner for NEET Preparation:
                  </h2>
                  <ul className="space-y-4">
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Exhaustive Content:
                          </strong>{" "}
                        </div>
                        Detailed lessons covering the entire NEET syllabus.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            High-Quality Practice Material:
                          </strong>{" "}
                        </div>
                        Access to a wide range of questions, including previous
                        years' papers.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Concept Clarity:
                          </strong>{" "}
                        </div>
                        Simplified explanations of complex topics.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Timed Mock Tests:
                          </strong>{" "}
                        </div>
                        Develop time-management skills essential for NEET.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Time-Management Tips:
                          </strong>{" "}
                        </div>
                        Strategies to maximize efficiency during the exam.
                      </div>
                    </li>
                  </ul>

                  {/* Key Features Section */}
                  <h2 className="text-[24px] font-bold text-gray-900 mt-10 mb-6">
                    Additional Benefits:
                  </h2>
                  <ul className="list-decimal list-inside space-y-2 text-[#535862]">
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      AI-Driven Insights:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Get personalized feedback and insights to refine your
                        preparation.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Live Classes:
                      <p className="font-medium text-[#535862]">
                        Interactive sessions with real-time doubt resolution.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Topic-Wise Tests:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Focused assessments to master specific areas.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Discussion Forums:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Collaborate and learn with peers and mentors
                      </p>
                    </li>
                  </ul>

                  {/* Footer Section */}
                  <div className=" mt-8 rounded-md ">
                    <p className="text-[#535862] text-[24px]">
                      With Ostello, you can systematically approach your NEET
                      preparation and address weaknesses effectively. Our
                      practice-focused strategy ensures you’re ready to achieve
                      your medical dreams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <App />
        <div className="md:max-w-[1440px] mx-auto ">
          <LearnOstello />
          <Footer />
        </div>
      </main>
    </>
  );
}

export const getStaticProps = async () => {
  const meta = {
    title: "NEET Exam Preparation | Tailored Learning at Ostello",
    description:
      "Prepare for NEET with Ostello’s personalized study plans, mock tests, and expert educators. Achieve your dream score with our tailored courses.",
    link: "https://www.ostello.co.in/NEET",
    keywords:
      "NEET, NEET Preparation, NEET Study Material, NEET Mock Tests, NEET Coaching",
  };
  //
  return {
    props: {
      meta,
    },
  };
};
