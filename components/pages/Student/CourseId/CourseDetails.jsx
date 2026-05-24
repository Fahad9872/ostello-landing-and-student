import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { authSelector, getUser } from '../../../../redux/slices/authSlice';
import { useRouter } from 'next/router';
import { ACCESS_TOKEN, host } from '../../../../utils/constant';
import { Tabs } from "antd";
import Image from 'next/image';
import { CourseSections } from './constants';
import imgLoadingpng from "../../../../assets/slackLoading.webp";
import Notes from './Sections/AllNotes';
import CourseFAQ from './Sections/AllFAQ';
import UpcommingLectures from './Sections/UpcommingLectures';
import Lectures from './Sections/AllLectures';
import AllAssessments from './Sections/AllAssessments';


const Announcement = () => <h1>Announcements</h1>;



const CourseDetails = ({ courseId }) => {

    const [activeCategory, setActiveCategory] = useState(0);
    const [isLoading, setIsLoading] = useState(true);


    const [course, setCourse] = useState({});
    const { isAuthenticated, userData } = useSelector(authSelector);
    const dispatch = useDispatch();
    const router = useRouter();

    useEffect(() => {

        if (!isAuthenticated) {
        } else {
            dispatch(getUser());
        }

    }, [isAuthenticated, dispatch]);




    useEffect(() => {
        const fetchCourseData = async () => {
            try {
                const config = {
                    headers: {
                        "Access-Control-Allow-Origin": "*",
                        Authorization: `Bearer ${ACCESS_TOKEN}`,
                    },
                };
                const { data } = await axios.get(`${host}/onlineCourses?course_id=${courseId}`, config)
                setIsLoading(false);
                setCourse(data?.data[0]);
            } catch (error) {
                console.error(error);
            }
        }
        if (courseId) {
            fetchCourseData();
        }

    }, [courseId])

    //Render Section
    const renderSection = () => {
        switch (activeCategory) {
            case 0: return <UpcommingLectures courseId={courseId} />;
            case 1: return <Lectures courseId={courseId} />;
            case 2: return <Notes courseId={courseId} />;
            case 3: return <AllAssessments courseId={courseId} instituteId={course?.institute?.id} />;
            case 5: return <Announcement />;
            default: return <h1>Section not found</h1>;
        }
    };


    if (isLoading) {
        return <>
            <div className="h-40   flex items-center justify-center bg-white">
                <Image
                    width="0"
                    height="0"
                    sizes="100vw"
                    src={imgLoadingpng.src}
                    alt="Loader"
                    className="w-16 h-16 animate-spin"
                />
            </div>
        </>
    }

    return (

        <div>
            {/* Banner */}
            <div className="relative md:max-w-[1580px] mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="relative w-full h-96">
                    <Image
                        src={course?.image?.url}
                        alt={course?.name}
                        fill
                        className="object-cover w-full h-full"
                        quality={85}
                        priority
                    />
                    {/* Overlay for course name and tags */}
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
                        <h2 className="text-3xl font-bold text-white mb-2">{course?.name}</h2>
                        <div className="flex flex-wrap gap-2">
                            {course?.course_tags?.map((tag, index) => (
                                <span
                                    key={index}
                                    className="bg-white/20 text-white font-medium px-3 py-1 text-sm rounded-full backdrop-blur-md"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-3 space-y-2">
                    {/* Additional info if needed */}
                </div>

                <div className="mt-2 space-y-3 md:text-lg text-gray-600">
                    {/* Optional metadata goes here */}
                </div>
            </div>

            {/* Filter */}
            <main className="mb-10 md:max-w-[1580px] mx-auto">
                <section className="px-4 md:px-3 py-6 bg-white rounded-lg shadow-sm">
                    <div>
                        <Tabs
                            defaultActiveKey={String(activeCategory)}
                            size="large"
                            onChange={(key) => setActiveCategory(parseInt(key))}
                        >
                            {CourseSections?.map((item) => (
                                <Tabs.TabPane key={item?.id} tab={item?.title} />
                            ))}
                        </Tabs>
                    </div>

                    <div className="mt-6">
                        {String(activeCategory) === '4' ? (
                            <CourseFAQ faqs={course?.faqs} />
                        ) : (
                            renderSection()
                        )}
                    </div>
                </section>
            </main>

        </div>


    )
}

export default CourseDetails