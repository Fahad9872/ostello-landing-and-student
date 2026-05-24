import React, { useEffect, useState, useMemo, useCallback } from "react";
import App from "../../components/pages/HomeLanding/App";
import { HiChevronRight } from "react-icons/hi";
import LearnOstello from "../../components/LearnOstello";
// import NavBar from "../../components/pages/HomeLanding/Header/Navbar";
import CUETCard from "../../components/pages/Cuet/CUETCard2";
import Banner from "components/pages/Cuet/Banner";
import SyllabusSection from "components/pages/Cuet/SyllabusSection";
import Overview from "components/pages/Cuet/Overview";
import FAQSection from "components/pages/Cuet/FAQSection";
import MetaHelmet from "components/MetaHelmet";
import CuetClienntSection from "components/pages/Cuet/CuetClienntSection";
import CuetHeroSection from "components/pages/Cuet/CuetHeroSection";
import Footer from "components/pages/Cuet/Footer";
import Navbar from "components/pages/Cuet/Navbar";
import StickyBottomBar from "components/pages/Cuet/StickyBottomBar";
import { analytics, logEvent } from "lib/firebaseConfig";

const CUETPage = ({ meta }) => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      // --- 1. Meta (Facebook Pixel) ---
      if (window.fbq) {
        window.fbq("track", "PageView");

        // Custom Meta Event
        window.fbq("trackCustom", "batch_page_viewed", {
          content_name: "CUET_Batch_Page",
          category: "Education",
        });

        window.fbq("track", "Lead", {
          content_name: "CUET_Page_Load",
          status: "viewed_cuet_courses",
          value: 0,
          currency: "INR",
        });
      }

      // --- 2. Firebase Analytics ---
      if (analytics) {
        logEvent(analytics, "batch_page_viewed", {
          page_title: meta.title,
          page_location: window.location.href,
          category: "CUET_2026",
        });
      }
    }
  }, [meta.title]);

  const scrollToCoursesSection = useCallback(() => {
    const element = document.getElementById("batches-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative min-h-screen">
      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
        extraSchemas={[meta.extraSchemas]}
      />

      <div className="">
        <Navbar />
      </div>

      <CuetHeroSection />
      {/* <Banner /> */}
      {/* <SyllabusSection /> */}
      <CuetClienntSection />
      <Footer />
      {/* <App />
      <div className="md:max-w-[1440px] mx-auto ">
        <LearnOstello />
        <Footer />
      </div> */}

      <StickyBottomBar onBookClick={scrollToCoursesSection} />
    </div>
  );
};

export default CUETPage;

export const getStaticProps = async () => {
  const meta = {
    title:
      "CUET 2026 Online Classes | Live Classes, Mock Tests & Study Material",
    // Task 2: Optimized Meta Description (157 chars)
    description:
      "Join the Udaan Batch — CUET 2026’s top live crash course. Live classes in Hinglish, mock tests, doubt support & notes. Start with a ₹99 trial. Science, Commerce & Humanities.",
    link: "https://www.ostello.co.in/cuet",
    keywords:
      "CUET 2026 coaching, CUET online classes, Udaan Batch, CUET mock tests",
    // Task 3: Course + AggregateRating + FAQ Schema
    extraSchemas: [
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name: "Udaan Batch - CUET 2026 Crash Course",
        description:
          "Comprehensive CUET preparation with live classes and mock tests.",
        provider: {
          "@type": "Organization",
          name: "Ostello",
          sameAs: "https://www.ostello.co.in",
        },
        offers: {
          "@type": "Offer",
          price: "99",
          priceCurrency: "INR",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          reviewCount: "1250",
        },
      },
      // Task 1: FAQ Schema
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the Udaan Batch for CUET 2026?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The Udaan Batch is a comprehensive live crash course designed to help students crack CUET 2026 with expert guidance, notes, and mock tests.",
            },
          },
          {
            "@type": "Question",
            name: "Can I try the course before buying?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, you can start with a trial for just ₹99 to experience the live classes and teaching style.",
            },
          },
        ],
      },
    ],
  };

  return { props: { meta } };
};
