import axios from 'axios';
import React, { useEffect, useState, useRef } from 'react';
import { FaClock, FaListUl, FaCheckCircle } from 'react-icons/fa';
import { host } from 'utils/constant';
import AssessmentDashboard from './StartAssessment/AssessmentDashboard';

const AssessmentInstruction = ({ id }) => {
    const [assessment, setAssessment] = useState(null);
    const [startAssessment, setStartAssessment] = useState(false);
    const containerRef = useRef(null); 

    useEffect(() => {
        const fetchAssignment = async () => {
            const config = {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    Authorization: `Bearer ${typeof window !== "undefined" && window.localStorage.getItem("ACCESS_TOKEN")
                        }`,
                },
            };

            try {
        
                const { data } = await axios.get(`${host}/assessments?id=${id}`, config);
                console.log("dataaaaa", data?.data[0])
                setAssessment(data?.data[0]);


           


            } catch (error) {
                console.error("Failed to fetch assessment:", error);
            }
        };

        if (id) fetchAssignment();
    }, [id]);

    const enterFullScreen = () => {
        const elem = containerRef.current;
        if (elem && elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem && elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen(); // Safari
        } else if (elem && elem.msRequestFullscreen) {
            elem.msRequestFullscreen(); // IE11
        }
    };

    const handleStart = () => {
        setStartAssessment(true);
        enterFullScreen();
    };

    if (!assessment) {
        return <div className="p-4">Loading instructions...</div>;
    }

    return (
        <div ref={containerRef} className="min-h-screen">
            {!startAssessment ? (
                <div className="p-6 bg-white rounded-2xl space-y-6">
                    <h1 className="text-3xl font-bold">{assessment.name}</h1>

                    <p className="text-gray-700 whitespace-pre-line text-lg italic underline">
                        Instructions:
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-gray-800 text-base">
                        <div className="flex items-center gap-2">
                            <FaClock size={20} className="text-blue-600" />
                            <span>
                                <strong>Duration:</strong> {assessment.duration} mins
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaListUl size={20} className="text-purple-600" />
                            <span>
                                <strong>Sections:</strong> {assessment.sections_count}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaCheckCircle size={20} className="text-green-600" />
                            <span>
                                <strong>Total Questions:</strong> {assessment.total_questions}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FaCheckCircle size={20} className="text-yellow-600" />
                            <span>
                                <strong>Maximum Marks:</strong> {assessment.total_marks}
                            </span>
                        </div>
                    </div>

                    <div className="bg-gray-100 p-4 rounded-lg">
                        <ul className="list-disc list-inside text-base text-gray-700 space-y-1">
                            {assessment?.description
                                ?.split('\n')
                                .map((line, index) =>
                                    line !== '' ? <li key={index}>{line}</li> : null
                                )}
                            <li>Once the time ends, the assessment will be auto-submitted.</li>
                            <li>Do not switch windows or open other tabs.</li>
                            <li>Make sure your internet connection is stable.</li>
                            <li>You can attempt this only {assessment.attempts_allowed} time(s).</li>
                        </ul>
                    </div>

                    <div className="text-center">
                        <button
                            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full transition"
                            onClick={handleStart}
                        >
                            Start Assessment
                        </button>
                    </div>
                </div>
            ) : (
                <div className="p-6 bg-white rounded-2xl h-screen">
                    <AssessmentDashboard assessment={assessment}/>
                </div>
            )}
        </div>
    );
};

export default AssessmentInstruction;
