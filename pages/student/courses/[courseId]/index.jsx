import React, { useEffect, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import axios from "axios";
import StudentDashboard from "../../../../components/pages/Student/StudentDashboard/StudentDashboard";
import { ACCESS_TOKEN, host } from "../../../../utils/constant";
import CourseDetails from "../../../../components/pages/Student/CourseId/CourseDetails";

const CourseId = () => {


    const router = useRouter();
    const { courseId } = router.query;
    const [course,   setCourse] = useState();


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
                setCourse(data?.data[0]);
            } catch (error) {
                console.error(error);
            }
        }
        if (courseId) {
            fetchCourseData();
        }

    }, [courseId])


    return (
        <StudentDashboard currentSection={course?.name} route={'/student/my-batches'}>
            <Head>
                <title>Course {courseId} - Ostello</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            </Head>
            <CourseDetails courseId={courseId} />
        </StudentDashboard>
    );
};

export default CourseId;