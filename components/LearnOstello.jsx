import Link from "next/link";
import React from "react";

const LearnOstello = () => {
  return (
    <div>
      <div className="md:max-w-[1440px] mx-auto ">
        <section className="py-12 md:px-6 px-4  bg-white md:flex  justify-center items-start">
          <div className="">
            <p className="text-[20px] sm:text-[32px] text-center font-semibold leading-[35px] text-[#181D27]">
              Ostello — Teach
              <span className="text-[#7D23E0]"> Smarter</span>, Grow
              <span className="text-[#7D23E0]"> Faster</span>
            </p>
            <p className="text-[#535862] text-[14px] text-center md:text-[20px] mt-2">
              Where passionate educators meet purpose-driven technology.
            </p>
          </div>

          {/* <div className=" mx-auto md:w-fit w-full gap-2 md:my-0 my-2 ">
            <p className="text-[24px] font-bold mb-2">
              Subscribe to newsletter
            </p>
            <div className="md:flex items-start gap-2 ">
              <div className="md:w-[500px] w-full">
                <input
                  type="email"
                  className="border border-gray/40 outline-none join p-2 rounded-md w-full  "
                  placeholder="Enter your email"
                />
                <p className="text-sm text-gray flex gap-1 md:my-0 my-1">
                  We care about your data in our{" "}
                  <Link legacyBehavior prefetch={false} href={"/privacy"}>
                    <p className="underline hover:text-primary">
                      privacy policy
                    </p>
                  </Link>{" "}
                </p>
              </div>

              <button className="px-4  py-2 rounded-md bg-primary hover:bg-white border border-primary hover:text-primary text-white duration-300 w-full md:w-fit">
                Subscribe
              </button>
            </div>
          </div> */}
        </section>
      </div>
    </div>
  );
};

export default LearnOstello;
