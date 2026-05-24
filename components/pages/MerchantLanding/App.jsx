import { PlayCircleFilled } from "@ant-design/icons";
import React, { useState } from "react";
import ReactPlayer from "react-player";
import Carousel from "react-elastic-carousel";
import useScreenWidth from "../../hooks/useScreenWidth";
import AppImage from "../../../assets/Pages/MerchantLanding/Rectangle 5.svg";
import thumbnail from "../../../assets/Pages/MerchantLanding/app_thumbnail.png";
import Image from "next/image";

const App = () => {
  const contents = [
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
    "https://youtu.be/syO7guvjtcg",
  ];
  const { screenWidth } = useScreenWidth();
  const [playingIndex, setPlayingIndex] = useState(null); // Track the currently playing video index
  const [activePage, setActivePage] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);

  // Function to handle play event
  const handlePlay = (index) => {
    setPlayingIndex(index); // Set the currently playing video index
  };

  // Function to handle page change
  const handlePageChange = (pageIndex) => {
    setActivePage(pageIndex);
    setPlayingIndex(null); // Pause all videos on page change
  };

  return (
    <div className="grid md:grid-cols-2  py-10  items-center bg-[#F9F4FF]">
      <div className="px-10 player-wrapper md:h-[380px] h-[220px]">
        <ReactPlayer
          className={`react-player  `}
          width="100%"
          height="100%"
          light={thumbnail.src}
          playing={isPlaying} // Play only the active video
          url="/assets/Videos/ostello.MP4" // Path to video in the public folder
          controls
          onClickPreview={() => setIsPlaying(true)}
          config={{
            attributes: {
              style: {
                width: "100%",
                height: "100%",
                objectFit: "cover", // Ensures thumbnail fills container
              },
            },
          }}
        />
      </div>

      <div className="p-2 md:text-left text-center">
        <p className="md:text-[36px] text-[23px] text-[#3E2657] font-semibold md:w-[80%]">
          See The <span className="text-[#7D23E0] font-semibold">Branded</span>
        </p>
        <p className="md:text-[34px] text-[24px]  text-[#3E2657]">
          App In <span className="text-[#7D23E0]">Action!</span>
        </p>
        <p className="md:text-[18px] text-[14px] text-[#666666] md:w-[70%] mt-4 md:leading-8 leading-[25px]">
          Check out the interactive demo of the Branded App and
          explore its features!
        </p>

        {/* <div className="md:w-[80%]">
          <button className="bg-[#7D23E0] text-white py-2 px-10 mt-4 font-medium rounded-[35px] ">
            SEE DEMO
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default App;
