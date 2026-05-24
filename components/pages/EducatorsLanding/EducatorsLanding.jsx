import React, { useState, useEffect } from "react";
import Banner from "./Banner";
import Choose from "./Choose";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import Footer from "../../layout/Footer";
import LearnOstello from "../../LearnOstello";
import Avatar1 from "../../../assets/Pages/Educators/Avatar.png";
import Avatar2 from "../../../assets/Pages/Educators/Avatar(1).png";
import Avatar3 from "../../../assets/Pages/Educators/Avatar(2).png";
import { useRouter } from "next/router";
import HeroCTA from "./HeroCTA";
import HeroSection from "./HeroSection";

const EducatorsLanding = () => {
  const [activeTab, setActiveTab] = useState("educators");
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [hasMounted, setHasMounted] = useState(false);

  const router = useRouter();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleTabChange = (tab) => setActiveTab(tab);
  const toggleFAQ = (index) => setActiveFAQ(activeFAQ === index ? null : index);

  const faqs1 = [
    {
      question: "What is Ostello?",
      answer:
        "Ostello is India’s fastest-growing AI-powered learning platform where educators can teach online, grow their personal brand, and reach verified students nationwide through live interactive sessions and AI tools.",
    },
    {
      question: "Who can become an educator on Ostello?",
      answer:
        "Any passionate teacher, tutor, or subject expert can join Ostello — whether you teach school subjects (6th–12th), entrance exams (JEE, NEET, CUET), or skill-based courses. All you need is strong subject knowledge and the ability to engage students effectively.",
    },
    {
      question: "How does Ostello help me grow as an educator?",
      answer:
        "Ostello promotes your profile to thousands of verified learners, provides AI-powered tools for engagement and analytics, and helps you conduct live batches, manage your students, and grow your income effortlessly.",
    },
    {
      question: "How will I earn through Ostello?",
      answer:
        "You can set your own course prices or batch fees. Students pay directly through Ostello, and you receive your share transparently in your account. The more students you teach, the more you earn.",
    },
    {
      question: "Can I take both live and recorded classes?",
      answer:
        "Yes! You can take live interactive classes for better engagement and also offer recorded lessons for flexible learning — both are supported on Ostello.",
    },
    {
      question: "What support will I get as an educator?",
      answer:
        "You’ll get:\n• A dedicated educator success manager\n• WhatsApp group access for student communication\n• AI tools for question generation & progress tracking\n• Marketing support to boost your reach and enrollments",
    },
    {
      question: "Can I change my batch or teaching subject later?",
      answer:
        "Yes! Ostello allows flexibility. You can start with one subject or grade and expand or modify your offerings anytime.",
    },
    {
      question: "Is there any joining fee or setup cost?",
      answer:
        "No setup or registration fee! You can join and start teaching for free. Ostello only earns when you earn.",
    },
    {
      question: "How do I start teaching on Ostello?",
      answer:
        "It’s simple —\n1️⃣ Fill out the educator form on Ostello’s website\n2️⃣ Get verified by our onboarding team\n3️⃣ Set up your profile and go live with your first class!",
    },
    {
      question: "Why should I choose Ostello over other platforms?",
      answer:
        "Because Ostello combines AI + real educator experiences — helping you build your personal brand, teach flexibly, and make a real impact in students’ learning journeys.",
    },
  ];

  const faqs2 = [
    /* your FAQ array */
  ];

  if (!hasMounted) return null; // Prevents mismatched SSR/CSR output

  return (
    <div>
      <Banner />
      {/* <HeroSection /> */}
      <section className="bg-gray-50 text-gray-800 py-12">
        <div className="container mx-auto px-4">
          <Choose />
        </div>

        {/* FAQ */}
        <div className="md:py-16 p-5 bg-[#FAF5FF] my-10">
          <div className="text-center mb-12">
            <div className="border-2 border-[#DFE5EB] rounded-[20px] bg-[#EFF4F8] w-fit px-3 text-[#5B6D83] font-semibold mx-auto mb-2">
              Why choose us ?
            </div>
            <h2 className="text-3xl font-bold my-5 text-[#1E293B]">
              Got questions? Find all the answers in our FAQ!
            </h2>
          </div>

          <div className="md:w-[770px] mx-auto space-y-4">
            {faqs1.map((faq, index) => {
              // Split the answer into bullet points if it contains '•'
              const hasBullets = faq.answer.includes("•");
              const bulletPoints = hasBullets
                ? faq.answer
                    .split("•")
                    .map((point) => point.trim())
                    .filter((p) => p.length > 0)
                : [];

              return (
                <div
                  key={index}
                  className={`rounded-2xl transition-all duration-300 border ${
                    activeFAQ === index
                      ? "bg-white border-[#D0D5DD] shadow-md"
                      : "bg-[#F9FAFB] border-[#E5E7EB]"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex justify-between items-center py-4 px-5 text-left"
                  >
                    <span className="font-medium text-[#344054] text-[18px] leading-snug pr-3">
                      {faq.question}
                    </span>
                    <span
                      className={`text-[#98A2B3] border-2 h-[28px] w-[28px] flex items-center justify-center rounded-full transition-all duration-300 ${
                        activeFAQ === index
                          ? "border-[#7C3AED] text-[#7C3AED] rotate-180"
                          : "border-[#98A2B3]"
                      }`}
                    >
                      {activeFAQ === index ? (
                        <AiOutlineMinus size={16} />
                      ) : (
                        <AiOutlinePlus size={16} />
                      )}
                    </span>
                  </button>

                  {activeFAQ === index && (
                    <div className="px-5 pb-4 text-[16px] text-[#475467] border-t border-[#E5E7EB] bg-[#FCFCFD] rounded-b-2xl">
                      {hasBullets ? (
                        <ul className="list-disc pl-5 pt-3 space-y-2">
                          {bulletPoints.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="pt-3">{faq.answer}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <HeroCTA />

        {/* <div className="bg-[#F9FAFB] max-w-[1440px] mx-auto py-12 m-5">
          <div className=" text-center  p-10 rounded-2xl">
            <div className="flex justify-center mb-6">
              <div className="flex -space-x-4">
                <img
                  src={Avatar1.src}
                  alt="User 1"
                  className="w-14 h-14 rounded-full border-2 border-white shadow-lg"
                />
                <img
                  src={Avatar2.src}
                  alt="User 2"
                  className="w-14 h-14 rounded-full border-2 border-white shadow-lg"
                />
                <img
                  src={Avatar3.src}
                  alt="User 3"
                  className="w-14 h-14 rounded-full border-2 border-white shadow-lg"
                />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to join Ostello !!
            </h3>
            <p className="text-gray-600 mb-6">
              Got more questions? We’re here to make your experience effortless
              and enjoyable!
            </p>
            <button
              onClick={() => {
                router.push("/contact-us");
              }}
              className="px-6 py-3 bg-purple-600 text-white font-medium rounded-[10px] shadow-md hover:bg-purple-700 transition-all"
            >
              Contact us
            </button>
          </div>
        </div> */}

        <div className="md:max-w-[1440px] mx-auto ">
          <LearnOstello />
          <Footer />
        </div>
      </section>
    </div>
  );
};

export default EducatorsLanding;
