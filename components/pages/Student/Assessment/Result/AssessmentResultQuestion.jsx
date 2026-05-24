import { useRouter } from 'next/router';
import React, { useState } from 'react';
import { IoMdArrowRoundBack } from 'react-icons/io';
import Correct from '../../../../Badges/AssessmentResult/Correct';
import NotAttended from '../../../../Badges/AssessmentResult/NotAttempted';
import Incorrect from '../../../../Badges/AssessmentResult/Incorrect';
import Negative from '../../../../Badges/AssessmentResult/Marks/Negative';
import Positive from '../../../../Badges/AssessmentResult/Marks/Positice';

const AssessmentResultQuestion = ({ section = [] }) => {
    const router = useRouter();
    const { id } = router.query;

    const [activeSection, setActiveSection] = useState(null);
    const [activeQuestion, setActiveQuestion] = useState(0);

    const currentSection = section[activeSection];
    const currentQuestion = currentSection?.questions?.[activeQuestion];
    const mcq = currentQuestion?.mcq_question;
    const selectedOptionId = currentQuestion?.selected_option?.id;


    const goToPrev = () => {
        if (activeQuestion > 0) setActiveQuestion(prev => prev - 1);
    };

    const goToNext = () => {
        if (activeQuestion < currentSection?.questions?.length - 1) setActiveQuestion(prev => prev + 1);
    };


    return (
        <div className="h-[65vh] p-4 flex flex-col">
            {/* Header */}
            <div className="mb-4">
                <h2 className="text-lg font-medium text-[#7D23E0]">Questions List</h2>
            </div>

            {/* Main Content */}
            <div className="flex flex-1 gap-6 overflow-hidden">
                {/* Sidebar */}
                <div className="w-1/6 h-full overflow-y-auto bg-white border border-[#E0E0E0] rounded-lg p-4">
                    {activeSection === null ? (
                        <>
                            <p className="font-medium text-[#7C7C7C] text-sm mb-2">Section</p>
                            {section.map((sec, index) => (
                                <div
                                    key={index}
                                    className={`text-sm text-center w-full p-2 my-2 rounded-lg border-2 cursor-pointer ${activeSection === index
                                        ? 'bg-purple-500 border-purple-300 text-white'
                                        : 'border-[#B9B9B9] text-[#6E6E6E]'
                                        }`}
                                    onClick={() => setActiveSection(index)}
                                >
                                    {sec?.name}
                                </div>
                            ))}
                        </>
                    ) : (
                        <>
                            <IoMdArrowRoundBack
                                size={20}
                                className="mb-2 cursor-pointer"
                                onClick={() => setActiveSection(null)}
                            />
                            <p className="font-medium text-[#7C7C7C] text-sm mb-2">Questions:</p>
                            <div className="grid grid-cols-5 gap-2">
                                {currentSection?.questions?.map((q, index) => (
                                    <div
                                        key={index}
                                        className={`w-10 h-10 flex items-center justify-center text-sm rounded-md border cursor-pointer ${activeQuestion === index
                                            ? 'bg-purple-500 border-purple-300 text-white'
                                            : 'border-[#B9B9B9] text-[#6E6E6E]'
                                            }`}
                                        onClick={() => setActiveQuestion(index)}
                                    >
                                        {q?.name || index + 1}
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                {/* Question Details */}
                <div className="flex-grow overflow-y-auto bg-white rounded-lg p-4">
                    {activeSection !== null ? (
                        <div className="space-y-6">
                            {/* Question Header */}
                            <div className="p-4 px-6 bg-white">
                                <div className="flex justify-between items-center mb-2">
                                    <p className="text-sm font-medium text-[#7C7C7C]">
                                        Question {activeQuestion + 1}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <Positive marks={mcq?.positive_marks} />
                                        <Negative marks={mcq?.negative_marks} />

                                        {!selectedOptionId && (
                                            <NotAttended />
                                        )}

                                        {mcq?.options?.map((option, index) => {
                                            if (option.id === selectedOptionId) {
                                                return (
                                                    <span
                                                        key={index}
                                                    >
                                                        {option.is_correct ? <Correct /> : <Incorrect />}
                                                    </span>
                                                );
                                            }
                                            return null;
                                        })}
                                    </div>
                                </div>

                                {/* Question Image */}
                                {mcq?.question_image?.url && (
                                    <div className="my-4">
                                        <img
                                            src={mcq.question_image.url}
                                            alt="Question"
                                            className="w-[150px] h-[150px] object-cover rounded-lg"
                                        />
                                    </div>
                                )}

                                {/* Question Text */}
                                <p className="text-base mb-4">{mcq?.question_text}</p>

                                {/* Options */}
                                <div className="space-y-3">
                                    {mcq?.options?.map((option, index) => (
                                        <div
                                            key={index}
                                            className={`p-3 border rounded-lg ${option.is_correct
                                                ? 'bg-green-200 border-green-500'
                                                : 'border-gray-300'
                                                }`}
                                        >
                                            {option.option_image ? (
                                                <img
                                                    src={option.option_image.url}
                                                    alt={`Option ${index + 1}`}
                                                    className="w-[150px] h-[150px] object-cover rounded-lg"
                                                />
                                            ) : (
                                                <p className="text-base">{option.option_text}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex justify-center items-center">
                            <h1 className="text-[#7C7C7C] text-lg text-center">
                                Choose a section to view and review questions.
                            </h1>
                        </div>
                    )}
                </div>
                {/* Controls */}
                {
                    activeSection !== null &&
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
                                disabled={activeQuestion === currentSection?.questions?.length - 1}
                                className={`px-4 py-2 rounded-lg border font-medium w-24 text-white ${activeQuestion === currentSection?.questions?.length - 1
                                    ? ' border-purple-500 cursor-not-allowed bg-purple-200'
                                    : ' bg-purple-600 border-purple-400 hover:bg-gray-100 text-gray-700'
                                    }`}
                            >
                                Next
                            </button>
                        </div>
                    </div>
                }
            </div>
        </div>
    );
};

export default AssessmentResultQuestion;
