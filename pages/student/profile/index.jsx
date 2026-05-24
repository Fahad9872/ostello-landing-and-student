import React from "react";
import Head from "next/head";
import StudentDashboard from "../../../components/pages/Student/StudentDashboard/StudentDashboard";
import StudentProfile from "../../../components/pages/Student/Profile/StudentProfile";

const Profile = () => {
    return (
        <StudentDashboard currentSection="Profile">
            <Head>
                <title>Student Profile - Ostello</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            </Head>
            <StudentProfile />
        </StudentDashboard>
    );
};

export default Profile;
