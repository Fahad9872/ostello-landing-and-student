import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import FinishAssessment from './Modals/FinishAssessment';
import AssessmentHeader from './AssessmentHeader';
import AssessmentSection from './AssessmentSections';
import { host } from 'utils/constant';

const AssessmentDashboard = ({ assessment }) => {

  const router = useRouter();
  const [sections, setSections] = useState();
  const [attemptId, setAttemptId] = useState();
  const [activeSection, setActiveSection] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  console.log("openModal", openModal);
  useEffect(() => {
    const fetchAssignment = async () => {
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${typeof window !== "undefined" && window.localStorage.getItem("ACCESS_TOKEN")
            }`,
        },
      };

      const body = { assessment_id: assessment?.id }

      try {
        const { data } = await axios.post(`${host}/assessments/start`, body, config);
        console.log("dataaaaa", data?.data)
        setSections(data?.data?.sections);
        setAttemptId(data?.data?.id)



      } catch (error) {
        console.error("Failed to fetch assessment:", error);
      }
    };

    if (assessment?.id) fetchAssignment();
  }, [assessment?.id]);

  return (
    <div className="relative p-4">
      {/* Header */}
      <AssessmentHeader name={assessment?.name} duration={assessment?.duration} />

      {/* Content */}
      {!activeSection && activeSection !== 0 ? (
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="bg-white rounded-lg w-80 border border-[#E0E0E0] p-4 overflow-y-auto h-[90vh]">
            <p className="font-medium text-[#7C7C7C] text-sm mb-2">Sections</p>

            {sections?.map((section, index) => (
              <div
                key={index}
                className={`text-sm w-full border-2 rounded-lg p-2 my-2 text-center cursor-pointer transition-all
                  ${activeSection === index
                    ? 'bg-purple-500 border-purple-300 text-white'
                    : 'border-[#B9B9B9] text-[#6E6E6E] hover:bg-[#f9f9f9]'
                  }`}
                onClick={() => setActiveSection(index)}
              >
                {section?.name}
              </div>
            ))}
          </div>



          {/* Placeholder Area */}
          <div className="w-full flex items-center justify-center">
            <h1 className="text-lg text-gray-500">Select a section to begin the assessment.</h1>
          </div>
          {
            openModal &&
            <FinishAssessment  id={assessment?.id} modalState={openModal} setModalState={setOpenModal} />

          }

        </div>
      ) : (
        <AssessmentSection
          section={sections[activeSection]}
          attemptId={attemptId}
          clearSection={() => setActiveSection(null)}
        />
      )}

      {activeSection == null && (
        <div className="fixed bottom-6 right-6 z-10">
          <button
            onClick={() => { setOpenModal(!openModal) }}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded-lg shadow-lg"
          >
            Finish Test
          </button>
        </div>
      )}


    </div>

  );
};

export default AssessmentDashboard;
