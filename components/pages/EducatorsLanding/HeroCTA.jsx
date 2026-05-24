import React from "react";

/**
 * HeroCTA_Tailwind_React.jsx
 * Single-file React component using TailwindCSS that recreates the provided design.
 * - Everything is center-aligned
 * - The green scribbles/marked lines are omitted (as requested)
 * - Responsive and accessible
 *
 * Usage:
 * 1. Ensure TailwindCSS is set up in your Next.js / React project.
 * 2. Copy this file into your project (e.g. components/HeroCTA.jsx) and import it where needed.
 */

export default function HeroCTA() {
  return (
    <section className="relative py-12 px-4 sm:px-6 lg:px-8">
      {/* background gradient + rounded container */}
      <div className="mx-auto max-w-6xl">
        {/* top thin hr like image */}
        <div className="mx-auto max-w-4xl">
          <div className="h-0.5 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full mb-6" />
        </div>

        <div className="relative bg-gradient-to-r from-[#12121B] via-[#1f1a34] to-[#211a3a] bg-opacity-80 rounded-2xl p-8 sm:p-10 lg:p-12 shadow-[0_8px_30px_rgba(6,7,34,0.6)]">
          {/* decorative star on the right */}
          <svg
            className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 w-16 h-16 opacity-60"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <path
              d="M50 2 L61 38 L98 38 L67 59 L78 96 L50 74 L22 96 L33 59 L2 38 L39 38 Z"
              fill="#E6F7FF"
              opacity="0.06"
            />
          </svg>

          <div className="text-center">
            <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight">
              Ready to Inspire the Next Generation? Join Ostello India’s
              Fastest-Growing Teaching Platform
            </h2>

            {/* <p className="mt-3 text-white/80 max-w-3xl mx-auto text-base sm:text-lg">
              Below apply teach now 👇
            </p> */}

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-md bg-orange-500 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                Apply to Teach Now
              </a>

              <a
                href="#"
                className="inline-flex items-center justify-center rounded-md border border-white/30 px-5 py-3 text-sm font-medium text-white/90 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/20"
              >
                Schedule Demo
              </a>
            </div>

            <p className="mt-6 text-white/60 text-sm">
              Teach. Grow. Earn. — No fees, no limits — just real growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
