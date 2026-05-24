import React from "react";
import NavBar from "../../components/pages/HomeLanding/Header/Navbar";
import App from "../../components/pages/HomeLanding/App";
import Footer from "../../components/layout/Footer";
import image1 from "../../assets/Pages/Exams/defence-exams (1).png";
import image2 from "../../assets/Pages/Exams/defence-exams (2).png";
import image3 from "../../assets/Pages/Exams/defence-exams (3).png";
import image4 from "../../assets/Pages/Exams/defence-exams (4).png";
import { HiChevronRight } from "react-icons/hi";
import MetaHelmet from "../../components/MetaHelmet";
import LearnOstello from "../../components/LearnOstello";

export default function DefenceExamsPage({ meta }) {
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

                {/* Defence Exams */}
                <span className="text-purple-600 font-semibold">
                  Defence Exams
                </span>
              </div>
              <p className="md:text-[48px] text-[36px] md:leading-[50px] leading-[42px] mt-3 font-bold text-gray-900 mb-4">
                Defence Exams
              </p>

              <div className="my-3 md:hidden block">
                <img
                  src={image3.src} // Replace with your Next.js Image URL
                  alt="Defence Exams Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              <p className="text-[#535862] md:text-[20px] text-[18px] mb-6">
                Gear up for defense entrance exams like NDA, CDS, and AFCAT with
                Ostello’s comprehensive courses. Our expert-curated resources,
                practice tests, and strategic guidance are designed to help you
                achieve success in these highly competitive exams
              </p>

              {/* Image Section */}
              <div className="mb-8 md:block hidden">
                <img
                  src={image1.src} // Replace with your Next.js Image URL
                  alt="Defence Exams Students"
                  className="rounded-lg shadow-md w-full h-[500px]"
                />
              </div>

              {/* What is Defence Exams Section */}
              <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                Why Ostello for Defence Exam?
              </p>
              <p className="text-[#535862] text-[18px] mb-6">
                Prepare for defence entrance exams like NDA, CDS, and AFCAT with
                Ostello’s all-encompassing courses. Our expert resources, mock
                tests, and strategic insights empower candidates to excel in
                these competitive exams
              </p>
              <div className="mb-8 md:block hidden">
                <img
                  src={image2.src} // Replace with your Next.js Image URL
                  alt="Defence Exams Preparation"
                  className="rounded-lg shadow-md w-full h-[500px]"
                />
              </div>

              <div className="my-3 md:hidden block">
                <img
                  src={image4.src} // Replace with your Next.js Image URL
                  alt="Defence Exams Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              {/* Quote Section */}
              <blockquote className="border-l-4 border-[#6941C6] pl-4 italic text-gray-600 mb-6 md:text-[24px] text-[20px]">
                "Education is the key to unlocking the world, and Defence Exams
                is the door that leads you to limitless <br /> opportunities."
              </blockquote>

              <div className="bg-gray-50 md:py-12 py-5">
                <div className="mx-auto ">
                  {/* Why Choose Section */}
                  <h2 className="md:text-[24px] text-[20px] font-bold text-gray-900 mb-6">
                    Why Ostello for Defence Exams?
                  </h2>
                  <ul className="space-y-4">
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Exam-Specific Modules:
                          </strong>{" "}
                        </div>
                        Comprehensive coverage tailored to each exam.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Mock Tests:
                          </strong>{" "}
                        </div>
                        Practice with past papers and simulated tests.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Strategy Sessions:
                          </strong>{" "}
                        </div>
                        Expert advice to enhance your preparation approach.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Interactive Lessons:
                          </strong>{" "}
                        </div>
                        Engaging content to retain critical information.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Current Affairs:
                          </strong>{" "}
                        </div>
                        Stay updated with relevant topics for general awareness.
                      </div>
                    </li>
                  </ul>

                  {/* Key Features Section */}
                  <h2 className="text-[24px] font-bold text-gray-900 mt-10 mb-6">
                    Additional Offerings:
                  </h2>
                  <ul className="list-decimal list-inside space-y-2 text-[#535862]">
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Physical Fitness Tips:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Guidance on fitness requirements for defence aspirants.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Interview Preparation:
                      <p className="font-medium text-[#535862]">
                        Strategies to excel in SSB interviews.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Time-Bound Challenges:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Simulated tests to improve time management.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Discussion Forums:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Connect with peers and mentors for collaborative
                        learning.
                      </p>
                    </li>
                  </ul>

                  {/* Footer Section */}
                  <div className=" mt-8 rounded-md ">
                    <p className="text-[#535862] text-[24px]">
                      With Ostello, your journey to serving the nation becomes
                      focused and efficient, increasing your chances of success
                      in defence exams.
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
    title: "Defence Exam Preparation | Courses at Ostello",
    description:
      "Prepare for Defence Exams with Ostello. Access expert-led courses, mock tests, and personalized study resources for success in military exams.",
    link: "https://www.ostello.co.in/Defence Exams",
    keywords:
      "Defence Exams, Defence Exam Preparation, Military Exams, Defence Entrance Exam, Army Exam Preparation",
  };
  //
  return {
    props: {
      meta,
    },
  };
};
