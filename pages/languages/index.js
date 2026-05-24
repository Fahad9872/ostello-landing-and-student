import React from "react";
import { motion } from "framer-motion";

// Components
import NavBar from "../../components/pages/HomeLanding/Header/Navbar";
import MetaHelmet from "../../components/MetaHelmet";
import Footer from "../../components/layout/Footer";

export const getStaticProps = async () => {
  const meta = {
    title: "Languages | Ostello",
    description:
      "Learn languages through real human conversations. A new way to achieve fluency is coming soon.",
    link: "https://www.ostello.co.in/languages",
    keywords:
      "learn languages, spoken english, fluency, tutors, language learning, ostello",
  };
  return { props: { meta } };
};

export default function ComingSoon({ meta }) {
  return (
    <div className=" bg-white text-slate-900 font-sans flex flex-col justify-between md:max-w-[1440px] mx-auto">
      <MetaHelmet {...meta} />

      {/* NAVBAR */}
      <NavBar />

      {/* MAIN */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-10">
        {/* Tag */}
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="px-4 py-1.5 rounded-full bg-purple-50 text-[#7047eb] text-xs font-bold tracking-[0.2em] uppercase mb-6"
        >
          Languages • Coming Soon
        </motion.span>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[40px] md:text-[68px] font-black leading-[0.95] tracking-tight max-w-4xl"
        >
          Speak fluently.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7047eb] to-[#4f46e5]">
            Learn naturally.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 text-[16px] md:text-[20px] mt-6 max-w-xl"
        >
          Real conversations with native mentors. No gimmicks, no apps — just a
          faster, more human way to master any language.
        </motion.p>

        {/* Languages Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 mt-14 text-slate-400 text-sm font-bold tracking-wide uppercase"
        >
          <span>English</span>
          <span>Spanish</span>
          <span>French</span>
          <span>German</span>
          <span>Japanese</span>
          <span>Korean</span>
        </motion.div>

        {/* Divider Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="h-[2px] bg-gradient-to-r from-transparent via-slate-300 to-transparent mt-16"
        />

        {/* Small Footer Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-slate-400 text-xs mt-6 tracking-wide"
        >
          Launching soon • Built for real fluency
        </motion.p>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
