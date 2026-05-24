import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { ACCESS_TOKEN, host } from '../../../../../utils/constant'
import { FaChevronDown } from "react-icons/fa";
import { useRouter } from 'next/router';
import Live from '../../../../Badges/Live';
import Scheduled from '../../../../Badges/Scheduled';
import FacultyTag from '../../../../Badges/Faculty';
import { formatISOToReadable } from '../../../../../utils/utils';
import Completed from '../../../../Badges/Completed';
import { FiCalendar } from 'react-icons/fi';

const Lectures = ({ courseId }) => {
    const router = useRouter();

    const [sections, setSections] = useState([]);
    const [openSection, setOpenSection] = useState(null);

    const toggleSection = (index) => {
        setOpenSection(openSection === index ? null : index);
    };

    useEffect(() => {

        const fetchLectures = async () => {
            const config = {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    Authorization: `Bearer ${ACCESS_TOKEN}`,
                },
            };
            try {
                const { data } = await axios.get(`${host}/onlineCourses/section?online_course_id=${courseId}&skip=0&order_by=created_at&order=DESC`, config)
                setSections(data?.data);

            } catch (error) {
                console.error(error);

            }
        }

        fetchLectures();

    }, [courseId])

    return (
        <div className="mb-5 mx-auto w-full ">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">
                    All Sections <span className="text-gray-500 text-sm">({sections?.length} sections)</span>
                </h2>
            </div>


            {/* Sections */}
            <div className="bg-white  overflow-hidden">
                {sections && sections.map((section, index) => (
                    <div key={index} className="border border-[#EAECF0] rounded-lg px-2 mb-5 bg-[#FCF9FF]">
                        {/* Section Header */}
                        <button
                            className="w-full flex justify-between items-center p-4 text-left bg-gray-100 hover:bg-gray-200"
                            onClick={() => toggleSection(index)}
                        >
                            <span className="font-semibold">{section?.section_name}</span>
                            <div className=' border border-purple-500 rounded-full p-1'>
                                <FaChevronDown className={`transition-transform text-purple-500 text-sm  ${openSection === index ? 'rotate-180' : ''}`} />
                            </div>
                        </button>

                        {/* Lectures Dropdown */}
                        {openSection === index && (
                            <div className="bg-white">
                                {section?.lectures?.map((lecture, lectureIndex) => (

                                    <div
                                        key={lecture.id || index}
                                        className="flex justify-between items-center p-3 border-b border-[#EAECF0] last:border-none bg-[#FCF9FF] "
                                    >
                                        {/* Lecture Info */}
                                        <div className="flex items-center space-x-4 ">

                                            <div className="bg-[#F4EBFF] w-8 h-8 rounded-full flex items-center justify-center ">
                                                <span className="text-[#7D23E0] font-semibold ">
                                                    {lectureIndex + 1}
                                                </span>
                                            </div>

                                            <div>
                                                <div className="text-gray-700 font-medium truncate">
                                                    {lecture?.name}
                                                </div>
                                                <div className="text-gray-400 text-sm truncate max-w-[300px]">
                                                    {lecture?.description?.slice(0, 50) || 'No description'}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Lecture Meta */}
                                        <div className="flex items-center justify-between  text-sm w-3/5 ">
                                            {/* Status Badge */}
                                            <div className="min-w-[8rem]">
                                                {lecture?.lecture_status === 'live' ? (
                                                    <Live />
                                                ) : lecture?.lecture_status === 'completed' ? (
                                                    <Completed />
                                                ) : (
                                                    <Scheduled />
                                                )}
                                            </div>

                                            {/* Start Time */}
                                            <div className="min-w-[8rem] text-gray-600">
                                                {formatISOToReadable(lecture?.start_time)}
                                            </div>

                                            {/* Faculty */}
                                            <div className="min-w-[8rem]">
                                                <FacultyTag faculties={lecture?.faculty} />
                                            </div>

                                            {/* Play Button or Status */}
                                            <div className="min-w-[8rem]">
                                                {lecture?.lecture_status === 'live' || lecture?.lecture_status === 'completed' ? (
                                                    <button
                                                        className="text-purple-600 font-medium hover:underline"
                                                        onClick={() => router.push(`/student/courses/${courseId}/${lecture?.id}`)}
                                                    >
                                                        Play Now
                                                    </button>
                                                ) : (
                                                    <div className="flex items-center gap-1 text-gray-500">
                                                        <FiCalendar className="text-lg" />
                                                        <span>Upcoming</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Lectures