import React, { useState } from 'react';
import { IoMdArrowRoundBack } from 'react-icons/io';
import { useDispatch, useSelector } from 'react-redux';
import { flagQuestion,getFlaggedQuestions,getAttemptedQuestions } from 'redux/Assessment/assessmentSlice';
import AssessmentQuestions from '../AssessmentQuestions';

const AssessmentSection = ({ section, attemptId, clearSection }) => {
  const [activeQuestion, setActiveQuestion] = useState(0);
  const dispatch = useDispatch();

  const flaggedQuestions = useSelector(getFlaggedQuestions);
  const attemptedQuestions = useSelector(getAttemptedQuestions);

  const handleFlagToggle = () => {
    dispatch(flagQuestion(section?.questions[activeQuestion]?.id));
  };

  const goToPrev = () => {
    if (activeQuestion > 0) setActiveQuestion(prev => prev - 1);
  };

  const goToNext = () => {
    if (activeQuestion < section.questions.length - 1) setActiveQuestion(prev => prev + 1);
  };

  return (
    <div className="flex gap-6 relative w-full">
      {/* Sidebar */}
      <div className="bg-white rounded-lg w-80 border border-[#E0E0E0] p-4 overflow-y-auto h-[90vh]">
        <p
          className="font-medium text-[#7C7C7C] text-sm flex items-center gap-2 cursor-pointer mb-4"
          onClick={clearSection}
        >
          <IoMdArrowRoundBack size={20} />
          Back to Sections
        </p>

        <div className="grid grid-cols-5 gap-2">
          {section?.questions.map((q, index) => {
            const isActive = activeQuestion === index;
            const isAttempted = attemptedQuestions.some(e => e.questionId === q?.id);
            const isFlagged = flaggedQuestions.includes(q?.id);
            return (
              <div
                key={index}
                className={`
                  w-10 h-10 flex items-center justify-center border rounded-md text-sm cursor-pointer
                  ${isActive ? 'bg-purple-400 border-purple-200 text-white' :
                    isFlagged ? 'bg-yellow-400 border-yellow-200 text-white' :
                      isAttempted ? 'bg-green-400 border-green-200 text-white' :
                        'border-[#B9B9B9] text-[#6E6E6E]'}
                `}
                onClick={() => setActiveQuestion(index)}
              >
                {index + 1}
              </div>
            );
          })}
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 relative pb-28 px-4">
      
        <AssessmentQuestions
          question={section?.questions[activeQuestion]}
          attemptId={attemptId}
        />
      </div>

      {/* Controls */}
      <div className="fixed bottom-6 right-6 flex flex-col sm:flex-row gap-4 items-center z-10">
        <div className="flex gap-2">
          <button
            onClick={goToPrev}
            disabled={activeQuestion === 0}
            className={`px-4 py-2 rounded-lg border font-medium w-24 text-white ${activeQuestion === 0
              ? ' border-purple-500 cursor-not-allowed bg-purple-200'
              : ' bg-purple-600 border-purple-400 hover:bg-gray-100 text-gray-700'
              }`}
          >
            Previous
          </button>

          <button
            onClick={goToNext}
            disabled={activeQuestion === section.questions.length - 1}
            className={`px-4 py-2 rounded-lg border font-medium w-24 text-white ${activeQuestion === section.questions.length - 1
              ? ' border-purple-500 cursor-not-allowed bg-purple-200'
              : ' bg-purple-600 border-purple-400 hover:bg-gray-100 text-gray-700'
              }`}
          >
            Next
          </button>
        </div>

        <button
          onClick={handleFlagToggle}
          className={`px-4 py-2 rounded-lg border font-medium transition-all w-24 ${flaggedQuestions.includes(section?.questions[activeQuestion]?.id)
            ? 'bg-yellow-400 text-white'
            : 'bg-white text-yellow-500 border-yellow-400 hover:bg-yellow-100'
            }`}
        >
          {flaggedQuestions.includes(section?.questions[activeQuestion]?.id)
            ? 'Unflag'
            : 'Flag'}
        </button>
      </div>
    </div>
  );
};

export default AssessmentSection;
