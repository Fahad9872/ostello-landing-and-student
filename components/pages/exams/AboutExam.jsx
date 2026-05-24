import React from "react";
import Link from "next/link";
const AboutExam = () => {
  const cards = [
    {
      title: "Online coaching",
      description:
        "We Understand that finding the right coaching can be a headache. Ostello makes your life easier by connecting you with coaching options that match what you’re looking for. We save your time and effort so you can focus on your goals",
    },
    {
      title: "Classroom",
      description:
        "Student-first approach: At Ostello, everything revolves around your needs and preferences. Aapke dreams aur aapke goals- that’s our starting point.",
    },
    {
      title: "Self Paced",
      description:
        "Personalized for you: At Ostello, we know everyone is different. That’s why, we personalize our services for students to ensure a great overall learning experience.",
    },
  ];
  const cuetUni = [
    "ALIGARH MUSLIM UNIVERSITY",
    "ASSAM UNIVERSITY",
    "BANARAS HINDU UNI",
    "CENTRAL SANSKRIT UNI",
    "CENTRAL UNI. OF GUJARAT",
    "CENTRAL UNI. OF HARYANA",
    "CENTRAL UNI. OF JAMMU",
    "CENTRAL UNI. OF RAJASTHAN",
  ];
  const cuetExams = [
    "CUET Exam",
    "CUET Eligibility",
    "CUET Application Fee",
    "CUET Syllabus",
    "CUET Pattern",
    "CUET Preparation",
    "CUET Previous Year Paper",
    "CUET Previous Year Paper",
  ];
  const cuetColleges = [
    "ALIGARH MUSLIM UNIVERSITY",
    "ASSAM UNIVERSITY",
    "BANARAS HINDU UNI",
    "CENTRAL SANSKRIT UNI",
    "CENTRAL UNI. OF GUJARAT",
    "CENTRAL UNI. OF HARYANA",
    "CENTRAL UNI. OF JAMMU",
    "CENTRAL UNI. OF RAJASTHAN",
  ];
  const cuetCourses = [
    "Arts Courses",
    "Top Courses for Commerce",
    "Top BSC Courses",
    "Hotel Management Courses",
    "Fashion Designing Courses",
    "BA (English) Honours",
    "BA (Economics) Honours",
    "BA (Economics) Honours",
  ];

  const date = "2024";
  return (
    <div className="container mx-auto lg:px-20 px-5 grid grid-cols-1 gap-y-5 mt-20">
      <h1 className=" leading-none font-bold text-2xl lg:text-4xl mb-5">
        About CUET <span className="text-primary font-bold">{date}</span>
      </h1>
      <p className="lg:text-lg pb-5">
        CUET 2024 is a national exam organized by the National Testing Agency
        (NTA) that lets you apply to different universities in India for both
        undergraduate and postgraduate programs. Notable universities like Delhi
        University, BHU, Allahabad University, Tezpur University, and the
        University of Hyderabad use CUET for admissions. To make it easier for
        you to understand, our experts at Ostello have put together all the
        important information about the exam.
      </p>
      <p className="lg:text-lg pb-5">
        Tentative CUET {date} dates are mentioned below:
      </p>
      <div className="w-full">
        <table className="table-auto w-full pl-5 border-collapse border border-[#B0B0B0]">
          <thead className="bg-primary border border-spacing-2  md:text-[20px] shadow h-[40px] text-white">
            <tr>
              <th className="text-start pl-5 border border-[#B0B0B0]">
                Events
              </th>
              <th className="text-start pl-5 border border-[#B0B0B0]">
                Date(Tentative Outline)
              </th>
            </tr>
          </thead>
          <tbody className="text-[20px] border border-[#B0B0B0]">
            <tr className="border border-[#B0B0B0] py-1.5">
              <td className="text-start pl-5 border border-[#B0B0B0]">
                Registration starts
              </td>
              <td className="text-start pl-5 border border-[#B0B0B0]">
                February 27, 2024
              </td>
            </tr>
            <tr className="border border-[#B0B0B0] py-1.5">
              <td className="text-start pl-5 border border-[#B0B0B0]">
                Registration closes
              </td>
              <td className="text-start pl-5 border border-[#B0B0B0]">
                March 30, 2024
              </td>
            </tr>
            <tr className="border border-[#B0B0B0] py-1.5">
              <td className="text-start pl-5 border border-[#B0B0B0]">
                Admit card
              </td>
              <td className="text-start pl-5 border border-[#B0B0B0]">
                1 week prior to the exam
              </td>
            </tr>
            <tr className="border border-[#B0B0B0] py-1.5">
              <td className="text-start pl-5 border border-[#B0B0B0]">Exam</td>
              <td className="text-start pl-5 border border-[#B0B0B0]">
                May 11 to May 31, 2024
              </td>
            </tr>
            <tr className="border border-[#B0B0B0] py-1.5">
              <td className="text-start pl-5 border border-[#B0B0B0]">
                Answer key
              </td>
              <td className="text-start pl-5 border border-[#B0B0B0]">
                Last week of June
              </td>
            </tr>
            <tr className="border border-[#B0B0B0] py-1.5">
              <td className="text-start pl-5 border border-[#B0B0B0]">
                Result
              </td>
              <td className="text-start pl-5 border border-[#B0B0B0]">
                June 30, 2024
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <h1 className=" leading-none font-bold text-2xl lg:text-4xl mt-10">
        Why <span className="text-primary font-bold">Ostello? </span>
      </h1>
      <p className="lg:text-lg pb-5">
        What if you are only a coaching away from acing CUET and getting
        admission in that dream college you’ve always wanted?
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 justify-center  gap-10 mt-5">
        {cards.map((item, index) => (
          <div
            key={index}
            className="flex bg-primary flex-col  w-full  lg:min-h-[200px] lg:h-full h-full text-white text-start p-5 rounded"
          >
            {/* <h4 className="text-white md:text-[22px] font-bold pb-5">
              <span className="border-b-[2px] border-white">CUET</span>{" "}
              {item.title}
            </h4> */}
            <p className="md:text-[15px] md:mt-5">{item.description}</p>
            {/* <div className="flex justify-between gap-2 md:mt-[50px] text-[12px]">
              <Link href="#cuet-uni">
                <p className="bg-white w-full text-black text-center mb-6 xl:mb-0 py-1.5 px-2 cursor-pointer">
                  View Details
                </p>
              </Link>
              <Link href="#cuet-program">
                <p className="bg-primary text-center border border-white text-white w-full  mb-6 xl:mb-0 py-1.5 px-2 cursor-pointer">
                  Enroll Now
                </p>
              </Link>
            </div> */}
          </div>
        ))}
      </div>
      <div
        id="cuet-uni"
        className=" leading-none font-bold text-2xl lg:text-4xl mt-10"
      >
        <span className="text-primary font-bold">CUET </span>Participating
        Universities{" "}
      </div>
      <a
        href="tel:+91-85952-62946"
        className="border-2 border-primary cursor-pointer w-fit text-primary rounded py-2 px-3 text-[17px] hover:bg-primary hover:text-white my-2"
      >
        Book Free Call with Our CUET Expert
      </a>
      <p className="lg:text-lg pb-5">
        CUET will be the mandatory admission test for universities established
        under an Act of Parliament and are under the control and purview of the
        Ministry of Education, Government of India. In 2009, Parliament passed
        the Central Universities Act, which paved the way for the creation of 16
        Central Universities in addition to the existing ones, to give
        representation to all states.
      </p>
      {/* Testing */}
      <p className="lg:text-lg pb-5">
        As of now, there are 54 central universities in India. The 54 Central
        Universities together offer close to 1.68 Lac seats under various
        disciplines at the undergraduate level. The admissions to most
        universities hitherto done based on merit (class XII marks) will come
        under the purview of CUET.
      </p>
      <div className="grid md:grid-cols-4 grid-cols-1 gap-4 mb-5">
        {cuetUni.map((item, index) => (
          <div key={index}>
            <p className="text-center text-[#009EF6] border border-[#B0B0B0] py-1.5 px-2">
              {item}
            </p>
          </div>
        ))}
      </div>
      <h1 className=" leading-none font-bold text-2xl lg:text-4xl mt-10">
        About
        <span className="text-primary font-bold"> CUET </span>
      </h1>
      <p className="lg:text-lg pb-5">
        CUET is being conducted at such a scale for the first time in 2024.
        Hence, our experts at Ostello have collated all the important
        information about CUET to help you understand all the aspects of this
        exam comprehensively.
      </p>
      <div className="grid md:grid-cols-4 grid-cols-1 gap-4 mb-5">
        {cuetExams.map((item, index) => (
          <div key={index}>
            <p className="text-center text-[#009EF6] border border-[#B0B0B0] py-1.5 px-2">
              {item}
            </p>
          </div>
        ))}
      </div>
      <h1 className=" leading-none font-bold text-2xl lg:text-4xl mt-10">
        <span className="text-primary font-bold">CUET </span>Colleges
      </h1>
      <p className="lg:text-lg pb-5">
        CUET will be a mandatory entrance test for admissions into central
        universities in India. We've collated the information about some of top
        colleges from top universities in India that will come under the purview
        of CUET. Get information about the courses, application and admission
        process, placements and fees in these articles.
      </p>
      <div className="grid md:grid-cols-4 grid-cols-1 gap-4 mb-5">
        {cuetColleges.map((item, index) => (
          <div key={index}>
            <p className="text-center text-[#009EF6] border border-[#B0B0B0] py-1.5 px-2">
              {item}
            </p>
          </div>
        ))}
      </div>
      <h1 className=" leading-none font-bold text-2xl lg:text-4xl mt-10">
        <span className="text-primary font-bold">CUET </span>Courses
      </h1>
      <p className="lg:text-lg pb-5">
        The participating universities will offer admissions in some of their
        top courses through CUET. In these articles, we have collated the
        information about top courses, their scope, the best colleges you can
        apply for and career avenues that are available after completing
        graduation in these subjects.
      </p>
      <div className="grid md:grid-cols-4 grid-cols-1 gap-4 mb-5">
        {cuetCourses.map((item, index) => (
          <div key={index}>
            <p className="text-center text-[#009EF6] border border-[#B0B0B0] py-1.5 px-2">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutExam;
