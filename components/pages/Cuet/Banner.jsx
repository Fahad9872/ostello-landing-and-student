import Image from "next/image";
import { useRouter } from "next/router";
import Carousel from "react-elastic-carousel";
import image1 from "../../../assets/Pages/Cuet/banner-1.webp";
import image2 from "../../../assets/Pages/Cuet/banner-2.webp";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useEffect } from "react";

export default function Banner() {
  const router = useRouter();

  // Remove elastic-carousel inner padding using direct DOM styling
  useEffect(() => {
    const container = document.querySelector(".rec-carousel");
    if (container) {
      container.style.margin = "0";
      container.style.padding = "0";
    }

    const inner = document.querySelector(".rec-slider-container");
    if (inner) {
      inner.style.margin = "0";
      inner.style.padding = "0";
    }

    const slider = document.querySelector(".rec-slider");
    if (slider) {
      slider.style.margin = "0";
      slider.style.padding = "0";
    }
  }, []);

  const customArrow = ({ type, onClick, isEdge }) => {
    const arrowColor = "#ffffff";
    const position =
      type === "PREV" ? "left-4 md:left-6" : "right-4 md:right-6";

    return (
      <button
        onClick={onClick}
        disabled={isEdge}
        className={`absolute top-1/2 -translate-y-1/2 ${position} z-10 p-3 rounded-full bg-black/40 hover:bg-black/70 transition disabled:opacity-30 ${
          isEdge ? "hidden" : "block"
        }`}
      >
        {type === "PREV" ? (
          <FaChevronLeft size={20} color={arrowColor} />
        ) : (
          <FaChevronRight size={20} color={arrowColor} />
        )}
      </button>
    );
  };

  return (
    <section className="relative text-gray-800 w-full overflow-hidden md:block hidden">
      <Carousel
        itemsToShow={1}
        renderArrow={customArrow}
        pagination={false}
        itemPadding={[0, 0]}
        enableAutoPlay
        autoPlaySpeed={5000}
        outerSpacing={0}
      >
        <div className="w-full">
          <Image
            width={1920}
            height={600}
            priority
            placeholder="blur"
            className="w-full h-[200px] md:h-full md:object-cover"
            src={image1}
            alt="Ostello App Mockup"
          />
        </div>
        <div className="w-full">
          <Image
            width={1920}
            height={600}
            priority
            placeholder="blur"
            className="w-full h-[200px] md:h-full md:object-cover"
            src={image2}
            alt="Ostello App Mockup"
          />
        </div>
      </Carousel>
    </section>
  );
}
