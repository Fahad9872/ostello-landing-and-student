import Image from "next/image";
import bannerImage from "../../../assets/Pages/Educators/banner.png";
import { useRouter } from "next/router";
import Navbar from "../../../components/pages/HomeLanding/Header/Navbar";
import HeroSection from "./HeroSection";

export default function Banner() {
  const router = useRouter();
  return (
    <section className=" text-gray-800">
      {/* Top banner */}
      <div className="bg-[#7D23E0] hidden  text-white text-sm md:text-center md:h-[50px] flex items-center justify-center px-3">
        <div className="md:max-w-[1450px] mx-auto flex flex-row py-[2px] items-center gap-5 md:text-center md:justify-center">
          <p className="text-[12px] md:text-[18px] font-medium">
            <span className="font-bold">Unlock Your Potential:</span> Enroll in
            Any Course and Get a Free Certification!
          </p>
          <div className="bg-white w-[140px] md:w-[180px] text-center rounded-[15px] font-medium md:text-black text-[#7D23E0] md:px-4 px-1 py-1 md:text-[14px] text-[12px]">
            Learn more
          </div>
        </div>
      </div>

      <div className="md:max-w-[1440px] mx-auto md:my-4">
        <Navbar />
      </div>

      {/* Main content */}
      {/* <div className=" mx-auto md:px-16 px-3  flex flex-col lg:flex-row items-end bg-purple-50 md:max-w-[1740px] mx-auto rounded-[20px]">
   
        <div className="lg:w-7/12 py-5 lg:py-16">
          <div className="mb-4 text-[#7D23E0] font-medium md:text-sm text-[12px] border border-[#D8B5FF] rounded-[20px] w-fit px-3 py-1 ">
            ⭐ Top Choice for Career-Oriented Learning
          </div>

          <p className="text-[32px]">Join Ostello Today!</p>
          <p className="text-[24px] md:text-[45px] font-bold md:leading-[65px] leading-[30px] mb-6">
            Empower Students Worldwide with AI + Human-Led Learning.
          </p>

          <p className="md:text-[22px]  text-[14px] text-[#868686] md:leading-[34px] mb-6">
            Whether you’re an educator, trainer, or content creator — Ostello
            gives you powerful AI tools and a global platform to teach smarter,
            engage deeply, and earn more. From English to digital skills and
            exam prep, reach learners worldwide through live or
            recorded lessons.{" "}
          </p>

          <p className="md:text-[22px]  text-[14px] text-[#868686] md:leading-[34px] mb-6">
            Teach with confidence — we handle the AI, tech, promotion, and
            payments.
          </p>

          <button
            onClick={() => {
              router.push("https://institute.ostello.co.in/signup");
            }}
            className="bg-[#7D23E0] text-white md:px-16 px-10 rounded-[20px] py-3 "
          >
            Get started now
          </button>
        </div>

      
        <div className="lg:w-5/12 md:mt-[-50px] flex justify-center">
          <Image
            width="600"
            height="600"
            sizes="(max-width: 768px) 100vw, 500px"
            priority={true}
            src={bannerImage.src}
            alt="Ostello App Mockup"
            className="z-20 h-full w-full"
          />
        </div>
      </div> */}

      <HeroSection />

      {/* CTA buttons
      <div className="container mx-auto px-6 text-center lg:text-left flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-6">
        <button className="bg-[#7D23E0] text-white px-6 py-3 rounded-md shadow-lg hover:bg-purple-700 transition duration-200">
          Become a Tutor
        </button>
        <button className="bg-gray-100 text-gray-800 px-6 py-3 rounded-md shadow-lg hover:bg-gray-200 transition duration-200">
          Download Ostello App
        </button>
      </div> */}
    </section>
  );
}
