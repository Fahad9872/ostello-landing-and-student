import React from "react";
import NavBar from "../../components/pages/HomeLanding/Header/Navbar";
import App from "../../components/pages/HomeLanding/App";
import Footer from "../../components/layout/Footer";
import image1 from "../../assets/Pages/Exams/clat (1).png";
import image2 from "../../assets/Pages/Exams/clat (2).png";
import image3 from "../../assets/Pages/Exams/clat (3).png";
import image4 from "../../assets/Pages/Exams/clat (4).png";
import { HiChevronRight } from "react-icons/hi";
import MetaHelmet from "../../components/MetaHelmet";
import LearnOstello from "../../components/LearnOstello";

export default function ClatPage({ meta }) {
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

                {/* CLAT */}
                <span className="text-purple-600 font-semibold">CLAT</span>
              </div>
              <p className="md:text-[48px] text-[36px] md:leading-[50px] leading-[42px] mt-3 font-bold text-gray-900 mb-4">
                CLAT (Common Law Admission Test)
              </p>

              <div className="my-3 md:hidden block">
                <img
                  src={image3.src} // Replace with your Next.js Image URL
                  alt="CLAT Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              <p className="text-[#535862] md:text-[20px] text-[18px] mb-6">
                The Common Law Admission Test (CLAT) is a national-level
                entrance examination conducted for admission to undergraduate
                (UG) and postgraduate (PG) law programs offered by 22 National
                Law Universities (NLUs) in India. It is also accepted by several
                private law schools and universities. CLAT is known for its
                rigorous and competitive nature, attracting law aspirants
                nationwide.
              </p>

              {/* Image Section */}
              <div className="mb-8 md:block hidden">
                <img
                  src={image1.src} // Replace with your Next.js Image URL
                  alt="CLAT Students"
                  className="rounded-lg shadow-md w-full"
                />
              </div>

              {/* What is CLAT Section */}
              <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                What is CLAT ?
              </p>
              <p className="text-[#535862] text-[18px] mb-6">
                Ostello’s CLAT preparation courses are designed to help you
                succeed in this competitive law entrance exam. Focused on
                building legal aptitude, logical reasoning, and general
                knowledge, our expert-designed curriculum prepares you
                thoroughly.
              </p>
              <div className="mb-8 md:block hidden">
                <img
                  src={image2.src} // Replace with your Next.js Image URL
                  alt="CLAT Preparation"
                  className="rounded-lg shadow-md w-full"
                />
              </div>

              <div className="my-3 md:hidden block">
                <img
                  src={image4.src} // Replace with your Next.js Image URL
                  alt="CLAT Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              {/* Quote Section */}
              <blockquote className="border-l-4 border-[#6941C6] pl-4 italic text-gray-600 mb-6 md:text-[24px] text-[20px]">
                "Education is the key to unlocking the world, and CLAT is the
                door that leads you to limitless <br /> opportunities."
              </blockquote>

              <div className="bg-gray-50 md:py-12 py-5">
                <div className="mx-auto ">
                  {/* Why Choose Section */}
                  <h2 className="md:text-[24px] text-[20px] font-bold text-gray-900 mb-6">
                    Why Ostello is Ideal for CLAT Preparation:
                  </h2>
                  <ul className="space-y-4">
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Legal Aptitude Training:
                          </strong>{" "}
                        </div>
                        Comprehensive modules on law-related topics.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Logical Reasoning Practice:
                          </strong>{" "}
                        </div>
                        Specialized exercises to enhance critical thinking.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Current Affairs Updates:
                          </strong>{" "}
                        </div>
                        Regular insights to stay updated on general knowledge.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Mock Tests and Analysis:
                          </strong>{" "}
                        </div>
                        Practice under real exam conditions with detailed
                        feedback.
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
                    Additional Resources:
                  </h2>
                  <ul className="list-decimal list-inside space-y-2 text-[#535862]">
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Reading Comprehension Tools:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Improve speed and accuracy in language-based questions.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Legal Knowledge Sessions:
                      <p className="font-medium text-[#535862]">
                        Insights into legal principles and landmark cases.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Weekly Quizzes:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Regular evaluations to reinforce learning.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Expert-Led Webinars:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Learn strategies and tips from legal experts.
                      </p>
                    </li>
                  </ul>

                  {/* Footer Section */}
                  <div className=" mt-8 rounded-md ">
                    <p className="text-[#535862] text-[24px]">
                      Ostello equips you with the skills and knowledge necessary
                      to crack the CLAT and gain admission to prestigious law
                      schools.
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
    title: "CLAT Exam Preparation | Courses & Resources at Ostello",
    description:
      "Get expert guidance and personalized courses for CLAT exam preparation. Practice mock tests and access study resources at Ostello.",
    link: "https://www.ostello.co.in/CLAT",
    keywords:
      "CLAT, CLAT Preparation, CLAT Courses, CLAT Exam, Law Entrance Exam",
  };
  //
  return {
    props: {
      meta,
    },
  };
};
