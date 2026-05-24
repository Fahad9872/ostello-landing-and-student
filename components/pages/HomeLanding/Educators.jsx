import { useRouter } from "next/router";
import Image from "next/image";
import { cdnHost } from "../../../utils/constant";
import educator1 from "../../../assets/Pages/Home/images/educator (1).webp";
import educator2 from "../../../assets/Pages/Home/images/educator (2).webp";
import educator3 from "../../../assets/Pages/Home/images/educator (3).webp";
import educator4 from "../../../assets/Pages/Home/images/educator (4).webp";
import educator5 from "../../../assets/Pages/Home/images/educator (5).webp";
import educator6 from "../../../assets/Pages/Home/images/educator (7).png";

const Educators = () => {
  const parseTitle = (title) => {
    const regexColor = /\[\[color:(.*?)\]\](.*?)\[\[\/color\]\]/g;
    const regexBreak = /\[\[break\]\]/g;

    // Replace color tags
    title = title.replace(regexColor, (_, color, text) => {
      return `<span class="text-primary">${text}</span>`;
    });

    title = title.replace(regexBreak, "<br />");

    return title;
  };

  const sections = [
    {
      title:
        "Learn Live from Top [[break]] Educators  on  [[color:purple]] Ostello [[/color]]",
      description:
        "Every student learns differently — and that’s exactly why Ostello exists. Set your goals, choose your path, and join live classes taught by trusted educators. Access top courses designed for competitive exams and school preparation, and move toward success with clarity and confidence.",
      list: [],
      image: educator1.src,
    },
    {
      title:
        "Join Courses [[break]] According To [[color:purple]] Your Goals [[/color]]",
      description:
        "Explore a wide range of courses designed to match your ambitions. Whether you’re preparing for exams, building new skills, or pursuing fresh interests, Ostello gives you everything you need to grow and succeed.",
      // list: [
      //   "Expert Educators",
      //   "Live + Recorded Classes",
      //   "⁠Revise & Practice",
      //   "Learn from Snippets",
      // ],
      image: educator2.src,
    },
    {
      title: "Learn Live with Us – [[break]] Try First, Enrol After",
      description:
        "Book a live class to experience how our educators teach, interact, and guide you in real time. Once you find the right educator, choose your favourite and upgrade to premium for deeper learning and complete exam-focused courses.",
      list: [
        "Experience a Live Class First",
        "Access Free Courses Anytime",
        "Enrol in Premium for Full Access",
      ],
      image: educator3.src,
    },
    {
      title:
        "Live Sessions — Learn in Real Time, [[color:purple]] Not Alone [[/color]]",
      description:
        "Join live classes where you can talk to educators, ask doubts instantly, and understand concepts with complete clarity. Every session is interactive, human, and built to match your pace.",
      list: [
        "Learn from Top Educators",
        "Ask Doubts Instantly",
        "Live Clarification",
      ],
      image: educator4.src,
    },
    {
      title:
        "Learn [[color:purple]] Anytime, Anywhere - [[/color]] [[break]] Go Live From Any Device!",
      description:
        "Your classroom travels with you. Join live sessions whenever you’re ready, switch between batches, and revise with recordings—all on your schedule, without missing a moment of guidance.",
      list: [
        "Online Registration",
        "Live Clarification",
        "Live Doubt Solving",
        "Recorded Sessions for Revision",
      ],
      image: educator5.src,
    },
    {
      title: "Track [[color:purple]] Your Progress [[/color]]",
      description:
        "Stay ahead in your learning journey with real-time progress tracking. Get instant notifications for exam dates, schedules, and performance updates, ensuring you’re always on top of your preparation. With Ostello, every step of your progress is monitored to help you achieve your goals efficiently.",
      list: [
        "Track Your Course Progress",
        "Get Completion Certificates",
        "Real-Time Notifications",
      ],
      image: educator6.src,
    },
  ];

  const rightSideData = [
    { image: educator6.src },
    { image: educator5.src },
    { image: educator4.src },
    { image: educator3.src },
    { image: educator2.src },
    { image: educator1.src },
  ];

  const router = useRouter();

  return (
    <div className="md:my-8 ">
      {sections.map((section, index) => (
        <div
          key={index}
          className={`md:flex ${
            index % 2 === 0 ? "flex-row" : "flex-row-reverse"
          } 
          items-center justify-between p-6 md:gap-24 `}
        >
          {/* Text Section */}
          <div className="text-left md:py-12 py-6 md:px-0 px-4 md:w-[700px]">
            <div
              style={{ fontFamily: "Lexend, serif" }}
              className="bg-[#F1E7FB] md:w-[100px] w-[60px] md:h-[80px] h-[40px] flex items-center justify-center 
              md:text-[42px] text-[24px] font-bold text-[#7D23E0] rounded-full"
            >
              {index + 1}
            </div>
            <p
              className="text-[#1E1528] font-bold md:text-[40px] text-[22px] md:leading-[50px] leading-[30px] mt-4"
              dangerouslySetInnerHTML={{ __html: parseTitle(section.title) }}
            ></p>
            <p className="text-[#787878] md:text-[22px] text-[16px] mt-3 mb-4 md:leading-[32px] leading-[24px] font-medium">
              {section.description}
            </p>
            {section.list?.length ? (
              <ul className="ml-4 space-y-2">
                {section.list.map((item) => (
                  <li
                    className="text-[#1E1528] font-medium md:text-[18px] text-[16px]"
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <button
                onClick={() =>
                  router.push("https://institute.ostello.co.in/login")
                }
                className="bg-purple-600 text-white md:text-[18px] text-[16px] px-5 py-3 md:px-6 rounded-md font-medium 
                hover:bg-purple-700 transition"
              >
                Get Started Now
              </button>
            )}
          </div>

          {/* Image Section */}
          <div className="flex justify-center md:px-0 px-4">
            <Image
              width={500}
              height={480}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 500px"
              priority={false}
              fetchPriority="low"
              placeholder="blur"
              blurDataURL={`${cdnHost}/placeholder-image-url.webp`}
              src={rightSideData[index]?.image}
              alt="Optimized LCP Image"
              className="rounded-lg shadow-md"
            />
          </div>
        </div>
      ))}
      <div className="snap-start"></div>
    </div>
  );
};

export default Educators;
