import Image from "next/image";
import Link from "next/link";
import React from "react";
import { assets } from "../../../utils/assets";
const Logo = assets.images.ostello_titled_logo;
import { footerLinks, socialLinks } from "./Data";

export default function Footer() {
  const examData = [
    { title: "CUET ", description: "For UG, PG, Research Programs" },
    { title: "IIT-JEE ", description: "UG Engineering Exam" },
    { title: "School Preparation", description: "for 9th to 12th exam" },
    { title: "NEET ", description: "UG medical admissions." },
    { title: "CLAT ", description: "Law entrance exam" },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById("app-download");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setTopLocationBar(false); // Close the dropdown after navigation
    }
  };
  return (
    <footer className="  md:p-10 pb-5 p-5 container mx-auto bg-[#FBF6FF] md:max-w-[1400px]">
      <div className="flex  flex-col  justify-center space-y-10 sm:space-y-0 sm:space-x-[100px] mb-5">
        <div className="md:w-9/12">
          <Image src={Logo} height={31} width={151} alt="ostello-logo" />
          <p className="mt-5 text-[#725F88] text-[17px]">
            To create the world’s most trusted live education infrastructure,
            <br className="md:block hidden" />
            enabling limitless learning and teaching at global scale.
          </p>

          <div className="flex space-x-5 items-center mt-10">
            {socialLinks.map((item, key) => (
              <Link legacyBehavior prefetch={false} key={key} href={item.url}>
                <div className="" key={key}>
                  <Image
                    width="0"
                    height="0"
                    sizes="100vw"
                    className={`${item.size}`}
                    src={item.img}
                    alt={item.title}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="">
          {footerLinks.map((item, key) => (
            <div key={key}>
              <h1 className="text-[#3E2657]">{item.domain}</h1>
              <div className="sm:mt-5">
                {item.subDomains.map((subDomain, key) => (
                  <Link
                    legacyBehavior
                    prefetch={false}
                    href={subDomain.url}
                    key={key}
                  >
                    <div className="flex items-center my-2">
                      <p className="text-gray hover:text-primary duration-300">
                        {subDomain.title}
                      </p>

                      <span className="mx-1 h-fit px-1 bg-emerald-300 text-green-700 rounded-md text-xs">
                        {subDomain.tag}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="">
          {examData.map((item, key) => {
            return (
              <div key={key}>
                <h1 className="text-[#3E2657]">{item.title}</h1>
                <div className="sm:mt-5"></div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-2 md:mt-0 text-center text-[18px] text-[#725F88]">
        {" "}
        &copy; {new Date().getFullYear()} Ostello India Private Limited
      </p>
    </footer>
  );
}
