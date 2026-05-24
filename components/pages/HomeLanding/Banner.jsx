import Image from "next/image";
import { useRouter } from "next/router";
import { cdnHost } from "../../../utils/constant";
export default function Banner() {
  const router = useRouter();
  return (
    <section className=" text-gray-800">
      {/* Top banner */}

      {/* Main content */}
      <div className=" mx-auto md:px-16 px-3  flex flex-col lg:flex-row items-end bg-purple-50 md:max-w-[1740px] mx-auto rounded-[20px] h-[70vh] md:h-[520px] w-auto md:w-[80vw]">
        {/* Text content */}
        <div className="xl:w-7/12 py-5 lg:py-16">
          <div className="mb-4 text-[#7D23E0] font-medium md:text-sm text-[12px] border border-[#D8B5FF] rounded-[20px] w-fit px-3 py-1 ">
            🌍 The Future of Live Learning Starts Here
          </div>
          <p className="text-[24px] 2xl:text-[45px] xl:text-[35px] md:text-[30px] sm:text-[25px] font-bold 2xl:leading-[65px] xl:leading-[50px] md:leading-[40px] leading-[30px] mb-6">
            Where Learning Goes <br className="" /> Live — With Top Educators
          </p>
          <p className="2xl:text-[22px] 2xl:block hidden text-[14px] text-[#868686] 2xl:leading-[34px] mb-6">
            Ostello connects you with the best educators across the world for
            interactive, live learning — so you never learn alone again.
          </p>
          <p className="2xl:text-[22px] block 2xl:hidden text-[14px] text-[#868686] 2xl:leading-[34px] mb-6">
            Ostello connects you with the best educators across the world for
            interactive, live learning — so you never learn alone again.
          </p>

          <button
            onClick={() => {
              router.push(
                "https://play.google.com/store/apps/details?id=com.ostello.mentors.mentorify",
              );
            }}
            className="bg-[#7D23E0] text-white md:px-16 px-10 rounded-[20px] py-3 "
          >
            Start Now
          </button>
        </div>

        {/* Image content */}
        <div className="lg:w-5/12 md:mt-[-50px] flex justify-center w-min-h-[420px]">
          <Image
            width={550}
            height={420}
            sizes="(max-width: 768px) 100vw, 550px"
            priority={true} // If the image isn't above the fold, set priority to false
            fetchPriority="high"
            placeholder="blur"
            blurDataURL={`${cdnHost}/path/to/low-res-image.webp`} // A very small, blurred placeholder image
            src={`${cdnHost}/banner1.webp`}
            alt="Ostello App Mockup"
            // Retaining z-index only
          />
        </div>
      </div>

      {/* CTA buttons
      <div className="container mx-auto px-6 text-center lg:text-left flex flex-col lg:flex-row items-center justify-center space-y-4 lg:space-y-0 lg:space-x-6">
        <button className="bg-[#7D23E0] text-white px-6 py-3 rounded-md shadow-lg hover:bg-purple-700 transition duration-200">
          Become a Tutor
        </button>
        <button className="bg-gray-100 text-gray-800 px-6 py-3 rounded-md shadow-lg hover:bg-gray-200 transition duration-200">
          Download Ostello App
        </button>
      </div> */}
    </section>
  );
}
