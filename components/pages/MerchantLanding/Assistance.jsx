import React from "react";
import image1 from "../../../assets/Pages/MerchantLanding/Service 24_7-pana.png";
import image2 from "../../../assets/Pages/MerchantLanding/Wall post-amico.png";
import image3 from "../../../assets/Pages/MerchantLanding/Live collaboration-bro.png";
import image4 from "../../../assets/Pages/MerchantLanding/join(4).svg";
import { VscGraphLine } from "react-icons/vsc";
import { AiOutlineAreaChart } from "react-icons/ai";
import { MdBlurLinear } from "react-icons/md";
import { MdPayment } from "react-icons/md";
import Image from "next/image";
const Assistance = () => {
  const data = [
    {
      image: image1,
      heading: "Live 24/7 Support",

      desc: "Reach us anytime via email or call for round-the-clock support, ensuring Ostello is always there to guide you.",
    },
    {
      image: image2,
      heading: "Account Manager",

      desc: "Get a dedicated account manager to help you scale your business faster with personalized support and strategies.",
    },
    {
      image: image3,
      heading: "Live Webinars & More",

      desc: "Participate in regular webinars and in-person meetings to stay updated, receive expert guidance, and connect with the Ostello community.",
    },
  ];
  const StatsCard = ({ heading, title, desc, image }) => {
    return (
      <>
        <div className="  rounded-[30px] border border-[#D2AAFF]">
          {/* <img className='mb-5 md:mx-0 mx-auto' src={image.src} alt="" /> */}

          <div className=" md:mx-0 rounded mb-2">
            <img
              src={image.src}
              className="md:h-full h-[200px] w-full  "
              alt=""
            />
          </div>
          <div className="p-3 text-center">
            <h1 className="md:text-[20px] text-[18px] text-[#3E2657] font-bold  ">
              {heading}
            </h1>
            {/* <h2 className=' mt-1 lg:text-lg whitespace-nowrap  text-[#6941C6]'>
                {title}
              </h2> */}
            <p className=" md:text-[16px] text-[14px] text-[#4C4452] mt-2  md:leading-[35px] leading-[25px] md:px-0 px-3 pb-2">
              {desc}
            </p>
          </div>
        </div>
      </>
    );
  };

  return (
    <section className="container mx-auto lg:px-10 px-10 md:my-20 my-8">
      <div>
        <p className="md:text-[38px] text-[24px] text-[#4C4452] font-bold text-center">
          Dedicated <span className="text-[#7D23E0]">Assistance</span>
        </p>
        {/* <p className='lg:text-lg mt-5 text-gray md:w-2/4'>
          Why join hands with Ostello? Increased visibility, national reach, create your own url, secure payments
          </p> */}
      </div>

      <div className=" w-full  grid md:grid-cols-3 grid-cols-1 mx-auto md:gap-10 gap-10 md:py-10 py-5  rounded-md">
        {data.map((item, key) => (
          <StatsCard key={key} {...item} />
        ))}
      </div>
    </section>
  );
};

export default Assistance;
