import React, { useEffect, useRef } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

import GetStreamStudentSession from "components/pages/Student/JoinSession/GetStreamStudentSession";
import StudentDashboard from "components/pages/Student/StudentDashboard/StudentDashboard";

const SingleSession = () => {
  const router = useRouter();
  const scrollContainerRef = useRef(null);

  // --- FORCE DASHBOARD CONTENT PANEL TO THE TOP ON ROUTE ENTRY ---
  useEffect(() => {
    if (router?.query?.sessionId) {
      // 1. Reset standard window as a clean backup
      window.scrollTo(0, 0);

      // 2. Reset the nested scrollable dashboard div element instantly
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
    }
  }, [router?.query?.sessionId]);

  return (
    <div
      ref={scrollContainerRef}
      className="h-screen overflow-y-auto no-scrollbar"
    >
      <StudentDashboard currentSection="Join Session">
        <Head>
          <title>Student Dashboard - Ostello</title>
          <meta
            name="viewport"
            content="initial-scale=1.0, width=device-width"
          />
        </Head>
        <GetStreamStudentSession />
      </StudentDashboard>
    </div>
  );
};

export default SingleSession;
