import React, { useState } from "react";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaRocket,
  FaTools,
} from "react-icons/fa";

import Educator1 from "../../../assets/Pages/Educators/educator (1).png";
import Educator2 from "../../../assets/Pages/Educators/educator (2).png";
import Educator3 from "../../../assets/Pages/Educators/educator (3).png";
import Educator4 from "../../../assets/Pages/Educators/educator (4).png";

import Institute1 from "../../../assets/Pages/Educators/institute (1).png";
import Institute2 from "../../../assets/Pages/Educators/institute (2).png";
import Institute3 from "../../../assets/Pages/Educators/institute (3).png";
import Institute4 from "../../../assets/Pages/Educators/institute (4).png";

const Choose = () => {
  const [activeTab, setActiveTab] = useState("educators");
  const handleTabChange = (tab) => setActiveTab(tab);
  return (
    <div>
      <div className="text-center mb-12">
        {/* <div className="border-2 border-[#DFE5EB] rounded-[20px] bg-[#EFF4F8] mb-2 w-fit px-3 text-[#5B6D83] font-semibold mx-auto mb-2">
          Why choose us ?
        </div> */}
        <h2 className="text-[25px] font-bold  mb-5">
          Why Sign Up with Ostello?
        </h2>
        <p className="text-[16px] text-[#787878]  mb-5">
          At Ostello, we’re redefining education, where AI empowers educators,
          and educators empower learners.
        </p>

        {/* <div className="flex justify-center gap-4 my-3">
          <button
            className={`md:px-6 py-2 font-medium ${
              activeTab === "educators"
                ? "text-[#7D23E0] border-b-2 border-[#7D23E0]"
                : "bg-gray-200 text-gray-800"
            }`}
            onClick={() => handleTabChange("educators")}
          >
            For Individual Educators
          </button>
          <button
            className={`md:px-6 py-2  font-medium ${
              activeTab === "institutes"
                ? "text-[#7D23E0] border-b-2 border-[#7D23E0]"
                : "bg-gray-200 text-gray-800"
            }`}
            onClick={() => handleTabChange("institutes")}
          >
            For Institutes/Academy
          </button>
        </div> */}
      </div>

      {activeTab === "educators" ? (
        <div>
          {" "}
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="text-center ">
              <img
                src={Educator1.src}
                className="w-[100px] h-[100px] mx-auto mb-2"
                alt=""
                srcset=""
              />
              <h3 className="text-[#161C2D] text-[24px] my-5">
                Reach the Right Students, Not Just More Students
              </h3>
              <p className="text-[#787878]  mx-auto text-[18px] mt-2">
                Join a network where your expertise truly matters. Ostello
                connects you with verified, goal-driven learners — from Class 6
                to college — who are serious about results, not just
                enrollments.
              </p>
            </div>
            <div className="text-center ">
              <img
                src={Educator2.src}
                className="w-[100px] h-[100px] mx-auto mb-2"
                alt=""
                srcset=""
              />
              <h3 className="text-[#161C2D] text-[24px] my-5">
                Teach Smarter with AI + Human Collaboration
              </h3>
              <p className="text-[#787878]  mx-auto text-[18px] mt-2">
                Use Ostello’s AI tools as your co-teacher — to auto-generate
                MCQs, assignments, and progress reports. Focus on what you do
                best — teaching — while AI handles the repetitive work.
              </p>
            </div>
            <div className="text-center ">
              <img
                src={Educator3.src}
                className="w-[100px] h-[100px] mx-auto mb-2"
                alt=""
                srcset=""
              />
              <h3 className="text-[#161C2D] text-[24px] my-5">
                Build Your Brand. Expand Your Reach.
              </h3>
              <p className="text-[#787878]  mx-auto text-[18px] mt-2">
                Your name deserves recognition. Host live or recorded courses,
                get featured across Ostello’s platform, grow your student
                following, and build a strong personal brand backed by real
                outcomes.
              </p>
            </div>
            <div className="text-center ">
              <img
                src={Educator4.src}
                className="w-[100px] h-[100px] mx-auto mb-2"
                alt=""
                srcset=""
              />
              <h3 className="text-[#161C2D] text-[24px] my-5">
                Earn Without Limits
              </h3>
              <p className="text-[#787878]  mx-auto text-[18px] mt-2">
                No setup fees. No hidden commissions. Teach in your style —
                live, hybrid, or recorded — and earn transparently through
                subscriptions, bundles, and micro-courses. Your growth = your
                income.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div>
          {" "}
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="text-center ">
              <img
                src={Institute1.src}
                className="w-[100px] h-[100px] mx-auto mb-2"
                alt=""
                srcset=""
              />
              <h3 className="text-[#161C2D] text-[24px] my-5">
                Expand Your Student
                <br className="md:block hidden" /> Base
              </h3>
              <p className="text-[#787878]  mx-auto text-[18px] mt-2">
                Grow your institute by reaching thousands of students across the
                country
              </p>
            </div>
            <div className="text-center ">
              <img
                src={Institute2.src}
                className="w-[100px] h-[100px] mx-auto mb-2"
                alt=""
                srcset=""
              />
              <h3 className="text-[#161C2D] text-[24px] my-5">
                Boost Enrollment with
                <br className="md:block hidden" /> Targeted Marketing{" "}
              </h3>
              <p className="text-[#787878]  mx-auto text-[18px] mt-2">
                Ostello’s platform helps you run campaigns that attract the
                right students to your courses
              </p>
            </div>
            <div className="text-center ">
              <img
                src={Institute3.src}
                className="w-[100px] h-[100px] mx-auto mb-2"
                alt=""
                srcset=""
              />
              <h3 className="text-[#161C2D] text-[24px] my-5">
                Efficiently Manage <br className="md:block hidden" /> Your
                Courses
              </h3>
              <p className="text-[#787878]  mx-auto text-[18px] mt-2">
                Streamline your course offerings, scheduling, and student
                management with our advanced tools
              </p>
            </div>
            <div className="text-center ">
              <img
                src={Institute4.src}
                className="w-[100px] h-[100px] mx-auto mb-2"
                alt=""
                srcset=""
              />
              <h3 className="text-[#161C2D] text-[24px] my-5">
                Online and Offline <br className="md:block hidden" />{" "}
                Flexibility
              </h3>
              <p className="text-[#787878]  mx-auto text-[18px] mt-2">
                Offer your courses online or hybrid to meet the demands of
                today’s students, while managing local centers seamlessly
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Choose;
