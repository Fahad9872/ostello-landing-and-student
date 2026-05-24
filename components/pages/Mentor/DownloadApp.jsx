import React from "react";
import mobile from "../../../assets/mentor/mobile.svg";
import google from "../../../assets/mentor/google.svg";
import apple from "../../../assets/mentor/apple.svg";
import { useRouter } from "next/router";
import Image from "next/image";

export default function DownloadApp({ message }) {
  const router = useRouter();
  return (
    <section className="mt-5  bg-primary w-full md:h-[550px]">
      <div className="flex items-center md:justify-center md:flex-row flex-col md:gap-[250px]">
        <div className="md:flex md:flex-col md:items-start text-[20px] p-5 text-white md:w-[531px] md:h-[440px]">
          <p className="md:text-[23px]">GET THIS APP</p>
          <p className="md:text-[41px] mt-3">
            Download Now and Explore Marketplace
          </p>
          <p className="md:text-[18px] mt-5">{message}</p>
          <div className="flex md:justify-center md:flex-row flex-col items-center gap-5 md:mt-[60px] my-[50px]">
            <Image
              width="0"
              height="0"
              sizes="100vw"
              className="w-[205px] h-[60px] cursor-pointer"
              src={google.src}
              onClick={() =>
                router.push(
                  "https://play.google.com/store/apps/details?id=com.ostello.mentors.mentorify"
                )
              }
              alt=""
            />
            <Image
              width="0"
              height="0"
              sizes="100vw"
              className="w-[205px] h-[60px] cursor-pointer"
              src={apple.src}
              onClick={() =>
                router.push(
                  "https://apps.apple.com/in/app/ostello/id6451157739"
                )
              }
              alt=""
            />
          </div>
        </div>
        <div className="">
          <Image
            width="0"
            height="0"
            sizes="100vw"
            className="w-[308px] md:h-[439px] mt-[111px]"
            src={mobile.src}
            alt=""
          />
        </div>
      </div>
    </section>
  );
}
