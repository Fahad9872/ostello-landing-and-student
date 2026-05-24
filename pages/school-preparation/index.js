import React from "react";
import NavBar from "../../components/pages/HomeLanding/Header/Navbar";
import App from "../../components/pages/HomeLanding/App";
import Footer from "../../components/layout/Footer";
import image1 from "../../assets/Pages/Exams/school-preparation (1).png";
import image2 from "../../assets/Pages/Exams/school-preparation (2).png";
import image3 from "../../assets/Pages/Exams/school-preparation (3).png";
import image4 from "../../assets/Pages/Exams/clat (4).png";
import { HiChevronRight } from "react-icons/hi";
import MetaHelmet from "../../components/MetaHelmet";
import LearnOstello from "../../components/LearnOstello";

export default function SchoolExamPage({ meta }) {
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

                {/* School Exams */}
                <span className="text-purple-600 font-semibold">
                  School Exam
                </span>
              </div>
              <p className="md:text-[48px] text-[36px] md:leading-[50px] leading-[42px] mt-3 font-bold text-gray-900 mb-4">
                School Exams(6th to 12th)
              </p>

              <div className="my-3 md:hidden block">
                <img
                  src={image3.src} // Replace with your Next.js Image URL
                  alt="School Exams Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              <p className="text-[#535862] md:text-[20px] text-[18px] mb-6">
                Achieve academic excellence with Ostello’s tailored courses for
                Grades 9–12. Designed for CBSE, ICSE, and State Board students,
                our platform provides all-in-one resources and expert guidance
                to make exam preparation easier and more effective
              </p>

              {/* Image Section */}
              <div className="mb-8 md:block hidden">
                <img
                  src={image1.src} // Replace with your Next.js Image URL
                  alt="School Exams Students"
                  className="rounded-lg shadow-md w-full"
                />
              </div>

              {/* What is School Exams Section */}
              <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                School Exams
              </p>
              <p className="text-[#535862] text-[18px] mb-6">
                Master school exams with Ostello’s subject-specific courses for
                Grades 9–12. Whether you’re preparing for CBSE, ICSE, or State
                Board exams, our platform offers comprehensive resources to help
                you excel.
              </p>
              <div className="mb-8 md:block hidden">
                <img
                  src={image2.src} // Replace with your Next.js Image URL
                  alt="School Exams Preparation"
                  className="rounded-lg shadow-md w-full"
                />
              </div>

              <div className="my-3 md:hidden block">
                <img
                  src={image4.src} // Replace with your Next.js Image URL
                  alt="School Exams Students"
                  className="rounded-lg shadow-md h-[240px] w-full"
                />
              </div>

              {/* Quote Section */}
              <blockquote className="border-l-4 border-[#6941C6] pl-4 italic text-gray-600 mb-6 md:text-[24px] text-[20px]">
                "Education is the key to unlocking the world, and School Exams
                is the door that leads you to limitless <br /> opportunities."
              </blockquote>

              <div className="bg-gray-50 md:py-12 py-5">
                <div className="mx-auto ">
                  {/* Why Choose Section */}
                  <h2 className="md:text-[24px] text-[20px] font-bold text-gray-900 mb-6">
                    What Makes Ostello the Best Choice for School Exams?
                  </h2>
                  <ul className="space-y-4">
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Tailored Content:
                          </strong>{" "}
                        </div>
                        Customized courses for different boards and grades.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Expert Guidance:
                          </strong>{" "}
                        </div>
                        Learn from seasoned educators.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Concept Clarity:
                          </strong>{" "}
                        </div>
                        Engaging lessons that simplify complex topics.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Revision Tools:
                          </strong>{" "}
                        </div>
                        Summarized notes and flashcards for quick reviews.
                      </div>
                    </li>
                    <li className="flex items-center">
                      <div className=" text-[#535862] text-[18px] md:flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <strong className=" font-bold text-[#7D23E0]">
                            Practice Papers:
                          </strong>{" "}
                        </div>
                        Extensive question banks to boost confidence.
                      </div>
                    </li>
                  </ul>

                  {/* Key Features Section */}
                  <h2 className="text-[24px] font-bold text-gray-900 mt-10 mb-6">
                    Key Highlights:{" "}
                  </h2>
                  <ul className="list-decimal list-inside space-y-2 text-[#535862]">
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Board-Specific Modules:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Designed to align with CBSE, ICSE, and State Board
                        syllabi.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Interactive Sessions:
                      <p className="font-medium text-[#535862]">
                        Engage with teachers for better understanding.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Daily Practice Tests:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Regular assessments to improve retention.
                      </p>
                    </li>
                    <li className="text-[18px] font-bold flex flex-wrap items-center gap-1 text-[#7D23E0]">
                      Parent Updates:
                      <p className="font-medium text-[#535862]">
                        {" "}
                        Regular progress reports to keep parents informed.
                      </p>
                    </li>
                  </ul>

                  {/* Footer Section */}
                  <div className=" mt-8 rounded-md ">
                    <p className="text-[#535862] text-[24px]">
                      Ostello ensures students are well-prepared to achieve
                      outstanding results in their school exams and lay a strong
                      foundation for future studies.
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
    title: "School Exam Preparation | Tailored Learning by Ostello",
    description:
      "Prepare for school exams with Ostello’s personalized courses, expert tutors, and smart study tools to help you succeed in every subject.",
    link: "https://www.ostello.co.in/School Exams",
    keywords:
      "School Preparation, School Exams, School Study Materials, School Exam Tips, Exam Preparation for Students",
  };
  //
  return {
    props: {
      meta,
    },
  };
};
