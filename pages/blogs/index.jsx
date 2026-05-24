import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Footer from "../../components/layout/Footer";
import MetaHelmet from "../../components/MetaHelmet";
import { BlogCategories } from "../../components/pages/Blogs/constants";
import { fetchAdminBlogs } from "../../redux/slices/adminBlogSlice";
import { setUserLocation } from "../../redux/slices/UserAnalytics";
import NavBar from "../../components/pages/HomeLanding/Header/Navbar";

import axios from "axios";
import { host } from "../../utils/constant";
import { useRouter } from "next/router";
import { Tabs } from "antd";
import content from "../../assets/Pages/Blog/Content.png";
import LearnOstello from "../../components/LearnOstello";
import DownloadOurApp from "../../components/Common/DownloadOuyApp";
const Blogs = ({ meta }) => {
  const dispatch = useDispatch();
  const [blogs, setBlogs] = useState([]);
  const [activeCategory, setActiveCategory] = useState(0);
  const [perPage, setPerPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  const Section = ({ children, className }) => (
    <section
      className={` space-y-2 mt-10 md:max-w-3xl md:mx-auto ${className}`}
    >
      {children}
    </section>
  );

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

  const LinkButton = ({ children, className, url, onClick, ...rest }) => {
    const router = useRouter();
    const handleClick = () => {
      if (url?.length) {
        router.push(url);
      }
    };

    return (
      <button
        onClick={() => {
          handleClick();
        }}
        className={`  border-2 border-gray/30 rounded-md  active:opacity-80 duration-300 transition-all p-2 h-8 flex items-center justify-center w-fit  ${className}`}
      >
        {children}
      </button>
    );
  };

  const { adminBlogs, loading, isDeleted, isAddedNewBlog } = useSelector(
    (state) => state.adminBlogs,
  );
  useEffect(() => {
    navigator.geolocation &&
      navigator.geolocation.getCurrentPosition(function (position) {
        dispatch(
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }),
        );
      });
  });

  useEffect(() => {
    dispatch(fetchAdminBlogs());
  }, []);

  const itemRender = (_, type, originalElement) => {
    // if (type === 'prev') {
    //   return <a>Previous</a>
    // }

    // if (type === 'next') {
    //   return <a>Next</a>
    // }

    // return (
    //   <div className='w-full flex items-center justify-between'>

    //   </div>
    // )

    if (type === "page") {
      return <button>{_}</button>;
    }
    return originalElement;
  };

  const router = useRouter();
  const [allBlogs, setAllBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get(`${host}/blog`);
        // const blogsList = [
        //   {
        //     id: "1",
        //     title: "From Struggles to Startup: My Journey to Building Ostello",
        //     slugurl: "my-journey-to-building-ostello",
        //     metadesc: "My Journey to Building Ostello",
        //     category: "founder",
        //     author: "Rajbir Singh",
        //     images: content.src,
        //     description:
        //       "I come from a middle-class family in Ranchi, Jharkhand, and like many people with big dreams, I always aspired to own a successful company. My entrepreneurial journey started early—way back in school. From Class 8 onward, I began working alongside my father, managing his small events and catering business. Watching my family struggle, I decided early on that I would one day change our circumstances and build something bigger",
        //   }, ...data?.message,
        // ];
        const blogsList = data?.message;
        setBlogs(blogsList);

        // Handle "View all" case (id: 0)
        if (activeCategory === 0) {
          setAllBlogs(blogsList);
          return;
        }

        // Find the active category title
        const activeCategoryTitle = BlogCategories.find(
          (category) => category.id === parseInt(activeCategory),
        )?.title?.toLowerCase();

        if (activeCategoryTitle) {
          // Filter blogs by category
          const filteredBlogs = blogsList?.filter((item) =>
            item.category?.toLowerCase().includes(activeCategoryTitle),
          );
          setAllBlogs(filteredBlogs);
        } else {
          setAllBlogs([]);
        }
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      }
    };

    fetchBlogs();
  }, [activeCategory, adminBlogs]);

  return (
    <div className=" ">
      <MetaHelmet
        title={meta.title}
        description={meta.description}
        link={meta.link}
        keywords={meta.keywords}
      />
      <div className=" md:max-w-[1350px] mx-auto">
        <NavBar />
      </div>

      <main className=" mb-5 md:max-w-[1350px] mx-auto">
        {/* Category selector */}
        <section className=" px-3">
          {/* Blogs Show =>  */}

          <div className=" ">
            <Tabs
              defaultActiveKey={activeCategory}
              className=""
              onChange={(e) => {
                setActiveCategory(parseInt(e));
              }}
            >
              {BlogCategories?.map((item, key) => (
                <>
                  <Tabs.TabPane key={item?.id} tab={item?.title}>
                    {/* <Segments className=" " options={subLocationsData} /> */}
                  </Tabs.TabPane>
                </>
              ))}
            </Tabs>
          </div>

          {allBlogs.length > 0 ? (
            <div className="md:grid grid-cols-3 gap-10 mt-10">
              {allBlogs?.map((element) => (
                <div
                  key={element?.id}
                  onClick={() => router.push(`/blogs/${element?.slugurl}`)}
                  className="cursor-pointer bg-white  rounded-lg overflow-hidden"
                >
                  <img
                    src={
                      element?.images?.url
                        ? `https://cdn.ostello.co.in/${element?.images?.key}`
                        : element?.images
                    }
                    className="w-full h-[180px]"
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
          ) : (
            <>
              <div className="flex items-center justify-center w-full">
                <p>No Blogs found !</p>
              </div>
            </>
          )}
        </section>
      </main>
      <div className="md:max-w-[1440px] mx-auto ">
        <DownloadOurApp />
        <LearnOstello />
        <Footer />
      </div>
    </div>
  );
};

export default Blogs;

export const getStaticProps = async () => {
  const meta = {
    title: "Ostello Blog | Study Tips, Exam Resources & Guides",
    description:
      "Access Ostello’s blog for expert exam tips, study guides, and learning resources. Stay ahead with valuable insights for CUET, NEET, IIT-JEE, CLAT, and more.",
    link: "https://www.ostello.co.in/blogs",
    keywords:
      "Blog, Study Guides, Exam Tips, Learning Resources, Exam Preparation Articles, Student Resources",
  };
  return {
    props: {
      meta,
    },
  };
};
