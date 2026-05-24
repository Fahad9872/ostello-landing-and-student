import React from "react";
import career from "../../../../assets/Pages/Home/images/career.png";
import { useRouter } from "next/router";
import Image from "next/image";
import dynamic from "next/dynamic";
const Arrow = dynamic(
  () => {
    return import("./Arrow");
  },
  { ssr: false }
);
export default function ListingCard() {
  const router = useRouter();
  return (
    <div className="md:px-2 md:pr-4 px-4">
      <div
        onClick={() => {
          router.push(
            "https://play.google.com/store/apps/details?id=com.ostello.mentors.mentorify&pli=1"
          );
        }}
        className="bg-[#62529D] flex justify-end relative flex-col rounded-xl text-white w-full lg:max-w-[330px] sm:h-full h-[350px]"
      >
        <Image
          width={450}
          height={450}
          sizes="(max-width: 768px) 100vw,
            (max-width: 1200px) 50vw,
            33vw"
          src={career.src}
          className="lg:w-full  w-full rounded-xl h-full"
          alt=" Avail the services now to grow with Ostello"
        />
      </div>
    </div>
  );
}
