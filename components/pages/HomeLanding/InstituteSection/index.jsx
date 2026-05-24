import { Tabs } from "antd";
import axios from "axios";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFields, setSearch } from "../../../../redux/slices/courseSlice";
import {
  setClass,
  setLocationQuery,
} from "../../../../redux/slices/SearchSlice";
import { host } from "../../../../utils/constant";
import dynamic from "next/dynamic";
import { DownOutlined, UpOutlined } from "@ant-design/icons";
import useScreenWidth from "../../../hooks/useScreenWidth";
import useGeoLocation from "../../../hooks/useGeoLocation";
import {
  addLocationData,
  authSelector,
} from "../../../../redux/slices/authSlice";

import InstituteCard from "../../../UI/InstituteCard";

const Segments = dynamic(
  () => {
    return import("./Segments");
  },
  { ssr: false }
);

export default function InstituteSection({ time }) {
  const [location, setLocation] = useState({});
  const [activeTab, setActiveTab] = useState("");
  const [topLocationData, setTopLocationData] = useState();
  const dispatch = useDispatch();
  const getLocation = useGeoLocation();

  const { locationData, userData } = useSelector(authSelector);

  useEffect(() => {
    if (getLocation?.loaded === true) {
      dispatch(addLocationData(getLocation));
    }
  }, [getLocation, locationData, dispatch]);

  // console.log(
  //   locationData,
  //   JSON.parse(sessionStorage.getItem("location")),
  //   getLocation
  // );
  const [liveLocation, setLiveLocation] = useState({});
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!locationData?.error?.message) {
      setLiveLocation(
        JSON.parse(sessionStorage.getItem("location")) || locationData || {}
      );
    } else {
      setLiveLocation({});
    }
  }, [locationData]);

  console.log(liveLocation, locationData);

  useEffect(() => {
    if (liveLocation?.loaded) {
      setUrl(
        `${host}/institute/recommendations?coordinates={"latitude":"${
          liveLocation?.coordinates?.lat
        }","longitude":"${
          liveLocation?.coordinates?.lng
        }","distance":30000000}&strictlySortedByDistance=true${
          typeof window !== "undefined" &&
          window.localStorage.getItem("USER_TYPE") === "3"
            ? `&studentId=${
                typeof window !== "undefined" &&
                window.localStorage.getItem("OWNER_ID")
              }`
            : ""
        }`
      );
      setActiveTab("");
    } else {
      setUrl(
        `${host}/institute?approval=1${
          typeof window !== "undefined" &&
          window.localStorage.getItem("USER_TYPE") === "3"
            ? `&studentId=${
                typeof window !== "undefined" &&
                window.localStorage.getItem("OWNER_ID")
              }`
            : ""
        }`
      );
      setActiveTab("");
    }
  }, [liveLocation]);

  const [state, setState] = useState(location?.region_name || "Delhi");

  useEffect(() => {
    if (
      location?.region_name === "Delhi" ||
      location?.region_name === "Uttar Pradesh" ||
      location?.region_name === "Jharkhand" ||
      location?.region_name === "Haryana"
    ) {
      setState(location?.region_name);
    }
  }, [location?.region_name]);
  const router = useRouter();

  const { screenWidth } = useScreenWidth();
  const [subLocationsData, setSubLocationsData] = useState([]);
  const [isViewMore, setIsViewMore] = useState(false);
  const [itemCount, setItemCount] = useState(screenWidth > 768 ? 20 : 7);
  const [subLocationCount, setSubLocationCount] = useState(0);

  useEffect(() => {
    if (screenWidth > 768) {
      setItemCount(20);
    } else {
      setItemCount(7);
    }
  }, [screenWidth]);

  useEffect(() => {
    if (state) {
      try {
        axios
          .get(`${host}/locations?city=${activeTab}&limit=${itemCount}`, {
            cache: "no-store",
          })
          .then(function (response) {
            setSubLocationsData(response.data.message);
            setSubLocationCount(response.data.count);
          });
      } catch (err) {}
    }
  }, [dispatch, state, activeTab, itemCount]);

  const [locationWay, setLocationWay] = useState();

  const [ipAddress, setIpAddress] = useState("");

  useEffect(() => {
    axios
      .get("/api/ip")
      .then((response) => {
        setIpAddress(response.data.ip);
      })
      .catch((error) => {});
  }, []);

  useEffect(() => {
    if (ipAddress) {
      axios
        .get(
          `https://api.apilayer.com/ip_to_location/${ipAddress}`,
          { cache: "no-store" },
          {
            headers: {
              apikey: "GJ7onKIHLk9jXHSiUaC6zD6lhzQd8JGz",
            },
          }
        )
        .then((response) => {
          setLocation(response.data);
          if (
            response.data?.region_name === "Delhi" ||
            response.data?.region_name === "Uttar Pradesh" ||
            response.data?.region_name === "Jharkhand" ||
            response.data?.region_name === "Haryana"
          ) {
            setState(response.data?.region_name);
          }
        })
        .catch((error) => {});
    }
  }, [ipAddress]);

  const getFilterInstitutes = async (place) => {
    if (url.length) {
      await axios
        .get(`${url}&location=${place}&limit=6`, {
          cache: "no-store",
        })
        .then(function (response) {
          setLocationWay(response.data.message);
        })
        .catch((err) => {
          // console.error(err);
        });
    }
  };

  console.log(locationWay);

  const [locations, setLocations] = useState([]);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    const run = async () => {
      await axios
        .get(`${host}/locations/city?state=${state}&limit=50`)
        .then(function (response) {
          setLocations(response?.data?.cities);
          let uniqueIds = [];

          response?.data?.cities.forEach((element) => {
            uniqueIds.push(...element.city);
          });

          setCities(uniqueIds);
        })
        .catch((err) => {
          console.log(err.message);
        });
    };

    run();
  }, [state, url]);

  useEffect(() => {
    if (locations && !activeTab) {
      const data = locations?.filter((a) => a.state === state)[0]?.city[0];
      if (url && !activeTab) {
        getFilterInstitutes(data);
        setActiveTab(data);
      }
      if (data && !activeTab) {
        setActiveTab(data);
        getFilterInstitutes(data);
        if (!activeTab) {
          setActiveTab(data);
          getFilterInstitutes(data);
        }
      }
    }
  }, [locations, state, activeTab, url, url.length]);

  const [data, setData] = useState([]);

  useEffect(() => {
    const run = async () => {
      await axios
        .get(`${host}/institute?name=tri`, {
          cache: "no-store",
        })
        .then(function (response) {
          setData(response?.data?.message);
        });
    };

    run();
  }, []);

  return (
    <section className="container mx-auto ">
      <div className=" text-center my-10 space-y-5 ">
        <h1 className=" leading-none font-bold text-xl lg:text-5xl  px-5 lg:px-10 ">
          Top Locations in India
        </h1>
        <p className="lg:text-lg  px-3 lg:px-10 ">
          Choose from the best and the most suitable locations near you.
        </p>

        <div className="bg-[#F1F1F1] border border-[#DADADA] rounded-[50px] w-fit md:p-3 p-1 mx-auto flex justify-between  px-1 lg:px-3 ">
          <button
            onClick={() => {
              setState("Uttar Pradesh");

              setActiveTab(
                locations?.filter((a) => a.state === "Uttar Pradesh")[0]
                  ?.city[0]
              );
              getFilterInstitutes(
                locations?.filter((a) => a.state === "Uttar Pradesh")[0]
                  ?.city[0]
              );
            }}
            className={`  py-2 md:text-lg   ${
              state === "Uttar Pradesh"
                ? "bg-[#7D23E0] text-white font-semibold md:px-6 px-2 mx-1"
                : "text-[#454C5C] md:px-3 px-1"
            } rounded-[50px] hover:scale-105 duration-200 text-xs whitespace-nowrap`}
          >
            Uttar Pradesh
          </button>
          <div className=" border-r-2 border-black "></div>
          <button
            onClick={() => {
              setState("Delhi");
              setActiveTab(
                locations?.filter((a) => a.state === "Delhi")[0]?.city[0]
              );
              getFilterInstitutes(
                locations?.filter((a) => a.state === "Delhi")[0]?.city[0]
              );
            }}
            className={`  py-2 md:text-lg mx-1 ${
              state === "Delhi"
                ? "bg-[#7D23E0] text-white font-semibold md:px-6 px-2 mx-1"
                : "text-[#454C5C] md:px-3 px-1"
            } rounded-[50px] hover:scale-105 duration-200 text-xs whitespace-nowrap`}
          >
            Delhi
          </button>
          <div className=" border-r-2 border-black "></div>
          <button
            onClick={() => {
              setState("Haryana");
              setActiveTab(
                locations?.filter((a) => a.state === "Haryana")[0]?.city[0]
              );
              getFilterInstitutes(
                locations?.filter((a) => a.state === "Haryana")[0]?.city[0]
              );
            }}
            className={`  py-2 md:text-lg mx-1 ${
              state === "Haryana"
                ? "bg-[#7D23E0] text-white font-semibold md:px-6 px-2 mx-1"
                : "text-[#454C5C] md:px-3 px-1"
            }    rounded-[50px] hover:scale-105 duration-200 text-xs whitespace-nowrap`}
          >
            Haryana
          </button>
          <div className=" border-r-2 border-black "></div>
          <button
            onClick={() => {
              setState("Jharkhand");
              setActiveTab(
                locations?.filter((a) => a.state === "Jharkhand")[0]?.city[0]
              );
              getFilterInstitutes(
                locations?.filter((a) => a.state === "Jharkhand")[0]?.city[0]
              );
            }}
            className={`  py-2 md:text-lg mx-1 ${
              state === "Jharkhand"
                ? "bg-[#7D23E0] text-white font-semibold md:px-6 px-2 mx-1"
                : "text-[#454C5C] md:px-3 px-1"
            }    rounded-[50px] hover:scale-105 duration-200 text-xs whitespace-nowrap`}
          >
            Jharkhand
          </button>
        </div>
      </div>

      <div className=" px-3 lg:px-10 ">
        <Tabs
          centered
          defaultActiveKey={activeTab}
          className="max-w-5xl mx-auto"
          onChange={(e) => {
            getFilterInstitutes(e);
            setActiveTab(e);
          }}
        >
          {cities.map((item, key) => (
            <>
              <Tabs.TabPane key={item} tab={item}>
                <Segments className=" " options={subLocationsData} />
              </Tabs.TabPane>
            </>
          ))}
        </Tabs>

        {subLocationCount > 20 ? (
          <div
            onClick={() => {
              const itemHandler = () => {
                if (!isViewMore) {
                  setItemCount(screenWidth > 768 ? 40 : 14);
                } else {
                  setItemCount(screenWidth > 768 ? 20 : 7);
                }
              };
              itemHandler();
              setIsViewMore(!isViewMore);
            }}
            className="text-md bg-black w-[120px] rounded-md mx-auto my-2 text-white p-2 flex items-center space-x-2 cursor-pointer justify-center"
          >
            <p>{isViewMore ? "View Less" : "View More"}</p>
            {isViewMore ? (
              <UpOutlined className="flex items-center text-xs" />
            ) : (
              <DownOutlined className="flex items-center text-xs" />
            )}
          </div>
        ) : (
          ""
        )}

        <div className=" mt-10 mx-auto  grid lg:grid-cols-2 xl:grid-cols-3 grid-cols-1 gap-[60px] ">
          {locationWay?.map((item, key) => (
            <InstituteCard {...item} key={key} />
          ))}
        </div>
        <div className="flex justify-center my-10">
          <button
            onClick={() => {
              dispatch(setFields(""));
              dispatch(setClass([]));
              dispatch(setLocationQuery(state));
              dispatch(
                setSearch({
                  type: "institute",
                  name: "",
                })
              );
              router.push(
                `/search/${state?.toLowerCase()?.replace(/ /g, "-")}`
              );
            }}
            className=" px-6 py-2 md:text-lg  bg-black text-white rounded-md hover:scale-105 duration-200 "
          >
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
}

export async function getServerSideProps({ req, res }) {
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=10, stale-while-revalidate=59"
  );

  return {
    props: {
      time: new Date().toISOString(),
    },
  };
}
