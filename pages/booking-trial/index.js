import React from "react";
import MetaHelmet from "../../components/MetaHelmet";
import BoosterSection from "components/pages/BookingTrial/BoosterSection";
import NavBar from "components/pages/HomeLanding/NavBar";
const BookingTrial = ({ meta }) => {
  return (
    <div>
      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
      />
      <div className="max-w-[1440px] mx-auto">
        <NavBar />
        <BoosterSection />
      </div>
    </div>
  );
};

export default BookingTrial;

export const getStaticProps = async () => {
  const meta = {
    title:
      "Teach Online with Ostello | India’s Fastest Growing Learning Platform",
    description:
      "Ostello helps BookingTrial teach online, connect with students, and grow their brand. Use AI tools, take live classes, and build your teaching brand easily.",
    link: "https://www.ostello.co.in/BookingTrial",
    keywords:
      "BookingTrial, Institutes, Become an Educator, Partner with Ostello, Teach at Ostello, Online Teaching, Educational Partnerships, Institution Registration, Teach CUET, NEET, IIT-JEE, Institute Collaboration",
  };

  return {
    props: {
      meta,
    },
  };
};
