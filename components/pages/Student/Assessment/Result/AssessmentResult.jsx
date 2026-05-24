import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { host } from '../../../../../utils/constant';
import Image from 'next/image';
import mode from '../../../../../assets/Pages/Assignment/mode.png'
import duration from '../../../../../assets/Pages/Assignment/duration.png'
import marks from '../../../../../assets/Pages/Assignment/marks.png'
import questions from '../../../../../assets/Pages/Assignment/questions.png'
import AssessmentResultQuestion from './AssessmentResultQuestion';

function AssessmentResult({ id }) {
    const [assignment, setAssessment] = useState(null);
    const [attemptStats, setAttemptStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAssessmentData = async () => {
            const config = {
                headers: {
                    Authorization: `Bearer ${typeof window !== 'undefined' && localStorage.getItem('ACCESS_TOKEN')
                        }`,
                },
            };
            try {
                const { data } = await axios.get(`${host}/assessments?id=${id}`, config);
                const assignmentData = data?.data?.[0];
                console.log("assignmentData", assignmentData)
                setAssessment(assignmentData);

                const attemptId = assignmentData?.assessment_attempts?.[0]?.id;
                const attemptRes = await axios.get(
                    `${host}/assessments/attempt?attempt_id=${attemptId}`,
                    config
                );
                setAttemptStats(attemptRes?.data?.data);
                console.log("attemptStats",attemptRes?.data?.data)
            } catch (error) {
                console.error('Failed to fetch assessment:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchAssessmentData();
    }, [id]);

    if (loading) {
        return (
            <div className="p-8 text-center text-gray-500 text-lg">Loading your result...</div>
        );
    }

    const InfoCard = ({ icon, label, value }) => (
        <div className="flex items-center">
            <div className="h-10 w-10 bg-[#F6EDFF] text-[#7D23E0] rounded-md flex justify-center items-center mr-2">
                {icon}
            </div>
            <div className="flex flex-col justify-center">
                <p className="text-xs text-[#787878]">{label}</p>
                <p className="text-base font-medium">{value}</p>
            </div>
        </div>
    );

    return (
        <div>


            <div className=' m-3  border border-[#D6D6D6]  rounded-lg bg-white  '>
                <div className='flex justify-between'>


                    <div
                        className={`rounded-tl h-10 rounded-br text-sm p-2  w-[100px] text-center capitalize bg-green-100 text-[#027A48] `}
                    >
                        Completed
                    </div>

                </div>

                {/*  */}
                <div className='p-4 pt-2'>

                    {/* Head */}

                    <div>

                        {/* Title and desc */}
                        <div>
                            <h1 className='text-xl mb-4'>{assignment?.name}</h1>
                        </div>


                        {/* Info */}
                        <div className='flex p-4 justify-around border-t border-[#F1F1F1]'>
                            <div className=' flex'>
                                <div className=' h-10 w-10 bg-[#F6EDFF] rounded-md flex justify-center items-center mr-2 justify-items-center text-[#7D23E0]'>
                                    <Image src={mode} height={0} width={0} alt='' className='h-6 w-6' />

                                </div>
                                <div className='flex flex-col justify-center'>
                                    <p className=' text-xs/3 text-[#787878]'>Test type</p>
                                    <p className=' text-base/6 font-medium'>Online Mode</p>
                                </div>
                            </div>

                            <div className=' flex'>
                                <div className=' h-10 w-10 bg-[#F6EDFF] rounded-md flex justify-center items-center mr-2 justify-items-center text-[#7D23E0]'>
                                    <Image src={duration} height={0} width={0} alt='' className='h-6 w-6' />

                                </div>
                                <div className='flex flex-col justify-center'>
                                    <p className=' text-xs/3 text-[#787878]'>Duration</p>
                                    <p className=' text-base/6 font-medium'>{assignment?.duration} min</p>
                                </div>
                            </div>
                            <div className=' flex'>
                                <div className=' h-10 w-10 bg-[#F6EDFF] rounded-md flex justify-center items-center mr-2 justify-items-center text-[#7D23E0]'>
                                    <Image src={marks} height={0} width={0} alt='' className='h-6 w-6' />

                                </div>
                                <div className='flex flex-col justify-center'>
                                    <p className=' text-xs/3 text-[#787878]'>Total Marks</p>
                                    <p className=' text-base/6 font-medium'>{assignment?.total_marks || 0}</p>
                                </div>
                            </div>

                            <div className=' flex'>
                                <div className=' h-10 w-10 bg-[#F6EDFF] rounded-md flex justify-center items-center mr-2 justify-items-center text-[#7D23E0]'>
                                    <Image src={marks} height={0} width={0} alt='' className='h-6 w-6' />

                                </div>
                                <div className='flex flex-col justify-center'>
                                    <p className=' text-xs/3 text-[#787878]'>Marks Obtained</p>
                                    <p className=' text-base/6 font-medium'>{attemptStats?.total_marks_obtained || 0}</p>
                                </div>
                            </div>

                            <div className=' flex'>
                                <div className=' h-10 w-10 bg-[#F6EDFF] rounded-md flex justify-center items-center mr-2 justify-items-center text-[#7D23E0]'>
                                    <Image src={questions} height={0} width={0} alt='' className='h-6 w-6' />

                                </div>
                                <div className='flex flex-col justify-center'>
                                    <p className=' text-xs/3 text-[#787878]'>Total Questions</p>
                                    <p className=' text-base/6 font-medium'>{assignment?.total_questions || 0}</p>
                                </div>
                            </div>


                        </div>
                    </div>

                </div>

            </div>

            <div className='m-3'>
                <AssessmentResultQuestion section={attemptStats?.sections} />
            </div>


        </div>
    );
}

export default AssessmentResult;
