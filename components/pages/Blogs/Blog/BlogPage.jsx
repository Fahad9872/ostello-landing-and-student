import React, { useEffect } from "react";
import { useCopyToClipboard } from "react-use";
import { useRouter } from "next/router";
import axios from "axios";
import dynamic from "next/dynamic";
import { HiChevronRight } from "react-icons/hi";
import useScreenWidth from "../../../hooks/useScreenWidth";
import NavBar from "../../HomeLanding/Header/Navbar";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

const Section = ({ children, className }) => (
  <section className={`space-y-4 mt-8 ${className}`}>{children}</section>
);
const Title = ({ children }) => (
  <h1 className="font-bold text-3xl md:text-4xl leading-tight text-gray-900">
    {children}
  </h1>
);
const Paragraph = ({ children, className }) => (
  <p
    className={`text-gray-700 text-lg md:text-xl leading-relaxed ${className}`}
  >
    {children}
  </p>
);
const Image = ({ src, alt }) => (
  <div className="w-full flex justify-center">
    <img
      className="max-w-3xl w-full rounded-lg shadow-lg"
      src={src}
      alt={alt}
    />
  </div>
);
const Quote = ({ caption, text }) => (
  <blockquote className="border-l-4 border-gray-500 pl-4 italic text-lg text-gray-800">
    "{text}"{" "}
    <span className="block mt-2 text-sm text-gray-600">— {caption}</span>
  </blockquote>
);
const Divider = () => (
  <hr className="border-t border-gray-300 w-full max-w-3xl mx-auto my-8" />
);

export default function BlogPage({
  id,
  title,
  images,
  videos,
  description,
  metaDesc,
  postDate,
}) {
  const [state, copyToClipboard] = useCopyToClipboard();
  const { screenWidth } = useScreenWidth();
  const router = useRouter();

  const formatDate = (dateString) => {
    const date = new Date(dateString?.trim());
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  useEffect(() => {
    const patchViews = async () => {
      try {
        await axios.patch(`/api/blog/views`, { id });
      } catch (err) {}
    };
    patchViews();
  }, [id]);

  return (
    <main>
      <NavBar />
      <div className="  md:max-w-[1350px]  mx-auto px-6 md:px-10 py-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center text-gray-500 text-sm">
          <span
            className="cursor-pointer hover:underline"
            onClick={() => router.push("/")}
          >
            Home
          </span>
          <HiChevronRight className="mx-2 text-gray-400" />
          <span
            className="cursor-pointer hover:underline"
            onClick={() => router.push("/blogs")}
          >
            Blogs
          </span>
          <HiChevronRight className="mx-2 text-gray-400" />
          <span className="text-gray-900 font-semibold md:block hidden">
            {title}
          </span>
        </nav>

        <div className="  md:max-w-4xl  mx-auto px-2 md:px-10 py-10">
          {/* Title & Meta */}
          <Section className="md:pb-10">
            <Title>{title}</Title>
            <Paragraph className="text-gray-400 text-sm">
              Published on{" "}
              <span className="text-base">{formatDate(postDate)} </span>{" "}
            </Paragraph>
            <Paragraph className="text-gray-800 font-light">
              {metaDesc}
            </Paragraph>
          </Section>

          {/* Cover Image */}
          {images && <Image src={images?.url || images[0]?.url} alt={title} />}
          <Divider />

          {/* Video */}
          {videos?.length > 0 && (
            <div className="w-full flex justify-center my-6">
              <ReactPlayer
                controls
                width="100%"
                height={screenWidth > 768 ? "500px" : "350px"}
                url={videos[0]?.url}
              />
            </div>
          )}

          {/* Content */}
          <Section>
            <div
              className="text-lg text-gray-800 leading-relaxed rich-text"
              dangerouslySetInnerHTML={{ __html: description }}
            />{" "}
          </Section>
        </div>
      </div>
    </main>
  );
}
