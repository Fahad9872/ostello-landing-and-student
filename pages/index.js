import React from "react";
import dynamic from "next/dynamic";
import MetaHelmet from "../components/MetaHelmet";

const HomeLanding = dynamic(
  () => {
    return import("../components/pages/HomeLanding");
  },
  { ssr: false },
);

export default function Home({ meta }) {
  return (
    <div>
      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
      />

      <HomeLanding />
    </div>
  );
}

export const getStaticProps = async () => {
  const meta = {
    title: "Ostello: Best Online Classes for Language Learning & Exam Prep",
    description:
      "Looking for expert Language or Exam Prep tutors? Ostello offers affordable private online classes and personalized 1:1 learning. Book your first session today",
    link: "https://www.ostello.co.in/",
    keywords:
      "Home Page, Exam Preparation, CUET, NEET, IIT-JEE, CLAT, School Exams, Defence Exams",

    // mainNavigation: [
    //   {
    //     name: "CUET Prep Page",
    //     url: `${DEFAULT_SLUG_URL}cuet-prep`,
    //     description:
    //       "Access the best courses and mock tests to ace your CUET entrance exam.", // <-- SITELINK DESCRIPTION
    //   },
    //   {
    //     name: "NEET Prep Page",
    //     url: `${DEFAULT_SLUG_URL}neet-prep`,
    //     description:
    //       "Find expert faculty and comprehensive study materials for top-tier NEET preparation.", // <-- SITELINK DESCRIPTION
    //   },
    //   {
    //     name: "IIT-JEE Prep Page",
    //     url: `${DEFAULT_SLUG_URL}iit-jee-prep`,
    //     description:
    //       "Enroll in specialized coaching programs and solve challenging papers for IIT-JEE success.", // <-- SITELINK DESCRIPTION
    //   },
    //   {
    //     name: "CLAT Prep Page",
    //     url: `${DEFAULT_SLUG_URL}clat-prep`,
    //     description:
    //       "Start your law school journey with focused classes and practice for the CLAT exam.", // <-- SITELINK DESCRIPTION
    //   },
    // ],
  };

  return {
    props: {
      meta,
    },
  };
};
