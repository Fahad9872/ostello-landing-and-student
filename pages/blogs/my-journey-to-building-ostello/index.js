import React from "react";
import App from "../../../components/pages/HomeLanding/App";
import Footer from "../../../components/layout/Footer";
import { HiChevronRight } from "react-icons/hi";
import MetaHelmet from "../../../components/MetaHelmet";
import ostelloLogo from "../../../assets/Pages/Home/images/ostello_logo.png";
import Image from "next/image";
import founder from "../../../assets/Pages/Blog/founder.png";
import LearnOstello from "../../../components/LearnOstello";
import { useRouter } from "next/router";
import NavBar from "../../../components/pages/HomeLanding/Header/Navbar";

export default function FounderSBlogPage({ meta }) {
  const router = useRouter();
  return (
    <>
      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
      />
      <main>
        <div className="md:max-w-[1440px] mx-auto ">
          <NavBar />
        </div>
        <div className="md:max-w-[1440px] mx-auto ">
          <div className="bg-white py-5">
            <div className="mx-auto px-4 sm:px-6 md:px-20">
              <div className="flex flex-wrap w-full items-center space-x-2 text-gray-600 text-[14px]">
                {/* Home */}
                <span
                  onClick={() => {
                    router.push(`/`);
                  }}
                  className="hover:text-gray-800 cursor-pointer"
                >
                  Home
                </span>
                <HiChevronRight className="text-gray-400" />
                <span
                  onClick={() => {
                    router.push(`/blogs`);
                  }}
                  className="hover:text-gray-800 cursor-pointer"
                >
                  Blogs
                </span>
                <HiChevronRight className="text-gray-400" />

                {/* Founder's Blog */}
                <span className="text-purple-600 font-semibold">
                  Founder's Blog
                </span>
              </div>
              <p className="md:text-[48px] text-[26px] md:leading-[50px] leading-[35px] mt-3 font-bold text-gray-900 mb-4">
                From Struggles to Startup: My Journey to Building Ostello
              </p>

              <div className="mb-8 bg-[#F2F2F2]  md:flex justify-between items-center">
                <div className="md:py-16 md:px-10 p-5">
                  <Image
                    width="0"
                    height="0"
                    sizes="100vw"
                    src={ostelloLogo}
                    alt=""
                    className="md:w-[180px] w-[120px] h-[30px] md:h-[45px]"
                  />

                  <div className="mt-3">
                    <p className="md:text-[42px] text-[26px] font-bold md:leading-[45px] leading-[35px] mb-2">
                      Learn Faster, <br /> Achieve Smarter : Ostello
                    </p>

                    <div className="bg-[#BA7BFF] h-[6px] md:w-[425px] my-5"></div>

                    <p className="text-[24px] font-medium ">Rajbir Singh,</p>
                    <p className="text-[24px] font-medium mt-[-5px]">
                      Founder & CEO, Ostello
                    </p>
                  </div>
                </div>

                <div className="md:mr-20">
                  <Image
                    width="0"
                    height="0"
                    sizes="100vw"
                    src={founder}
                    alt=""
                    className="md:w-full  md:h-[430px] "
                  />
                </div>
              </div>

              <p className="text-[#535862] md:text-[20px] text-[18px] mb-6">
                I grew up in Ranchi, Jharkhand, with big dreams of building something impactful. My entrepreneurial journey began early—back in school. From Class 8 onward, I worked alongside my father, managing his small events and catering business. Experiencing the challenges firsthand, I was determined to create something bigger and transform our circumstances for the better.
              </p>


              {/* Image Section */}

              {/* What is Founder's Blog Section */}
              <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
              The Early Days: Overcoming Challenges</p>
              <p className="text-[#535862] text-[18px] mb-6">
              

I always had a strong academic foundation, but my true passion lay beyond textbooks. After completing my 12th grade in the commerce stream, I decided to step into the world of business.

Determined to make an impact, I launched a distribution venture and, through strategic self-promotion and advertising, scaled it from zero to ₹50 lakhs in just nine months. However, the journey took an unexpected turn when the company I partnered with brought in a new super stockist, leading to my exit from the business. Though it was a setback, it only strengthened my resolve to build something even bigger.
              </p>

              {/* Quote Section */}
              <blockquote className="border-l-4 my-5 border-[#6941C6] pl-4 italic text-gray-600  md:text-[24px] text-[20px]">
                “Every great journey starts with learning, and we are your
                trusted partner in this adventure.”
              </blockquote>

              <div className="bg-gray-50 md:py-5 py-5">
                <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                  Discovering the Coaching Industry Gap
                </p>
                <p className="text-[#535862] text-[18px] mb-2">
                  Back in college at St. Xavier’s in Ranchi, my focus shifted to
                  preparing for competitive exams, and my parents were insistent
                  that I should study for an MBA and find a stable job. While I
                  understood their concerns, I couldn’t shake off my
                  entrepreneurial instincts. During my preparation, I noticed a
                  major issue that so many students face—finding the right
                  coaching for competitive exams. Just like I struggled to find
                  good tutors during school, others were facing the same issue
                  for entrance exams.
                </p>
                <p className="text-[#535862] text-[18px] mb-6">
                  That’s when it clicked—why not create a platform that helps
                  students find the right educator? Why not aggregate the best
                  teachers and offer them a place to share their expertise while
                  providing students with verified reviews and a more efficient
                  way to find the right fit? This idea sparked what would become
                  Ostello.
                </p>
              </div>
              <div className="bg-gray-50 md:py-5 py-5">
                <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                  Turning the Idea Into Reality: From Dreams to Action
                </p>
                <p className="text-[#535862] text-[18px] mb-2">
                  Despite the challenges posed by the pandemic, I wasn’t ready
                  to give up. I hired a team of interns and pushed forward with
                  building Ostello online. The idea was to aggregate top
                  educators and make their courses accessible to students across
                  India. But without sufficient funds, things didn’t progress as
                  planned. My college years came to an end, and I headed to
                  Bangalore to meet my sister after her marriage. There, I
                  pitched the idea to a few of my brother-in-law’s friends, and
                  they agreed to support me.
                </p>
                <p className="text-[#535862] text-[18px] mb-6">
                  The plan was to start in Delhi, so I packed my bags and moved
                  to South Delhi, setting up a small office. In the first few
                  months, I managed to onboard almost 50-100 coaching centers
                  and began marketing to students in the local area. Despite
                  generating leads, the offline marketing methods we used didn’t
                  work as expected. I was cautious with every penny I spent, but
                  it still wasn’t yielding results.
                </p>
              </div>
              <div className="bg-gray-50 md:py-5 py-5">
                <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                  Navigating Setbacks and Pushing Forward
                </p>
                <p className="text-[#535862] text-[18px] mb-2">
                  I remember sharing my idea with the owner of the coaching
                  center I attended. His response was less than encouraging:
                  <span className="text-[#7D23E0]">
                    “Har second-year ka ladka startup sochta hai, but kar nahi
                    pata."
                  </span>{" "}
                  It hit me hard, but it only fuelled my determination to make
                  it happen. With no prior experience in pitching ideas or
                  creating pitch decks, I got to work. I created a website,
                  began aggregating offline centers, and started looking for
                  funds
                </p>
                <p className="text-[#535862] text-[18px] mb-6">
                  It was then that I stumbled upon Jharkhand’s startup policy. I
                  quickly applied to pitch my idea at Atal Bihari Vajpayee
                  Innovation Lab (ABVIL) in Ranchi. My hard work paid off when
                  Ostello emerged as one of the top three winners at the 5th
                  SEBI Meet, securing Rs. 20 lakh in funding. It was a huge win,
                  but just as things seemed to be moving forward, the pandemic
                  hit, and the funds were blocked.
                </p>
              </div>
              <div className="bg-gray-50 md:py-5 py-5">
                <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                  Pivoting to Online Education: The Game Changer
                </p>
                <p className="text-[#535862] text-[18px] mb-2">
                  By the second year of operations, I realized that our business
                  model needed a major pivot. It became evident that the offline
                  approach just wasn’t sustainable. After collaborating with the
                  Delhi Education Board, I gained access to 800 government
                  schools and generated around 15,000 leads. However, the
                  offline mode still didn’t deliver the success I was hoping
                  for.
                </p>
                <p className="text-[#535862] text-[18px] mb-6">
                  It was at this point that I really started listening to what
                  students wanted. After surveying hundreds of school and
                  college students, I saw a huge shift toward online education.
                  This was the turning point for Ostello. We transitioned from
                  offline coaching aggregation to an online platform that could
                  reach students anywhere, anytime.
                </p>
              </div>
              <div className="bg-gray-50 md:py-5 py-5">
                <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                  Building Snippets: An AI-Powered Learning Platform
                </p>
                <p className="text-[#535862] text-[18px] mb-2">
                  With two years of experience in the coaching industry, I
                  understood the needs of both students and educators. Educators
                  wanted to grow their brands, while students wanted affordable,
                  high-quality education that fit into their busy schedules.
                  This led to the birth of Snippets—an AI-powered platform
                  designed to deliver learning in quick, digestible chunks.
                </p>
                <p className="text-[#535862] text-[18px] mb-6">
                  With Snippets, students can learn key concepts in under a
                  minute, thanks to expert educators who provide micro-learning
                  sessions. The platform allows students to access free videos
                  and, once they connect with a particular educator’s teaching
                  style, they can purchase premium content for a deeper dive
                  into topics. The platform also provides live sessions, giving
                  students the opportunity to interact with educators in real
                  time.
                </p>
                <p className="text-[#535862] text-[18px] mb-6">
                  Ostello today serves as a bridge between students and
                  educators. It’s a marketplace where students can easily find
                  top educators for a range of subjects and competitive exams,
                  such as CUET, NEET, JEE, and CLAT. Ostello aggregates both
                  offline and online coaching centers, bringing together the
                  best of both worlds in one place.
                </p>
              </div>
              <div className="bg-gray-50 md:py-5 py-5">
                <p className="md:text-[30px] text-[24px] font-bold text-gray-900 mb-4">
                  The Journey Continues: Helping Students Learn Smarter, Achieve
                  Faster
                </p>
                <p className="text-[#535862] text-[18px] mb-2">
                  Ostello is not just a platform—it’s a vision to make education
                  more accessible, efficient, and affordable. With over 2,000
                  students already learning from top educators on the platform,
                  the journey is just beginning. As we continue to grow, we aim
                  to reach even more students, offering them the tools they need
                  to succeed in school exams and competitive exams.
                </p>
                <p className="text-[#535862] text-[18px] mb-6">
                  I’ve learned a lot through this journey—the importance of
                  perseverance, the value of listening to your audience, and how
                  to pivot when things aren’t working. But most importantly,
                  I’ve seen firsthand how technology and innovation can reshape
                  the education space. And I’m excited about what lies ahead for
                  Ostello and the students we serve.
                </p>
              </div>
            </div>
          </div>
        </div>
        <App />
        <div className="md:max-w-[1440px] mx-auto ">
          <LearnOstello />
          <Footer />
        </div>
      </main>
    </>
  );
}

export const getStaticProps = async () => {
  const meta = {
    title: "My Journey to Building Ostello",
    link: "https://www.ostello.co.in/blogs/my-journey-to-building-ostello",
    keywords: "My Journey to Building Ostello",
  };
  //
  return {
    props: {
      meta,
    },
  };
};
