import React from "react";

const Overview = () => {
  const resources = [
    {
      title: "CUET 2026 Admit Card",
      description:
        "Candidates can download their CUET 2026 admit card from the official NTA CUET website. It will include exam date, center details, and instructions.",
    },
    {
      title: "CUET 2026 Result",
      description:
        "CUET 2026 results will be declared online by NTA. Candidates can check their scores, percentile, and qualifying status for participating universities.",
    },
    {
      title: "CUET 2026 Online Courses By OSTELLO",
      description:
        "OSTELLO provides specialized online courses covering all CUET sections, including language, domain-specific subjects, and general test sections.",
    },
    {
      title: "CUET 2026 Study Material",
      description:
        "Comprehensive study material, including notes, previous year papers, and practice questions to help candidates prepare effectively.",
    },
    {
      title: "CUET 2026 Mentorship Program",
      description:
        "OSTELLO's mentorship program connects students with expert mentors for guidance, personalized preparation strategies, and doubt resolution.",
    },
    {
      title: "CUET 2026 Toppers from OSTELLO",
      description:
        "Highlighting CUET 2026 toppers who prepared with OSTELLO, sharing their preparation strategies and success stories.",
    },
    {
      title: "CUET 2026 Preparation Tips",
      description:
        "Expert tips for CUET 2026 preparation: time management, important topics, practice routines, mock tests, and strategies to maximize scores.",
    },
  ];

  return (
    <section className="bg-[#F9FAFB] py-10 px-4 md:px-10 rounded-xl space-y-10">
      {/* --- CUET Overview Section --- */}
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
          CUET 2026 Overview
        </h2>
        <p className="text-gray-700 text-[15px] leading-relaxed mb-6">
          The Common University Entrance Test (CUET) 2026 is a national-level
          entrance exam conducted by the National Testing Agency (NTA) for
          admission to undergraduate programs in various central and state
          universities in India. CUET evaluates candidates’ knowledge in
          multiple subjects, including language, domain-specific subjects, and
          general test sections. It is conducted once a year in online mode.
        </p>
      </div>

      {/* --- CUET Highlights Table --- */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 text-sm md:text-base mb-10">
          <thead>
            <tr className="bg-[#C6E0EC] text-gray-800 font-semibold text-left">
              <th className="px-4 py-2 border border-gray-300 w-1/2">
                CUET 2026 Highlights
              </th>
              <th className="px-4 py-2 border border-gray-300 w-1/2"></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Exam Name
              </td>
              <td className="border border-gray-300 px-4 py-2">CUET UG 2026</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Conducting Body
              </td>
              <td className="border border-gray-300 px-4 py-2">
                National Testing Agency (NTA)
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Exam Level
              </td>
              <td className="border border-gray-300 px-4 py-2">
                National-level
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Exam Mode
              </td>
              <td className="border border-gray-300 px-4 py-2">
                Online (Computer-Based Test)
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Courses Offered
              </td>
              <td className="border border-gray-300 px-4 py-2">
                UG Programs in Arts, Science, Commerce, Humanities, Engineering,
                etc.
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Subjects
              </td>
              <td className="border border-gray-300 px-4 py-2">
                Language, Domain-Specific, General Test
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Total Questions
              </td>
              <td className="border border-gray-300 px-4 py-2">
                ~100-150 (varies per program)
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Total Marks
              </td>
              <td className="border border-gray-300 px-4 py-2">300</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Exam Duration
              </td>
              <td className="border border-gray-300 px-4 py-2">3 hours</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Marking Scheme
              </td>
              <td className="border border-gray-300 px-4 py-2">
                +4 for correct, -1 for incorrect (for some sections)
              </td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Exam Frequency
              </td>
              <td className="border border-gray-300 px-4 py-2">Once a year</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2 font-medium">
                Official Website
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <a
                  href="http://cuet.nta.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  http://cuet.nta.nic.in/
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* --- CUET Exam Date --- */}
      <div className="mb-10">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          CUET 2026 Exam Date
        </h3>
        <p className="text-gray-700 text-[15px] leading-relaxed">
          CUET 2026 is scheduled from <strong>May 11 to May 31, 2026</strong>.
          The exact date will be announced by the NTA along with the release of
          the exam notification. Candidates should regularly check the official
          CUET website for updates.
        </p>
      </div>

      {/* --- CUET Eligibility Criteria --- */}
      <div className="mb-10">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          CUET 2026 Eligibility Criteria
        </h3>
        <ul className="list-disc pl-6 text-gray-700 text-[15px] leading-relaxed space-y-2">
          <li>
            Age Limit: Usually no minimum age, must satisfy individual
            university criteria.
          </li>
          <li>
            Qualification: Must have passed or be appearing in Class 12 /
            equivalent examination from a recognized board.
          </li>
          <li>
            Minimum Marks: Varies per university/program; candidates should
            check the official brochure.
          </li>
          <li>
            Nationality: Indian citizens, NRIs, OCIs, PIOs, and foreign
            nationals may apply.
          </li>
        </ul>
      </div>

      {/* --- CUET Exam Pattern Table --- */}
      <div className="mb-10">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          CUET 2026 Exam Pattern
        </h3>
        <p className="text-gray-700 text-[15px] leading-relaxed mb-2">
          CUET 2026 is conducted in online mode. The exam consists of multiple
          sections including Language, Domain-Specific Subjects, and General
          Test. Candidates are required to answer multiple-choice questions
          (MCQs). Marking varies by section.
        </p>
        <div className="overflow-x-auto mt-3">
          <table className="min-w-full border border-gray-300 text-sm md:text-base">
            <thead>
              <tr className="bg-[#E8F3FA] font-semibold text-gray-800">
                <th className="border border-gray-300 px-4 py-2">Section</th>
                <th className="border border-gray-300 px-4 py-2">
                  Number of Questions
                </th>
                <th className="border border-gray-300 px-4 py-2">Marks</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">
                  Language (English/Hindi/Other)
                </td>
                <td className="border border-gray-300 px-4 py-2">~25-30</td>
                <td className="border border-gray-300 px-4 py-2">100</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">
                  Domain-Specific Subjects
                </td>
                <td className="border border-gray-300 px-4 py-2">~50-70</td>
                <td className="border border-gray-300 px-4 py-2">150</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">
                  General Test
                </td>
                <td className="border border-gray-300 px-4 py-2">~20-30</td>
                <td className="border border-gray-300 px-4 py-2">50</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* --- CUET Syllabus --- */}
      <div className="mb-10">
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          CUET 2026 Syllabus
        </h3>
        <p className="text-gray-700 text-[15px] leading-relaxed mb-2">
          CUET syllabus varies depending on the programs chosen. Key sections
          include:
        </p>
        <ul className="list-disc pl-6 text-gray-700 text-[15px] leading-relaxed space-y-1">
          <li>Language Comprehension and Grammar</li>
          <li>Domain-Specific Subjects based on chosen UG programs</li>
          <li>
            General Test covering Current Affairs, General Knowledge, and
            Analytical Skills
          </li>
        </ul>
      </div>

      {/* --- CUET Resources Table --- */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">
          CUET 2026 Resources
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-sm md:text-base">
            <thead>
              <tr className="bg-[#C6E0EC] text-gray-800 font-semibold text-left">
                <th className="px-4 py-2 border border-gray-300 w-1/3">
                  Resource
                </th>
                <th className="px-4 py-2 border border-gray-300 w-2/3">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {resources.map((res, index) => (
                <tr key={index}>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    {res.title}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {res.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Overview;
