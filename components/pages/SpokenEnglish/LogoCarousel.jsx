import React from "react";
import Slider from "react-slick";

const LogoCarousel = () => {
  const logos = [
    "HCL",
    "COGNIZANT",
    "ICICI BANK",
    "INDIGO",
    "SAMSUNG",
    "ORACLE",
    "AMAZON",
    "TCS",
    "INFOSYS",
    "WIPRO",
    "MICROSOFT",
    "IBM",
  ];

  const settings = {
    dots: false,
    infinite: true, // This enables the seamless loop
    slidesToShow: 1, // We use variableWidth so this is just a fallback
    slidesToScroll: 1,
    autoplay: true,
    speed: 5000, // Adjust this for scroll speed (Higher = Slower)
    autoplaySpeed: 0, // Set to 0 for constant movement
    cssEase: "linear", // CRITICAL for the "Marquee" effect
    arrows: false,
    draggable: true, // Allows manual swapping/dragging
    swipeToSlide: true, // Better manual control
    variableWidth: true, // Important for different logo lengths
    pauseOnHover: false,
  };

  return (
    <div className="md:py-5 bg-white overflow-hidden select-none relative w-full">
      {/* HEADER SECTION */}
      <div className="text-center mb-4">
        <h3 className="text-slate-400 font-black uppercase text-[10px] tracking-[0.25em]">
          Our Students Work At India's Top Companies
        </h3>
      </div>

      {/* EDGE FADES (Consistent with your branding) */}
      <div className="absolute md:block hidden inset-y-0 left-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute md:block hidden inset-y-0 right-0 w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

      {/* THE SLIDER */}
      <div className="slick-marquee-container">
        <Slider {...settings}>
          {logos.map((logo, index) => (
            <div key={index} className="px-10 outline-none">
              <div className="flex items-center gap-10">
                <span className="text-slate-900 font-medium transition-colors duration-300 cursor-grab active:cursor-grabbing">
                  {logo}
                </span>
                <span className="text-slate-900 text-2xl font-black select-none">
                  •
                </span>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* COMPONENT-SPECIFIC CSS FOR SMOOTHNESS */}
      <style jsx global>{`
        /* Forces the slider to keep moving at a constant speed */
        .slick-marquee-container .slick-track {
          display: flex !important;
          align-items: center !important;
          transition-timing-function: linear !important;
          /* This prevents the "pause" between loops */
          will-change: transform;
        }

        /* Removes any default padding that might cause a "snap" */
        .slick-marquee-container .slick-slide {
          height: auto !important;
          float: none !important;
        }

        /* Smoothing the drag experience */
        .slick-list {
          cursor: grab;
        }
        .slick-list:active {
          cursor: grabbing;
        }
      `}</style>
    </div>
  );
};

export default LogoCarousel;
