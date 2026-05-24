import axios from "axios";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Footer from "../../../components/layout/Footer";
import LoadingSpinner from "../../../components/layout/LoadingSpinner";
import MetaHelmet from "../../../components/MetaHelmet";
import BlogPage from "../../../components/pages/Blogs/Blog/BlogPage";
import {
  getCurrentBlogSuccess,
  selectBlogs,
} from "../../../redux/slices/adminBlogSlice";
import { setUserLocation } from "../../../redux/slices/UserAnalytics";
import AuthorPhoto from "../../../utils/assets/images/logo.png";
import { host } from "../../../utils/constant";

import { toast } from "react-hot-toast";
import useScreenWidth from "../../../components/hooks/useScreenWidth";
// import Carousel from "react-elastic-carousel";
import dynamic from "next/dynamic";
// import Link from "next/link";
import LearnOstello from "../../../components/LearnOstello";

const OstelloFAQ = dynamic(
  () => {
    return import("../../../components/pages/HomeLanding/OstelloFAQ");
  },
  { ssr: false }
);
const InstituteCard = dynamic(
  () => {
    return import("../../../components/UI/InstituteCard");
  },
  { ssr: false }
);
const BlogCard = dynamic(
  () => {
    return import("../../../components/pages/Blogs/Blog/BlogCard");
  },
  { ssr: false }
);

export default function BlogDetails({ currentBlog }) {
  const { adminBlogs } = useSelector(selectBlogs);
  const dispatch = useDispatch();
  const [relatedBlog, setRelatedBlog] = useState([]);

  const router = useRouter();

  useEffect(() => {
    navigator.geolocation &&
      navigator.geolocation.getCurrentPosition(function (position) {
        dispatch(
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
        );
      });
  });

  const [singleBlog, setSingleBlog] = useState({});

  useEffect(() => {
    if (router.query.blogId) {
      const run = async () => {
        try {
          const { data } = await axios.get(
            `${host}/blog?slugurl=${router.query.blogId}`
          );
          dispatch(getCurrentBlogSuccess(data?.message));
          setSingleBlog(data?.message);
        } catch (err) {
          toast.error(err.message);
        }
      };
      run();
    }
  }, [router.query.blogId]);

  useEffect(() => {
    const run = async () => {
      try {
        const { data } = await axios.get(`${host}/blog`);
        setRelatedBlog(
          data?.message?.filter((e) => e.id !== router.query.blogId)
        );
      } catch (error) {
        console.error(error);
      }
    };

    run();
  }, [router.query.blogId]);

  const [institutes, setInstitutes] = useState([]);

  useEffect(() => {
    const run = async () => {
      try {
        const { data } = await axios.get(
          `${host}/institute${
            typeof window !== "undefined" &&
            window.localStorage.getItem("USER_TYPE") === "3"
              ? `?studentId=${
                  typeof window !== "undefined" &&
                  window.localStorage.getItem("OWNER_ID")
                }`
              : ""
          }`
        );
        if (data.message) {
          setInstitutes(data?.message);
        }
      } catch (error) {
        console.error(error.message);
      }
    };
    run();
  }, []);

  const breakPoints = [
    { width: 1, itemsToShow: 1 },
    { width: 550, itemsToShow: 3 },
    { width: 1200, itemsToShow: 3 },
  ];
  const { screenWidth } = useScreenWidth();

  const Tag = ({ type, children, className }) => {
    let red = ` text-[#FF0000]-600 bg-red-100 `;
    let green = ` text-green-600 bg-green-100 `;
    let blue = ` text-blue-600 bg-blue-100 `;

    return (
      <span
        className={` rounded-xl px-2 py-1 ${
          type == "red"
            ? red
            : type == "green"
            ? green
            : type == "blue"
            ? blue
            : null
        } ${className}`}
      >
        {children}
      </span>
    );
  };

  if (router.isFallback) {
    return <LoadingSpinner />;
  }

  return (
    <div className="md:max-w-[1350px] mx-auto">
      <MetaHelmet
        title={currentBlog?.title}
        description={currentBlog?.metadesc}
        link={currentBlog?.slugurl}
        images={currentBlog?.images?.url}
        isArticle={true}
        authorName="Ostello Admin"
        publishDate={currentBlog?.created_at?.split("T")[0]}
      />

      <BlogPage
        id={currentBlog?.id}
        category={currentBlog?.category}
        title={currentBlog?.title}
        images={currentBlog?.images}
        videos={currentBlog?.videos}
        alt="Blog Pic"
        description={currentBlog?.description}
        metaDesc={currentBlog?.metadesc}
        slugUrl={currentBlog?.slugurl}
        authorSrc={AuthorPhoto}
        authorAlt="author Pic"
        authorName="Ostello Admin "
        postDate={currentBlog?.created_at?.split("T")[0]}
        read={currentBlog?.readtime}
        views={currentBlog?.views || "0"}
        currentBlog={currentBlog}
      />

      {/* <Comments /> */}

      {/* <div className="md:max-w-[1400px] md:mx-auto md:py-10 px-1">
        <Carousel
          renderPagination={({ pages, activePage, onClick }) => {
            return (
              <div className="flex items-center space-x-2 mt-3 ">
                {pages?.map((page, i) => {
                  const isActivePage = activePage === page;
                  return (
                    <div
                      className={`cursor-pointer  h-2 rounded-md my-5 transition-all duration-500 ease-in-out ${isActivePage
                          ? "bg-primary md:w-28 w-16 "
                          : "bg-gray/20 md:w-6 w-2"
                        }`}
                      key={i}
                      onClick={() => onClick(page)}
                    // active={isActivePage}
                    />
                  );
                })}
              </div>
            );
          }}
          breakPoints={breakPoints}
          showArrows={false}
          // enableAutoPlay
          autoPlaySpeed={1000}
          pagination={
            screenWidth > 768 && institutes?.length > 3 ? true : false
          }
        >
          {institutes?.map((item, key) => (
            <div key={key} className="my-5">
              <InstituteCard {...item} key={key} />
            </div>
          ))}
        </Carousel>
      </div> */}

      {relatedBlog.length > 0 && (
        <>
          <div className="py-10">
            <h1 className="text-primary text-xl lg:text-4xl font-bold px-8 lg:px-20">
              Related blogs{" "}
              <span className="text-slate"> for you to read </span>
            </h1>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-10 px-8  lg:px-20 mb-20   ">
            {relatedBlog
              ?.filter((e) => e.id !== currentBlog?.id)
              ?.map((element, idx) => (
                <div
                  key={element?.id}
                  onClick={() => router.push(`/blogs/${element?.slugurl}`)}
                  className="cursor-pointer bg-white  rounded-lg overflow-hidden"
                >
                  <img
                    src={`https://cdn.ostello.co.in/${element?.images?.key}`}
                    className="w-full h-[180px] object-cover"
                    alt=""
                  />
                  <div className="md:py-6 p-2">
                    <p className="text-sm text-[#7F56D9] font-medium">
                      {element?.author?.length > 0
                        ? element?.author
                        : "Ostello"}{" "}
                      •{" "}
                      {(() => {
                        const timestamp = element?.timestamp;
                        if (!timestamp) return "N/A";
                        const date = new Date(timestamp);
                        const options = {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        };
                        return date
                          .toLocaleDateString("en-US", options)
                          .replace(",", "");
                      })()}
                    </p>
                    <h2 className="text-xl font-bold mt-2">{element?.title}</h2>
                    <p className="mt-4 text-sm text-gray-600">
                      {element?.metadesc?.slice(0, 150)}
                    </p>
                    {/* <div className=" space-x-2 mt-2">
                    <Tag type={"blue"}>Product</Tag>
                    <Tag type={"green"}>Tools</Tag>
                    <Tag type={"red"}>SaaS</Tag>
                  </div> */}
                    <div className="mt-2 flex space-x-2">
                      {element?.tags?.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 text-sm text-white bg-[#7F56D9] rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </>
      )}
      {/* {currentBlog?.faqs?.length > 0 ? (
        <OstelloFAQ usingFor={"blogFaq"} blogsFaq={currentBlog.faqs} />
      ) : (
        ""
      )} */}

      <div className="md:max-w-[1440px] mx-auto ">
        <LearnOstello />
        <Footer />
      </div>
    </div>
  );
}

export async function getServerSideProps({ params, res }) {
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=10, stale-while-revalidate=59"
  );
  const blog = params.blogId;
  const data = await axios.get(`${host}/blog?slugurl=${blog}`);
  const currentBlog = data.data.message;
  if (!blog) {
    return {
      notFound: true,
    };
  }
  // Pass post data to the page via props
  return { props: { currentBlog } };
}
