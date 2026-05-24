import React, { useState } from "react";
import ReactPlayer from "react-player";
import { Modal, Box, useMediaQuery, IconButton } from "@mui/material";
import { FaPlayCircle } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useTheme } from "@mui/system";
import { makeStyles } from "@mui/styles";

const EnglishLearningSection = () => {
  const [selectedEducator, setSelectedEducator] = useState(null);
  const [play, setPlay] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const educators = [
    {
      name: "Educator 2",
      src: "https://cdn.ostello.co.in/bd6437d8-5f64-4f6a-a94b-adc097e5b4b6.11392e93-ae0d-4eb1-a05c-f8e611fae613.jpg",
      video:
        "https://cdn.ostello.co.in/bd6437d8-5f64-4f6a-a94b-adc097e5b4b6.ed202ac0-6e21-485f-8b13-2a2a71daefe7.mp4",
      description:
        "India’s top-rated English coach with 10+ years of experience.",
    },
    {
      name: "Educator 3",
      src: "https://cdn.ostello.co.in/589c9853-27ae-4057-9e7b-61ba0ca7248f.6d2c1205-077c-4c82-b936-362dbde81a0a.jpg",
      video:
        "https://cdn.ostello.co.in/589c9853-27ae-4057-9e7b-61ba0ca7248f.31b3ecd8-ed3e-4535-8dc5-c9a56915a273.mp4",
      description: "Helps learners master written and professional English.",
    },
    {
      name: "Educator 4",
      src: "https://cdn.ostello.co.in/f1cd3ae4-6749-425f-8dff-0f8d10896c8c.2a6e663a-2e26-4e6c-95fe-215552bb313d.jpeg",
      video:
        "https://cdn.ostello.co.in/f1cd3ae4-6749-425f-8dff-0f8d10896c8c.7f9bcde7-bf65-48d4-ac78-0364bf5383b0.mp4",
      description: "Helps learners master written and professional English.",
    },
  ];

  const handleEducatorClick = (educator) => {
    setSelectedEducator(educator);
    setPlay(educator.video);
  };

  const handleClose = () => {
    setSelectedEducator(null);
    setPlay(null);
  };

  const handleVideoStart = () => {
    console.log("Event: Watched English Intro Video");
    try {
      window.fbq("track", "Watched_English_Intro_Video", {
        contents: [
          { id: selectedEducator?.name || "unknown_educator", quantity: 1 },
        ],
        content_type: "educator_video",
      });
    } catch (error) {
      console.warn("⚠️ FB Pixel not available:", error);
    }
  };

  const modalStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    bgcolor: "background.paper",
    borderRadius: "8px",
    backgroundColor: "white",
    overflow: "hidden",
    width: isMobile ? "90%" : "50%",
  };

  const useStyle = makeStyles({
    modalBox: {
      [theme.breakpoints.down("sm")]: {
        width: "90%",
      },
    },
  });

  const { modalBox } = useStyle();

  return (
    <section className="flex flex-col items-center justify-center text-center bg-white md:py-14 py-5 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
        Learn English Live with{" "}
        <span className="text-primary">India’s Best Educators</span>
      </h1>

      <p className="text-gray-600 mt-3 max-w-md">
        Boost your spoken and written English — start your journey with live
        experts.
      </p>

      {/* Grid Layout */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10 w-full "
        style={{ placeItems: "center" }}
      >
        {educators.map((edu, idx) => (
          <div
            key={idx}
            // onClick={() => handleEducatorClick(edu)}
            className={`relative cursor-pointer group overflow-hidden rounded-xl shadow-md hover:scale-105 transition-transform 
            ${
              idx === 1
                ? " h-[220px]" // make middle one (Educator 2) bigger
                : "h-[160px]"
            }`}
          >
            <img
              src={edu.src}
              alt={edu.name}
              className="w-full h-full object-cover group-hover:opacity-70 transition-opacity"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all">
              {/* <FaPlayCircle className="text-white drop-shadow-lg" size={60} /> */}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal open={!!selectedEducator} onClose={handleClose}>
        <Box sx={modalStyle} className={modalBox}>
          <IconButton
            onClick={handleClose}
            sx={{ position: "absolute", top: 10, right: 10, color: "#333" }}
          >
            <IoMdClose size={24} />
          </IconButton>

          <ReactPlayer
            url={selectedEducator?.video}
            playing={play === selectedEducator?.video}
            controls
            onStart={handleVideoStart}
            width="100%"
          />
        </Box>
      </Modal>
    </section>
  );
};

export default EnglishLearningSection;
