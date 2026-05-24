import React from "react";
import dynamic from "next/dynamic";
import NavBar from "./Header/Navbar/index.jsx";
import EducationalResources from "./EducationalResources.jsx";
// import Testimonials from "./Testimonials.jsx";
import ChooseOstello from "./ChooseOstello.jsx";
import ExamCategories from "./ExamCategories.jsx";
import Banner from "./Banner.jsx";
import Banner2 from "./Banner2.jsx";
import Carousel from "react-elastic-carousel";

const Educators = dynamic(
  () => {
    return import("./Educators");
  },
  { ssr: false }
);
const App = dynamic(
  () => {
    return import("./App");
  },
  { ssr: false }
);
const Tech = dynamic(
  () => {
    return import("./Tech");
  },
  { ssr: false }
);
const LearnOstello = dynamic(
  () => {
    return import("../../LearnOstello");
  },
  { ssr: false }
);
const Footer = dynamic(
  () => {
    return import("../../layout/Footer");
  },
  { ssr: false }
);

export default function HomeLanding() {
  return (
    <>
      <main>
        <div className="bg-[#7D23E0] hidden  text-white text-sm md:text-center md:h-[50px] flex items-center justify-center px-3">
          <div className="md:max-w-[1450px] mx-auto flex flex-row py-[2px] items-center gap-5 md:text-center md:justify-center">
            <p className="text-[12px] md:text-[18px] font-medium">
              <span className="font-bold">Unlock Your Potential:</span> Enroll
              in Any Course and Get a Free Certification!
            </p>
            <div className="bg-white w-[140px] md:w-[180px] text-center rounded-[15px] font-medium md:text-black text-[#7D23E0] md:px-4 px-1 py-1 md:text-[14px] text-[12px]">
              Learn more
            </div>
          </div>
        </div>

        <div className="md:max-w-[1440px] mx-auto md:my-4">
          <NavBar />
        </div>
        <div>
          <Carousel itemsToShow={1} showArrows={false} loop={true}>
            <Banner />
            {/* <Banner2 /> */}
          </Carousel>
        </div>

        {/* Exam Category */}
        <div className="md:max-w-[1440px] mx-auto my-10 md:my-20 ">
          <ExamCategories />
        </div>

        <div className="md:max-w-[1440px] mx-auto my-10 ">
          <Educators />
        </div>

        {/* Choose Osteello */}

        <div className="md:max-w-[1340px] mx-auto my-10 md:my-20">
          <ChooseOstello />
        </div>

        {/* Testimonials*/}

        {/* <div className="md:max-w-[1240px] mx-auto my-10 md:my-20">
          <Testimonials />
        </div> */}

        {/*Educational Resources*/}
        <div className="bg-[#F1E7FB] my-10 md:my-20">
          <div className="md:max-w-[1440px] mx-auto   ">
            <EducationalResources />
          </div>
        </div>

        <div className="md:max-w-[1440px] mx-auto  my-10 md:my-20 ">
          <Tech />
        </div>
        <App />
        <div className="md:max-w-[1440px] mx-auto  my-10 md:my-20">
          {/* <LearnOstello /> */}
          <Footer />
        </div>
      </main>
    </>
  );
}
