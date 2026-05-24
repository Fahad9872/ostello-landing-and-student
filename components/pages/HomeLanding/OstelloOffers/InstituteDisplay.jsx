import React, { useRef } from "react";
import newImage3 from "../../../../assets/Pages/Home/images/new (3).png";

import useScreenWidth from "../../../hooks/useScreenWidth";
import dynamic from "next/dynamic";
const InstituteDisplayCard = dynamic(
  () => {
    return import("./InstituteDisplayCard");
  },
  { ssr: false }
);

export default function InstituteDisplay() {
  const items = [{ id: 2, img: newImage3 }];
  const carouselRef = useRef(null); // declare at state level
  let resetTimeout;
  const { screenWidth } = useScreenWidth();
  return (
    <div className="  rounded-xl w-full relative md:px-0  px-2   h-[350px]">
      {items?.map((item, index) => (
        <InstituteDisplayCard item={item} key={index} />
      ))}
    </div>
  );
}
