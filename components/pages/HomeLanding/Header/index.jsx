import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import BG from "../../../../assets/courses_institutions/course-banner/GroupBG.webp";
import MBG from "../../../../assets/courses_institutions/course-banner/GroupMBG.webp";
import Head from "next/head";
const SearchBar = dynamic(
  () => {
    return import("./SearchBar/index");
  },
  { ssr: false }
);

const HeaderDescription = dynamic(
  () => {
    return import("./HeaderDescription");
  },
  { ssr: false }
);

export default function Header() {
  return (
    <div>
      <section className=" px-2 my-[55px] mt-[30px] min-h-[300px]">
        <div className="rounded-xl ">
          <div className="relative">
            <div className="hidden lg:block h-full  w-full rounded-xl">
              <Image
                src={BG.src}
                alt=""
                width="640"
                height="360"
                // Adjust this as per your image's actual dimensions
                // Adjust this as per your image's actual dimensions
                loading="eager" // Use eager loading for immediate image loading
                sizes="100vw" // Adjust according to your responsive design needs
                className="h-full w-full"
              />
            </div>
            <div className="lg:hidden block h-full w-full rounded-xl">
              <picture>
                <source
                  srcSet={`${MBG.src}?w=320&fm=webp 320w, ${MBG.src}?w=640&fm=webp 640w, ${MBG.src}?w=960&fm=webp 960w, ${MBG.src}?w=1280&fm=webp 1280w`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  type="image/webp"
                />
                <Image
                  src={MBG.src}
                  width={640}
                  height={360}
                  alt="calgary landscaping"
                  layout="responsive"
                  priority
                />
              </picture>
            </div>
            <HeaderDescription />
          </div>
        </div>
      </section>
      <div
        className="sm:-mt-8 mt-1
       "
      >
        <SearchBar />
      </div>
    </div>
  );
}
