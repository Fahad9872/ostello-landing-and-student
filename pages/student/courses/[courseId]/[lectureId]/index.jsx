import React, { useEffect, useState } from "react";
import Head from "next/head";
import StudentDashboard from "../../../../../components/pages/Student/StudentDashboard/StudentDashboard";
import { useRouter } from "next/router";
import LecturePlayer from "../../../../../components/pages/Student/CourseId/LectureId/LecturePlayer";
import { ACCESS_TOKEN, host } from "../../../../../utils/constant";
import axios from "axios";

const LectureId = () => {
    const router = useRouter();
    const { courseId } = router.query;
    const { lectureId } = router.query;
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
        <StudentDashboard currentSection={course?.name} route={`/student/courses/${courseId}`}>
  
            <Head>
                <title>Lecture {lectureId} - Ostello</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            </Head>
            <LecturePlayer courseId={courseId} lectureId={lectureId}  />
        </StudentDashboard>
    );
};

export default LectureId;