import React from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { cdnHost } from "../../../utils/constant";
const Tech = () => {
  const router = useRouter();
  return (
    <div className="md:my-10 mx-5 mb-5">
      {/* Section 2: Teach on Ostello */}
      <section className="bg-[#F5EBFF] rounded-[10px]">
        <div className="container mx-auto grid md:grid-cols-2 items-center gap-8 md:px-6">
          {/* Image */}
          <div className=" text-left order-1  md:py-16 py-5 md:px-10 px-3">
            <p className="text-[#000000] font-semibold md:text-[50px] text-[32px]">
              Teach on Ostello
            </p>
            <p className="text-[#787878] md:text-[22px] text-[14px] mt-2 mb-3">
              Turn your expertise into impact—share knowledge, inspire learners,
              and grow your earnings effortlessly.
            </p>
            <button
              onClick={() => {
                window.open("https://institute.ostello.co.in/signup", "_blank");
              }}
              className="bg-purple-600 text-[#FFFFFF]  md:text-[18px] text-[15px] px-4 py-2 sm:px-6 sm:py-3 rounded-md font-medium hover:bg-purple-700 transition"
            >
              Get Started Now
            </button>
          </div>
          <div className="flex justify-center order-2">
            <Image
              width={600}
              height={600}
              sizes="(max-width: 768px) 100vw, 500px"
              src={`${cdnHost}/tech.webp`}
              alt="Educators"
              className="max-w-full h-auto"
              placeholder="blur"
              blurDataURL={`${cdnHost}/tech-blur.webp`} // Low-res base64-encoded placeholder image
            />
          </div>
          {/* Text Content */}
        </div>
      </section>
    </div>
  );
};

export default Tech;
