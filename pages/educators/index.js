import React from "react";
import EducatorsLanding from "../../components/pages/EducatorsLanding/EducatorsLanding";
import MetaHelmet from "../../components/MetaHelmet";
import metaImage from "../../assets/Pages/Educators/woman.jpeg";
const Educators = ({ meta }) => {
  return (
    <div>
      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
        images={metaImage.src}
      />
      <EducatorsLanding />
    </div>
  );
};

export default Educators;

export const getStaticProps = async () => {
  const meta = {
    title:
      "Teach Online with Ostello | India’s Fastest Growing Learning Platform",
    description:
      "Ostello helps educators teach online, connect with students, and grow their brand. Use AI tools, take live classes, and build your teaching brand easily.",
    link: "https://www.ostello.co.in/educators",
    keywords:
      "Educators, Institutes, Become an Educator, Partner with Ostello, Teach at Ostello, Online Teaching, Educational Partnerships, Institution Registration, Teach CUET, NEET, IIT-JEE, Institute Collaboration",
  };

  return {
    props: {
      meta,
    },
  };
};
