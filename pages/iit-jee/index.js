import React from "react";
import NavBar from "../../components/pages/HomeLanding/Header/Navbar";
import App from "../../components/pages/HomeLanding/App";
import Footer from "../../components/layout/Footer";
import image1 from "../../assets/Pages/Exams/iit-jee (1).png";
import image2 from "../../assets/Pages/Exams/iit-jee (2).png";
import image3 from "../../assets/Pages/Exams/iit-jee (3).png";
import image4 from "../../assets/Pages/Exams/iit-jee (4).png";
import { HiChevronRight } from "react-icons/hi";
import MetaHelmet from "../../components/MetaHelmet";
import LearnOstello from "../../components/LearnOstello";

export default function IITJeePage({ meta }) {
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

                {/* IIT-JEE */}
                <span className="text-purple-600 font-semibold">IIT-JEE</span>
              </div>
              <p className="md:text-[48px] text-[36px] md:leading-[50px] leading-[42px] mt-3 font-bold text-gray-900 mb-4">
                IIT-JEE (Indian Institutes of Technology Joint Entrance
                Examination)
              </p>

              <div className="my-3 md:hidden block">
                <img
                  src={image3.src} // Replace with your Next.js Image URL
                  alt="IIT-JEE Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              <p className="text-[#535862] md:text-[20px] text-[18px] mb-6">
                The Joint Entrance Examination (JEE) is one of the most
                prestigious engineering entrance exams in India, conducted for
                admission into undergraduate engineering programs at the Indian
                Institutes of Technology (IITs), National Institutes of
                Technology (NITs), Indian Institutes of Information Technology
                (IIITs), and other centrally funded technical institutions
              </p>

              {/* Image Section */}
              <div className="mb-8 md:block hidden">
                <img
                  src={image1.src} // Replace with your Next.js Image URL
                  alt="IIT-JEE Students"
                  className="rounded-lg shadow-md w-full"
                />
              </div>

              {/* What is IIT-JEE Section */}
              <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                What is IIT - JEE ?
              </p>
              <p className="text-[#535862] text-[18px] mb-6">
                Ostello’s in-depth courses and personalized mentorship are
                designed to help you excel in IIT-JEE. Known for its rigorous
                syllabus, IIT-JEE demands a strong foundation in Physics,
                Chemistry, and Mathematics. Our platform provides the tools you
                need to secure top ranks
              </p>
              <div className="mb-8 md:block hidden">
                <img
                  src={image2.src} // Replace with your Next.js Image URL
                  alt="IIT-JEE Preparation"
                  className="rounded-lg shadow-md w-full"
                />
              </div>

              <div className="my-3 md:hidden block">
                <img
                  src={image4.src} // Replace with your Next.js Image URL
                  alt="IIT-JEE Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              {/* Quote Section */}
              <blockquote className="border-l-4 border-[#6941C6] pl-4 italic text-gray-600 mb-6 md:text-[24px] text-[20px]">
                "Education is the key to unlocking the world, and IIT-JEE is the
                door that leads you to limitless <br /> opportunities."
              </blockquote>

              <div className="bg-gray-50 md:py-12 py-5">
                <div className="mx-auto ">
                  {/* Why Choose Section */}
                  <h2 className="md:text-[24px] text-[20px] font-bold text-gray-900 mb-6">
                    Benefits of Preparing for IIT-JEE with Ostello:
                  </h2>
                  <ul className="space-y-4">
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Detailed Courses:
                          </strong>{" "}
                        </div>
                        Comprehensive modules covering every aspect of the
                        syllabus.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Personalized Mentorship:
                          </strong>{" "}
                        </div>
                        One-on-one guidance to address specific challenges.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Mock Tests:
                          </strong>{" "}
                        </div>
                        Simulate the exam environment with realistic tests.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Doubt-Solving Sessions:
                          </strong>{" "}
                        </div>
                        Interactive sessions to clarify complex concepts.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Performance Analytics:
                          </strong>{" "}
                        </div>
                        Track your progress and adjust your study plan
                        accordingly
                      </div>
                    </li>
                  </ul>

                  {/* Key Features Section */}
                  <h2 className="text-[24px] font-bold text-gray-900 mt-10 mb-6">
                    Key Offerings:{" "}
                  </h2>
                  <ul className="list-decimal list-inside space-y-2 text-[#535862]">
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Foundation Building:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Strong emphasis on fundamental concepts.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Advanced Problem Solving:
                      <p className="font-medium text-[#535862]">
                        Techniques to tackle complex problems.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Regular Assessments:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Identify weak areas with topic-wise and full-length
                        tests.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Resource Library:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Access to study materials, e-books, and video lectures.
                      </p>
                    </li>
                  </ul>

                  {/* Footer Section */}
                  <div className=" mt-8 rounded-md ">
                    <p className="text-[#535862] text-[24px]">
                      Join Ostello to streamline your preparation journey and
                      maximize your chances of cracking the IIT-JEE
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
    title: "IIT-JEE Exam Preparation | Learn with Ostello",
    description:
      "Crack IIT-JEE with Ostello’s personalized courses, expert tutors, and practice tests. Boost your performance and reach your goals with us.",
    link: "https://www.ostello.co.in/IIT-JEE",
    keywords: "IIT-JEE, IIT-JEE Preparation, IIT Exam, JEE Main, JEE Advanced",
  };
  //
  return {
    props: {
      meta,
    },
  };
};
