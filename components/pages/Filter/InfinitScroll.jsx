import React from "react";
import { host } from "../../../utils/constant";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const InfinitScroll = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);

  const fetchData = async () => {
    try {
      const { data } = await axios.get(
        `${host}/institute?location=Laxmi Nagar&limit=10&skip=${page}`
      );
      setData((prevData) => [...prevData, ...data.message]);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // useEffect(() => {
  //   fetchData();
  // }, [page]);

  const handleScroll = () => {
    const { scrollTop, clientHeight, scrollHeight } = document.documentElement;
    if (scrollTop + clientHeight >= scrollHeight) {
      setPage((prevPage) => prevPage + 10);
    }
  };

  // useEffect(() => {
  //   fetchData();

  //   document.addEventListener("scroll", handleScroll);
  //   return () => {
  //     document.removeEventListener("scroll", handleScroll);
  //   };
  // }, [page]);

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
};

export default InfinitScroll;
