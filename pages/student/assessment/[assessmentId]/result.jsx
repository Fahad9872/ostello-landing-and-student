import React, { useEffect, useState } from "react";
import Head from "next/head";
import StudentDashboard from "../../../../components/pages/Student/StudentDashboard/StudentDashboard";
import { useRouter } from "next/router";
import axios from "axios";
import { host } from "../../../../utils/constant";
import AssessmentResult from "../../../../components/pages/Student/Assessment/Result/AssessmentResult";
import { getCourseBacktrack } from "../../../../redux/Assessment/assessmentSlice";
import { useSelector } from "react-redux";

const Assessment = () => {
    const router = useRouter();
    const { assessmentId
    } = router.query;

    const [assessment, setAssessment] = useState();

    const courseId = useSelector(getCourseBacktrack);


    useEffect(() => {

        const fetchAssignment = async () => {
            const config = {
                headers: {
                    "Access-Control-Allow-Origin": "*",
                    Authorization: `Bearer ${typeof window !== "undefined" &&
                        window.localStorage.getItem("ACCESS_TOKEN")
                        }`,
                },
            }
            try {
                const { data } = await axios.get(`${host}/assessments?id=${assessmentId}`, config);
                setAssessment(data?.data[0]);
                console.log("data?.data[0] res", data?.data[0])

            } catch (error) {

            }
        }

        fetchAssignment();
    }, [assessmentId])



    return (
        <StudentDashboard
            currentSection={assessment?.name}
            route={`/student/courses/${courseId}`}>
            <Head>
                <title>Student Dashboard - Ostello</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            </Head>
            <AssessmentResult id={assessmentId} />
        </StudentDashboard>
    );
};

export default Assessment;
