import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
const VideoCard = ({
  story,
  index,
  hoveredIndex,
  setHoveredIndex,
  playingIndex,
  setPlayingIndex,
}) => {
  const videoRef = useRef(null);
  const isHovered = hoveredIndex === index;
  const isPlaying = playingIndex === index;

  const [isActivated, setIsActivated] = useState(false);

  useEffect(() => {
    setIsActivated(true);
  }, []);

  useEffect(() => {
    if (videoRef.current && isActivated) {
      if (isHovered && !isPlaying) {
        videoRef.current.muted = true;
        videoRef.current
          .play()
          .catch((err) => console.log("Autoplay blocked", err));
      } else {
        videoRef.current.pause();
      }
    }
  }, [isHovered, isPlaying, isActivated]);

  return (
    <motion.div
      onMouseEnter={() => !isPlaying && setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      // Removed onClick from parent to avoid event bubbling issues
      className="relative h-[520px] bg-[#1a1a1a] rounded-[32px] overflow-hidden cursor-pointer border border-white/5 shadow-xl group"
    >
      {/* PREVIEW VIDEO LAYER */}
      <div
        className="absolute inset-0 z-0"
        onClick={() => setPlayingIndex(index)}
      >
        {isActivated ? (
          <video
            ref={videoRef}
            src={`${story.videoUrl}#t=0.1`}
            muted
            loop
            playsInline
            preload="metadata"
            className={`w-full h-full object-cover transition-all duration-700 ${
              isHovered || isPlaying
                ? "opacity-100 scale-110"
                : "opacity-50 scale-100"
            }`}
          />
        ) : (
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-2 border-white/5 animate-pulse" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      </div>

      <AnimatePresence>
        {isPlaying ? (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // High Z-index to ensure it covers everything
            className="absolute inset-0 z-[100] bg-black flex items-center justify-center"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPlayingIndex(null);
              }}
              className="absolute top-6 right-6 z-[110] p-3 bg-white/20 hover:bg-white/40 backdrop-blur-xl rounded-full text-white transition-all active:scale-90"
            >
              <X size={24} />
            </button>
            <video
              src={story.videoUrl}
              autoPlay
              controls
              playsInline
              className="w-full h-full object-contain"
              onEnded={() => setPlayingIndex(null)}
            />
          </motion.div>
        ) : (
          <motion.div
            key="ui"
            onClick={() => setPlayingIndex(index)}
            className="relative z-10 h-full w-full p-8 flex flex-col justify-end"
          >
            {/* Play Button overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                animate={{
                  scale: isHovered ? 1.1 : 1,
                  backgroundColor: isHovered
                    ? "#7f56d9"
                    : "rgba(255,255,255,0.15)",
                }}
                className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-md border border-white/10 transition-colors duration-300"
              >
                <Play className="text-white ml-1" fill="white" size={24} />
              </motion.div>
            </div>

            <div className="space-y-3 pointer-events-none">
              <div className="inline-block bg-[#7f56d9]/20 backdrop-blur-md border border-[#7f56d9]/30 px-3 py-1 rounded-lg text-[#7f56d9] text-[10px] font-black uppercase tracking-widest">
                {story.label}
              </div>
              <div>
                <h3 className="text-[15px] font-black text-white tracking-tight leading-tight">
                  {story.name}
                </h3>
                <p className="text-white/50 text-[10px] font-bold uppercase mt-1 tracking-tighter">
                  {story.role}
                </p>
              </div>
              <p className="text-white/80 font-medium italic text-[11px] leading-relaxed border-l-2 border-[#7f56d9] pl-3">
                "{story.quote}"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
const VideoStories = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [playingIndex, setPlayingIndex] = useState(null);

  const stories = [
    {
      name: "Somyaa Maheshwari",
      role: "Delhi University, Indore, Madhya Pradesh",
      quote:
        "In just a few sessions, my tone and accent improved a lot, changing the way I speak. Thank you, Ostello. Every English learner should try this.",
      label: "STUDENT",
      videoUrl:
        "https://cdn.ostello.co.in/b5352816-3496-44ca-8e61-4f025d157a6a.mp4",
    },
    {
      name: "Maitri Sharma ",
      role: "KIIT Bhubaneswar, Jaipur, Rajasthan",
      quote:
        "Finally, I made the right choice to learn through live 1-on-1 sessions with an educator. It boosted my confidence and improved my overall communication.",
      label: "STUDENT",
      videoUrl:
        "https://cdn.ostello.co.in/cc48d44c-99ae-4f1f-a96c-b25e752d49a1.mp4",
    },
    {
      name: "Neha Kohli",
      role: "Christ University, Bangalore, Karnataka",
      quote: "Every English learner should try this.",
      label: "STUDENT",
      videoUrl:
        "https://cdn.ostello.co.in/6cd0a010-304d-4226-b6f3-90920e3f661d.mp4",
    },
    {
      name: "Ashima Gandhi",
      role: "Cabin Crew, Indigo New Delhi, India",
      quote:
        "It’s tuff to understand and speak fluently with passenger onboard. I’ve been using Ostello to improve my tone & fluency with one of my favourite educator",
      label: "STUDENT",
      videoUrl:
        "https://cdn.ostello.co.in/43fc8215-0c80-4ec1-b48c-bcb90b2079f6.mp4",
    },
  ];

  return (
    <section className="py-10 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* --- HEADER --- */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-[2px] bg-[#7f56d9]"></div>
            <span className="text-[#7f56d9] font-black uppercase text-[10px] tracking-[0.2em]">
              Video Stories
            </span>
          </div>
          <h2 className="text-[35px] md:text-[45px] font-black leading-[1] text-slate-900 tracking-tighter">
            Hear it from <span className="text-[#7f56d9]">them,</span> <br />
            <span className="text-slate-300">not from us.</span>
          </h2>
          <p className="text-slate-400 md:mt-8 mt-4 max-w-lg font-medium text-[18px] leading-relaxed">
            Real students. Real results. No scripts — just their honest Ostello
            journey.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-4 gap-6">
          {stories.map((story, index) => (
            <div
              key={index}
              className={`${index >= 2 ? "hidden sm:block" : "block"}`}
            >
              <VideoCard
                story={story}
                index={index}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
                playingIndex={playingIndex}
                setPlayingIndex={setPlayingIndex}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoStories;
