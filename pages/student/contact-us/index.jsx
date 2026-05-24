import React from "react";
import Head from "next/head";
import StudentDashboard from "../../../components/pages/Student/StudentDashboard/StudentDashboard";

const ContactUs = () => {
    return (
        <StudentDashboard>
            <Head>
                <title>Contact Us - Ostello</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            </Head>
            <h1>ContactUs</h1>
        </StudentDashboard>
    );
};

export default ContactUs;
