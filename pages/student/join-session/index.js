import React from "react";
import Head from "next/head";
import StudentDashboard from "../../../components/pages/Student/StudentDashboard/StudentDashboard";
import MyBatches from "../../../components/pages/Student/MyBatches";
import JoinSession from "components/pages/Student/JoinSession";

const MyBatch = () => {
  return (
    <StudentDashboard currentSection="Join Session">
      <Head>
        <title>Student Dashboard - Ostello</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <JoinSession />
    </StudentDashboard>
  );
};

export default MyBatch;
