import React, { useState } from "react";
import womanSrc from "../../../assets/Pages/Educators/woman_transparent.png";
import { useRouter } from "next/router";

export default function HeroSection() {
  const router = useRouter();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Function to extract ID or use the direct embed link
  const videoId = "IPzg136m2jE";

  return (
    <section className="relative overflow-hidden md:max-w-[1440px] mx-auto bg-purple-50">
      <div className="mx-auto px-6 sm:px-10 lg:px-12 pt-14 md:pt-[70px] flex flex-col-reverse md:flex-row items-center md:items-stretch gap-8 relative">
        {/* LEFT: text content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center pb-10">
          <h1 className="text-[30px] md:text-[45px] font-extrabold leading-tight tracking-tight text-gray-900">
            <span className="block">Teach. Inspire. Earn.</span>
            <span className="block">Grow — with Ostello</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-gray-600">
            Join India’s fastest-growing AI-powered live learning platform where
            educators teach in real time, reach global students, and build their
            brand — all with zero setup cost. With Ostello, you can launch live
            courses, manage students, use AI tools for teaching, and grow your
            income effortlessly.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <button
              onClick={() => {
                router.push("https://institute.ostello.co.in/signup");
              }}
              className="inline-flex items-center px-6 py-3 rounded-md bg-[#ff8a42] hover:bg-[#ff7a1a] text-white font-semibold shadow-md transition-colors"
            >
              Apply Now
              <svg
                className="ml-3 -mr-1 h-5 w-5"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4 10h10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 6l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              onClick={() => setIsVideoOpen(true)}
              type="button"
              className="inline-flex items-center px-5 py-3 rounded-md border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50 transition-colors shadow-sm"
            >
              <svg
                className="w-5 h-5 mr-3 text-red-600"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path d="M10 8l6 4-6 4V8z" fill="currentColor" />
              </svg>
              Watch Demo
            </button>
          </div>

          <p className="my-6 text-sm text-gray-500 md:block hidden">
            1000+ Educators already growing their reach and income on Ostello
          </p>
        </div>

        {/* RIGHT: image */}
        <div className="w-full md:w-1/2 relative flex justify-center md:justify-end items-end">
          <div className="relative z-10 max-w-[350px] md:max-w-[520px] flex-shrink-0 md:absolute md:bottom-[-40px]">
            <img
              src={womanSrc.src}
              alt="Educator with laptop"
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* VIDEO POPUP MODAL */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute -top-12 right-0 md:-right-10 text-white hover:text-gray-300 transition-colors"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* YouTube Iframe */}
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Backdrop click to close */}
          <div
            className="absolute inset-0 -z-10"
            onClick={() => setIsVideoOpen(false)}
          ></div>
        </div>
      )}
    </section>
  );
}
