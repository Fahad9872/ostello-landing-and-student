import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import BackgroundGradient from "../assets/background/landing_gradient.png";
import useScreenWidth from "../components/hooks/useScreenWidth";
import Footer from "../components/layout/Footer";

import MetaHelmet from "../components/MetaHelmet";
import Navbar from "../components/pages/HomeLanding/Header/Navbar";
import { setUserLocation } from "../redux/slices/UserAnalytics";

const EducatorTerms = ({ meta }) => {
  const sections = [
    {
      title: "Purpose",
      description:
        "Ostello provides a platform connecting Course Providers with students, enabling the listing, promotion, and sale of educational courses while ensuring high-quality learning experiences for students.",
    },
    {
      title: "Responsibilities of the Course Provider",
      subsections: [
        {
          subtitle: "Course Commitments",
          bulletPoints: [
            "Provide accurate and complete details about the courses, including curriculum, schedules, demo classes, fees, and benefits.",
            "Fulfill all commitments made in the course description, FAQs, marketing materials, or promotional content.",
            "Ensure that all promised live classes, recorded lectures, and resources are delivered in full and on time.",
          ],
        },
        {
          subtitle: "Continuous Support",
          bulletPoints: [
            "The Course Provider must not abandon a course or leave midway without completing the course in its entirety and fulfilling all obligations to students as per the description and marketing commitments.",
            "Provide consistent support to students throughout the course duration, as outlined in the Ostello plan.",
          ],
        },
        {
          subtitle: "Content Maintenance",
          bulletPoints: [
            "Regularly update course materials to maintain relevance and quality.",
            "Align content with current standards for the respective exam or curriculum.",
          ],
        },
        {
          subtitle: "Student Access",
          bulletPoints: [
            "Ensure course access remains available to students for the duration specified in the course description.",
            "Access should align with the tenure of the respective exam or course timeline.",
          ],
        },
        {
          subtitle: "Content Security",
          bulletPoints: [
            "The Course Provider retains 100% ownership of course materials.",
            "Ostello will not modify or use the content without prior consent from the Course Provider, except in cases of flagged or disputed content requiring review.",
          ],
        },
      ],
    },
    {
      title: "Responsibilities of Ostello",
      bulletPoints: [
        "Provide a platform for listing, marketing, and selling courses.",
        "Use lawful and transparent marketing strategies to maximize visibility and sales for listed courses.",
        "Offer tools and dashboards to help the Course Provider track performance and sales.",
      ],
    },
    {
      title: "Marketing Authorization",
      description:
        "The Course Provider authorizes Ostello to market courses through various channels (e.g., digital ads, social media, partnerships) to boost visibility and revenue. Ostello will notify Course Providers before using their branding materials or content for marketing purposes.",
    },
    {
      title: "Quality Assurance",
      description: "The Course Provider must:",
      bulletPoints: [
        "Ensure course materials meet the standards outlined in the course listing.",
        "Deliver all promised resources and live/recorded sessions.",
        "Regularly update content to maintain quality and relevance.",
      ],
    },
    {
      title: "Revenue Sharing and Payments",
      bulletPoints: [
        "Revenue generated from course sales will be shared as per the agreement at the stage of onboarding.",
        "Payments to the Course Provider will be disbursed monthly, after deducting Ostello’s commission and applicable taxes.",
        "Own a valid bank account, UPI ID, or digital wallet account and provide accurate details to receive timely payments.",
        "Submit required identification or tax documentation (such as PAN or GST details).",
      ],
      subsections: [
        {
          subtitle: "Receiving Payments",
          bulletPoints: [
            "Own a valid bank account, UPI ID, or digital wallet account and provide accurate details.",
            "Submit required identification or tax documentation (such as PAN or GST details).",
            "In cases of incorrect account details, payments will be delayed until corrections are made, and Ostello shall not be held liable for delays caused by such inaccuracies.",
          ],
        },
        {
          subtitle: "Transaction Taxes",
          bulletPoints: [
            "Ostello will collect and remit Goods and Services Tax (GST) or similar transaction taxes to the relevant authorities for purchases in applicable countries.",
            "Ostello may adjust the sale price to account for such taxes, notifying the Course Provider of any changes.",
            "For purchases made through mobile applications, the respective platform (e.g., Apple’s App Store, Google Play) will collect applicable Transaction Taxes.",
          ],
        },
      ],
    },
    {
      title: "Content Ownership and Responsibility",

      subsections: [
        {
          subtitle: "Ownership and Authorization",
          description: "The Course Provider affirms that they either:",
          bulletPoints: [
            `Own the intellectual property rights to all content (including but not limited to videos, study
materials, notes, images, and recorded lectures) uploaded to Ostello’s platform, or`,
            `Have obtained all necessary permissions, licenses, or authorizations from the rightful
owner(s) to use and distribute the content through Ostello.`,
          ],
        },
        {
          subtitle: "Third-Party Content Uploads:",
          description: `If the Course Provider uploads third-party content without proper authorization`,
          bulletPoints: [
            `The Course Provider shall be solely liable for any legal consequences, including claims,
penalties, and damages.`,
            `Ostello reserves the right to remove disputed content, suspend or terminate the Course
Provider’s account, and withhold any pending payments to provide refunds to students`,
          ],
        },
        {
          subtitle: "Indemnification:",
          description: `The Course Provider agrees to indemnify and hold Ostello harmless from any claims, loses,
or legal expenses arising from unauthorized use of third-party content.`,
        },
        {
          subtitle: "Content Verification:",
          description: `Ostello may verify the ownership and authenticity of uploaded content through manual or
automated processes and take appropriate action if discrepancies are found`,
        },
      ],
    },
    {
      title: "Termination",

      subsections: [
        {
          subtitle:
            "Ostello reserves the right to delist or terminate the partnership if:",
          bulletPoints: [
            "The Course Provider fails to meet commitments or quality standards",
            "The Course Provider abandons a course or fails to deliver promised content and support.",
            `Course Providers will be notified and given 15 days to rectify breaches before termination,
except in cases of severe violations where immediate action is warranted`,
          ],
        },
      ],
    },
    {
      title: "Dispute Resolution",
      bulletPoints: [
        "Disputes will be resolved amicably through negotiation.",
        `Unresolved disputes will be subject to arbitration under Indian laws, with New Delhi as the
arbitration location. The arbitration process must be initiated within 30 days of dispute
escalation.`,
      ],
    },
    {
      title:
        "By listing courses on Ostello’s platform, the Course Provider agrees to these terms",
    },
  ];

  const { screenWidth } = useScreenWidth();
  const dispatch = useDispatch();
  useEffect(() => {
    navigator.geolocation &&
      navigator.geolocation.getCurrentPosition(function (position) {
        dispatch(
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
        );
      });
  });
  return (
    <div
      className="font-dm-sans min-h-screen"
      style={
        screenWidth > 768
          ? {
              backgroundImage: `url(${BackgroundGradient.src})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "100vw 80vh",
              backgroundPosition: "50% 0%",
            }
          : {}
      }
    >
      <div className=" mx-auto max-w-[1350px]">
        <Navbar />
      </div>
      <div>
        <MetaHelmet
          title={meta.title}
          description={meta.description}
          link={meta.link}
          keywords={meta.keywords}
        />

        <div className="bg-white max-w-[1450px] mx-auto bg-white w-10/12 mt-12 sm:mt-20 block m-auto p-7   sm:p-16 rounded-3xl">
          <h1 className="text-3xl sm:text-6xl font-bold ">Educator Terms</h1>

          <div className=" bg-gray-50 min-h-screen space-y-6 md:mt-10 mt-6">
            {sections.map((section, index) => (
              <div key={index} className="space-y-4">
                {/* Section Title */}
                <h2 className="text-2xl font-bold text-gray-800">
                  {section.title}
                </h2>

                {/* Section Description */}
                {section.description && (
                  <p className="text-gray-700">{section.description}</p>
                )}

                {/* Subsections */}
                {section.subsections &&
                  section.subsections.map((sub, subIndex) => (
                    <div
                      key={subIndex}
                      className=" rounded-lg bg-white p-4 space-y-2"
                    >
                      <h3 className="text-xl font-semibold text-gray-800">
                        {sub.subtitle}
                      </h3>
                      {sub.description && (
                        <p className="text-gray-700">{sub.description}</p>
                      )}
                      {sub.bulletPoints && (
                        <ul className="list-disc list-inside space-y-2 text-gray-600">
                          {sub.bulletPoints.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                {/* Bullet Points */}
                {section.bulletPoints && (
                  <div className=" rounded-lg bg-white p-4">
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      {section.bulletPoints.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default EducatorTerms;

export const getStaticProps = async () => {
  const meta = {
    title: "Educator Terms | Ostello Learning App",
    description:
      "Read our Educator Terms to understand the rules and regulations for using the Ostello Learning App. Stay informed and ensure a safe learning experience.",
    link: "https://www.ostello.co.in/terms",
    keywords:
      "Educator Terms, Ostello Terms, Terms of Service, Learning App Terms, Terms of Use",
  };

  return {
    props: {
      meta,
    },
  };
};
