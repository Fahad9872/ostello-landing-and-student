import React from "react";
import Head from "next/head";
import StudentDashboard from "../../../components/pages/Student/StudentDashboard/StudentDashboard";
import MyBatches from "../../../components/pages/Student/MyBatches";

const MyBatch = () => {
    return (
        <StudentDashboard>
            <Head>
                <title>Student Dashboard - Ostello</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            </Head>
            <MyBatches/>
        </StudentDashboard>
    );
};

export default MyBatch;
