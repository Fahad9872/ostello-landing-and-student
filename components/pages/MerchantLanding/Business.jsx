import React, { useState } from "react";
import image1 from "../../../assets/Pages/MerchantLanding/Business/brand1.png";
import image2 from "../../../assets/Pages/MerchantLanding/Business/sellcourse2.png";
import image3 from "../../../assets/Pages/MerchantLanding/Business/attendance3.png";
import image4 from "../../../assets/Pages/MerchantLanding/Business/live4.png";
import image5 from "../../../assets/Pages/MerchantLanding/Business/conduct5.png";
import image6 from "../../../assets/Pages/MerchantLanding/Business/inbuilt6.png";
import image7 from "../../../assets/Pages/MerchantLanding/Business/analytics7.png";
import image8 from "../../../assets/Pages/MerchantLanding/Business/leads8.png";
import image9 from "../../../assets/Pages/MerchantLanding/Business/market9.png";
import Carousel from "react-elastic-carousel";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
// import required modules
import { FreeMode, Pagination, Navigation } from "swiper/modules";
import useScreenWidth from "../../hooks/useScreenWidth";
const Business = () => {
  const data = [
    {
      image: image1,
      heading: "Branded App",
      desc: `Set up a fully integrated app with
Ostello that connects all aspects of
your business in one place, enhancing
your brand presence.`,
    },
    {
      image: image2,
      heading: "Sell Courses",
      desc: `Create and upload your courses or
content, set up pricing or
subscriptions, and start earning
directly through the platform.`,
    },
    {
      image: image3,
      heading: "Attendance",

      desc: `Use the partner device to mark
attendance and monitor your
students' regular performance with
ease.`,
    },
    {
      image: image4,
      heading: "Live Sessions",

      desc: `Enjoy 100 hours of free live sessions to
engage and teach your students
directly through your app.`,
    },
    {
      image: image5,
      heading: "Conduct Tests",

      desc: `Create chapter-wise online tests to
regularly assess your students'
performance and track progress.`,
    },
    {
      image: image6,
      heading: "Inbuilt Store",

      desc: `Market and sell institute merchandise
like books, test series, T-shirts, bags,
and skill-based courses with our
inbuilt store feature.`,
    },
    {
      image: image7,
      heading: "Analytics",

      desc: `Track student performance, course
sales, and engagement with detailed
insights, all from one dashboard to
drive smarter business decisions.`,
    },
    {
      image: image8,
      heading: "Leads",

      desc: `Receive high-quality leads directly
to your partner app, helping you
connect with potential students and
grow your business faster.`,
    },
    {
      image: image9,
      heading: "Marketplace",

      desc: `Gain access to thousands of students through Ostello. We promote you and your courses directly to students, helping boost your sales and generate new inquiries.`,
    },
  ];

  const { screenWidth } = useScreenWidth();

  const StatsCard = ({ heading, title, desc, image }) => {
    return (
      <div className="md:px-5    md:mt-10 my-10 md:mx-0 mx-1">
        <div className="md:h-[360px] h-[320px] md:mb-3 cursor-pointer  rounded-[30px] hover:scale-[1.1] hover:shadow-[rgba(14,30,37,0.30)_0px_2px_3px_0px,rgba(14,30,37,0.32)_0px_2px_8px_0px] hover:bg-[rgba(210, 170, 255, 1)] border border-[#D2AAFF]  md:p-3 p-2">
          {/* <img className='mb-5 md:mx-0 mx-auto' src={image.src} alt="" /> */}

          <h1 className="md:text-[20px] text-[14px] text-[#3E2657] font-bold  text-center">
            {heading}
          </h1>

          <img
            src={image.src}
            alt=""
            className="md:h-[150px] h-[120px] w-[120px] md:w-[150px] mx-auto" // Ensures image covers its container without distorting
          />

          <div className=" text-center">
            {/* <h2 className=' mt-1 lg:text-lg whitespace-nowrap  text-[#6941C6]'>
                {title}
              </h2> */}
            <p className=" md:text-[16px] text-[12px] text-[#4C4452] mt-2 md:px-3 px-[4px] md:py-0 py-1 leading-[21px] ">
              {desc}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const [activeIndex, setActiveIndex] = useState(0);

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.activeIndex);
  };

  return (
    <section className=" mx-auto lg:px-10 px-2 md:my-20 my-8 business">
      <div className=" mb-3">
        <p className="md:text-[35px] text-[21px] text-[#4C4452] font-semibold lg:max-w-[90%] px-3 mx-auto text-center">
          <span className="text-[#7D23E0] font-[500]"> Ostello’s </span>
          All-In-One, Ready-To-Go Platform Has Everything <br /> Your Business
          Needs
        </p>
        <p className="md:text-[20px] text-[14px] md:mt-5 mt-3 text-[#666666] md:w-2/4 text-center mx-auto">
          Here’s what you get with every single plan
        </p>
      </div>

      <div className="merchant-landing relative ">
        <div className=" md:px-16 md:py-5 px-10">
          <Swiper
            slidesPerView={screenWidth > 768 ? 3 : 1}
            spaceBetween={10}
            loop={true}
            onSlideChange={handleSlideChange}
            pagination={{
              clickable: true,
              el: ".custom-pagination",
              bulletClass: "custom-bullet",
              bulletActiveClass: "custom-bullet-active",
            }}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            modules={[Pagination, Navigation]}
            className="mySwiper merchant-landing"
          >
            {data?.map((item, i) => (
              <SwiperSlide key={i}>
                {" "}
                <StatsCard key={i} {...item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="custom-prev">&lt;</div>
        <div className="custom-next">&gt;</div>
        {/* Custom Pagination Dots */}
        {/* Custom Pagination Dots */}
        <div className="custom-pagination  items-center space-x-2 mt-[-10px] md:flex hidden">
          {data.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={index}
                className={`cursor-pointer h-2 rounded-md transition-all duration-500 ease-in-out ${
                  isActive ? "bg-primary md:w-28 w-16" : "bg-gray/20 md:w-6 w-2"
                }`}
                onClick={() => setActiveIndex(index)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Business;
