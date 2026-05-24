import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import Navbar from "../../components/pages/HomeLanding/Header/Navbar";
import Footer from "../../components/layout/Footer";

import { DownOutlined, UpOutlined } from "@ant-design/icons";
import CourseCard from "../../components/pages/Home/PopularCourses/CourseCard";
import toast from "react-hot-toast";
import { host } from "../../utils/constant";
import axios from "axios";

const OstelloSubscribe = dynamic(
  () => {
    return import("../../components/pages/HomeLanding/OstelloSubscribe");
  },
  { ssr: false }
);
const OstelloConnect = dynamic(
  () => {
    return import("../../components/pages/HomeLanding/OstelloConnect");
  },
  { ssr: false }
);

const CoursesAndInstitutes = dynamic(
  () => {
    return import("../../components/pages/Filter/CoursesAndInstitutes");
  },
  { ssr: false }
);

const RecommendedCourses = dynamic(
  () => {
    return import("../../components/pages/Filter/RecommendedCourses");
  },
  { ssr: false }
);
const LocationSearch = dynamic(
  () => {
    return import(
      "../../components/pages/HomeLanding/Header/SearchBar/LocationSearch"
    );
  },
  { ssr: false }
);
const Search = dynamic(
  () => {
    return import("../../components/pages/HomeLanding/Header/SearchBar/Search");
  },
  { ssr: false }
);
const Courses = () => {
  const [isViewMore, setIsViewMore] = useState(false);
  const [itemCount, setItemCount] = useState(15);

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const getCourses = async () => {
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem(
            "ACCESS_TOKEN"
          )}`,
        },
      };
      try {
        const { data } = await axios.get(`${host}/course?limit=50`, config);
        const newData = data?.message;

        setCourses(newData);
      } catch (error) {
        toast.error(error.toString());
      }
    };
    getCourses();
  }, []);



  return (
    <div>
      <main className="md:max-w-[1350px] mx-auto ">
        
        <div className="md:fixed md:top-0 md:z-50 md:bg-white md:max-w-[1350px] w-full mx-auto md:shadow md:rounded-xl">
          <Navbar />
          
        </div>
        <div className="md:mt-[50px]">
          <RecommendedCourses />
          <OstelloConnect />
          <div className="md:px-24 px-5 md:py-10 pb-5">
            <div className="grid xl:grid-cols-3 grid-cols-1 md-mx-auto gap-x-[50px] gap-y-[25px] my-10">
              {courses?.length > 0 &&
                courses.slice(9, itemCount).map((item, key) => <CourseCard {...item} key={key} />)}
            </div>

            <div
              onClick={() => {
                const itemHandler = () => {
                  if (!isViewMore) {
                    setItemCount(30);
                  } else {
                    setItemCount(12);
                  }
                };
                itemHandler();

                setIsViewMore(!isViewMore);
              }}
              className="text-xl text-primary flex items-center space-x-2 cursor-pointer justify-center"
            >
              <p>{isViewMore ? "View Less" : "View More"}</p>
              {isViewMore ? (
                <UpOutlined className="flex items-center text-sm" />
              ) : (
                <DownOutlined className="flex items-center text-sm" />
              )}
            </div>

            
          </div>
          <OstelloSubscribe />
          <Footer />
        </div>
      </main>
    </div>
  );
};

export default Courses;
