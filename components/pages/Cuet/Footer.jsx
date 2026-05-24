import Image from "next/image";
import Link from "next/link";
import React from "react";
import { assets } from "../../../utils/assets";
const Logo = assets.images.ostello_titled_logo;
import { footerLinks, socialLinks } from "./Data";
import playStoreImage from "../../../assets/Pages/Home/images/playstore.png";
import appStoreImage from "../../../assets/Pages/Home/images/appstore.png";
import { useRouter } from "next/router";
export default function Footer() {
  const router = useRouter();
  const examData = [
    {
      title: "English ",
      description: "Spoken-English/IELTS/TOEFL",
      link: "/english",
    },
    // {
    //   title: "CUET ",
    //   description: "For UG, PG, Research Programs",
    //   link: "/cuet",
    // },
    // {
    //   title: "IIT-JEE ",
    //   description: "UG Engineering Exam",
    //   link: "/iit-jee",
    // },
    {
      title: "School Preparation",
      description: "for 9th to 12th exam",
      link: "/academics",
    },
    // {
    //   title: "NEET ",
    //   description: "UG medical admissions.",
    //   link: "/neet",
    // },
    // { title: "CLAT ", description: "Law entrance exam", link: "/clat" },
    // {
    //   title: "Defence",
    //   description: "Defence exams",
    //   link: "/defence-exams",
    // },
    {
      title: "Languages",
      description: "French, German, Spanish, Mandarin",
      link: "/languages",
    },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById("app-download");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setTopLocationBar(false);
    }
  };
  return (
    <footer className=" bg-[#0c0c14]   md:p-10 p-5    ">
      <div className="md:max-w-[1400px] mx-auto divide-y divide-gray/20">
        <div className="md:flex  text-light-gray justify-between   space-y-10 sm:space-y-0  mb-5">
          <div className="md:w-5/12">
            <Image src={Logo} height={31} width={151} alt="ostello-logo" />
            <p className="mt-5">
              Creating the world’s most trusted live education infrastructure,
              <br className="md:block hidden" />
              enabling limitless learning and teaching at global scale.
            </p>
          </div>

          <div className="mt-5 md:block hidden   md:gap-5">
            <p className="text-[16px] font-semibold md:text-light-gray mb-2">
              Company
            </p>
            {footerLinks.map((item, key) => (
              <div key={key}>
                <div className=" cursor-pointer ">
                  <Link
                    className=""
                    legacyBehavior
                    prefetch={false}
                    href={item.url}
                    key={key}
                  >
                    <div className="flex text-left  items-center ">
                      <p className="font-medium text-[16px] text-[#787878] my-1 hover:text-primary duration-300">
                        {item.title}
                      </p>

                      <span className="mx-1 h-fit px-1 bg-emerald-300 text-green-700 rounded-md text-xs">
                        {item.tag}
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 md:block hidden   md:gap-5">
            <p className="text-[16px] font-semibold md:text-light-gray mb-2">
              Popular Goals
            </p>
            {examData.map((item, key) => {
              return (
                <div
                  onClick={() => {
                    router.push(item?.link);
                  }}
                  className="cursor-pointer"
                  key={key}
                >
                  <p className="font-medium text-[16px] text-[#787878] my-1 hover:text-primary duration-300">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="md:hidden flex ">
            <div className="mt-5  w-[50%]  md:gap-5">
              <p className="text-[16px] font-semibold mb-2">Company</p>
              {footerLinks.map((item, key) => (
                <div key={key}>
                  <div className=" cursor-pointer ">
                    <Link
                      className=""
                      legacyBehavior
                      prefetch={false}
                      href={item.url}
                      key={key}
                    >
                      <div className="flex text-left  items-center ">
                        <p className="font-medium text-[16px] text-[#787878] my-1 hover:text-primary duration-300">
                          {item.title}
                        </p>

                        <span className="mx-1 h-fit px-1 bg-emerald-300 text-green-700 rounded-md text-xs">
                          {item.tag}
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5  w-[50%]  md:gap-5">
              <p className="text-[16px] font-semibold  mb-2">Popular Goals</p>
              {examData.map((item, key) => {
                return (
                  <div
                    onClick={() => {
                      router.push(item?.link);
                    }}
                    className="cursor-pointer"
                    key={key}
                  >
                    <p className="font-medium text-[16px] text-[#787878] my-1 hover:text-primary duration-300">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="  my-[30px]">
            <p className="text-[#6941C6]  text-[18px] font-medium">
              Get the app
            </p>
            <div className="md:block flex gap-5">
              <Image
                width="0"
                height="0"
                sizes="100vw"
                className="md:w-[185px] w-[155px] md:h-[55px] h-[50px] cursor-pointer my-5"
                src={playStoreImage.src}
                onClick={() =>
                  router.push(
                    "https://play.google.com/store/apps/details?id=com.ostello.mentors.mentorify",
                  )
                }
                alt=""
              />
              <Image
                width="0"
                height="0"
                sizes="100vw"
                className="md:w-[185px] w-[155px] md:h-[55px] h-[50px] cursor-pointer my-5"
                src={appStoreImage.src}
                onClick={() =>
                  router.push(
                    "https://apps.apple.com/in/app/ostello/id6451157739",
                  )
                }
                alt=""
              />
            </div>
          </div>
          <div></div>
        </div>
        <div className="flex md:flex-row-reverse flex-col pt-5 justify-between md:items-center">
          <div className="flex space-x-5 items-center">
            {socialLinks.map((item, key) => (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer" // Critical for security and performance
                key={item.title || key}
                className="cursor-pointer"
              >
                <div className="hover:opacity-80 transition-opacity">
                  <Image
                    width="0"
                    height="0"
                    sizes="100vw"
                    className={`${item.size}`}
                    src={item.img}
                    alt={item.title}
                  />
                </div>
              </a>
            ))}
          </div>
          <p className="mt-2 md:mt-0">
            {" "}
            &copy; {new Date().getFullYear()} Ostello India Private Limited
          </p>
        </div>
      </div>
    </footer>
  );
}
