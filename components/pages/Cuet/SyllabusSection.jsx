import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import {
  FaBlog,
  FaBook,
  FaChalkboardTeacher,
  FaClipboardList,
} from "react-icons/fa";

export default function SyllabusSection() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const trigger = 300; // adjust scroll trigger point if needed
      if (window.scrollY > trigger) setIsSticky(true);
      else setIsSticky(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const router = useRouter();

  return (
    <div className="relative flex flex-col items-center  px-6 py-3 md:py-10 bg-gradient-to-b from-white to-purple-50 font-inter">
      {/* Heading Section */}
      <div className="max-w-5xl md:text-center mb-10">
        <h1 className="text-[25px] md:text-4xl font-bold text-gray-900 mb-4">
          CUET 2026: Syllabus, Exam Pattern, Eligibility, and Courses
        </h1>
        <p className="text-gray-600 text-[14px] md:text-lg leading-relaxed">
          Preparing for the CUET 2026 exam is an essential step for students
          aiming to secure admission to top central, state, and private
          universities across India. As one of the most important national-level
          entrance exams, CUET tests students’ knowledge and aptitude across
          multiple subjects. With the right preparation strategy, proper study
          material, online guidance, and a clear understanding of the syllabus,
          exam pattern, and eligibility criteria, students can achieve their
          dream college admission with confidence.
        </p>
      </div>

      {/* Cards Section */}
      {/* <div
        className={`w-full max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-300 `}
      >
       
        <div
          onClick={() => {
            router.push("/blogs");
          }}
          className="group relative bg-blue-100 hover:bg-blue-200 transition rounded-2xl p-5 shadow-md cursor-pointer"
        >
          <div className="absolute -top-5 left-5 bg-blue-500 text-white p-3 rounded-full shadow-lg">
            <FaBlog size={22} />
          </div>
          <div className="md:mt-6 mt-2">
            <h3 className="font-semibold text-lg text-gray-800 mb-1">Blogs</h3>
            <p className="text-gray-600 text-sm md:block hidden">
              Read Our Latest Blogs
            </p>
          </div>
        </div>

 
        <div className="group relative bg-rose-100 hover:bg-rose-200 transition rounded-2xl p-5 shadow-md cursor-pointer">
          <div className="absolute -top-5 left-5 bg-rose-500 text-white p-3 rounded-full shadow-lg">
            <FaChalkboardTeacher size={22} />
          </div>
          <div className="md:mt-6 mt-2">
            <h3 className="font-semibold text-lg text-gray-800 mb-1">
              Online Courses
            </h3>
            <p className="text-gray-600 text-sm md:block hidden">
              Access Our Latest Courses
            </p>
          </div>
        </div>

        
        <div
          onClick={() => {
            router.push("/cuet/mock-test");
          }}
          className="group relative bg-green-100 hover:bg-green-200 transition rounded-2xl p-5 shadow-md cursor-pointer"
        >
          <div className="absolute -top-5 left-5 bg-green-500 text-white p-3 rounded-full shadow-lg">
            <FaClipboardList size={22} />
          </div>
          <div className="md:mt-6 mt-2">
            <h3 className="font-semibold text-lg text-gray-800 mb-1">
              Test Series
            </h3>
            <p className="text-gray-600 text-sm md:block hidden">
              Practice with Our Mock Test
            </p>
          </div>
        </div>

     
        <div className="group relative bg-sky-100 hover:bg-sky-200 transition rounded-2xl p-5 shadow-md cursor-pointer">
          <div className="absolute -top-5 left-5 bg-sky-500 text-white p-3 rounded-full shadow-lg">
            <FaBook size={22} />
          </div>
          <div className="md:mt-6 mt-2">
            <h3 className="font-semibold text-lg text-gray-800 mb-1">Books</h3>
            <p className="text-gray-600 text-sm md:block hidden">
              Find NEET Books
            </p>
          </div>
        </div>
      </div> */}

      {/* Bottom Tabs */}
    </div>
  );
}
