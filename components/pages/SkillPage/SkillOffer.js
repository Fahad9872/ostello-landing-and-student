"use client";
import React, { useState } from "react";
import {
  BsArrowDownRight,
  BsBag,
  BsFillSunriseFill,
  BsGraphUp,
  BsSunrise,
} from "react-icons/bs";
import { TiHtml5 } from "react-icons/ti";
import { FiCamera } from "react-icons/fi";
import icon1 from "../../../assets/Pages/SkillPage/Icons/icons(1).svg";
import icon2 from "../../../assets/Pages/SkillPage/Icons/icons(2).svg";
import icon3 from "../../../assets/Pages/SkillPage/Icons/icons(3).svg";
import icon4 from "../../../assets/Pages/SkillPage/Icons/icons(4).svg";
import icon5 from "../../../assets/Pages/SkillPage/Icons/icons(5).svg";
import icon6 from "../../../assets/Pages/SkillPage/Icons/icons(6).svg";
import { FaBusinessTime } from "react-icons/fa";
import { host } from "../../../utils/constant";
import { setFilteredInstitutes } from "../../../redux/slices/SearchSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/router";

const data = [
  {
    id: 1,
    name: "Designing",
    img: <BsBag />,
  },
  {
    id: 2,
    name: "Animation and VFX",
    img: <FiCamera />,
  },
  {
    id: 3,
    name: "Digital Marketing",
    img: <TiHtml5 />,
  },
  {
    id: 4,
    name: "Spoken English",
    img: <BsFillSunriseFill />,
  },
  {
    id: 5,
    name: "Computer Science",
    img: <BsGraphUp />,
  },
  {
    id: 6,
    name: "Marketing",
    img: <FaBusinessTime />,
  },
  {
    id: 7,
    name: "Interview Skill Training",
    img: <BsGraphUp />,
  },
  {
    id: 8,
    name: "Public Speaking",
    img: <FiCamera />,
  },
  {
    id: 9,
    name: "Personality Development",
    img: <BsFillSunriseFill />,
  },
];

const SkillOffer = () => {
  const [count, setCount] = useState(6);
  const dispatch = useDispatch();
  const router = useRouter()
  const filterByCategory = async (cat) => {
    try {
      const query = JSON.stringify(cat);
      const { data } = await axios.get(
        `${host}/institute?approval=1&services=${query}&limit=50`
      );
      const sortInstitutes = data?.message;

      dispatch(setFilteredInstitutes(sortInstitutes));
    } catch (error) {
      toast.error(error.toString());
    }
  };

  return (
    <div className="p-5 sm:p-10 md:max-w-[1200px] mx-auto">
      <div>
        <p className="md:text-[45px] text-[25px] font-semibold text-center text-primary">
          Skill we offer
        </p>
      </div>
      <div className="grid xl:grid-cols-3 grid-cols-1 md-mx-auto gap-x-[50px] gap-y-[25px] my-10 md:px-[100px]">
        {data.slice(0, count).map((a, idx) => {
          return (
            <div
              key={idx}
              onClick={(e) => {
                e.preventDefault();
                const json = {
                  "Skill Based Courses": {
                    skills: [a?.name],
                  },
                };
                router.push("/form/skill")
                filterByCategory(json);
              }}
              className="border-[1px] border-[#000000] rounded-[10px] p-3 flex items-center justify-between cursor-pointer hover:bg-primary hover:text-white text-gray"
            >
              {/* <BsSunrise className="text-[20px] text-gray" /> */}
              <div className="flex items-center">
                {/* <div className="text-[25px] font-bold mr-2">{a.img}</div> */}

                <p className="text-[16px] font-semibold ">{a.name}</p>
              </div>
              <BsArrowDownRight className="rotate-180  text-[20px]" />
            </div>
          );
        })}
      </div>
      <div
        onClick={() => {
          if (count === 6) {
            setCount(9);
          }
          if (count === 9) {
            setCount(6);
          }
        }}
        className="text-center w-[200px] mx-auto mt-10  underline hover:text-primary cursor-pointer font-bold text-[18px]"
      >
        view {count === 9 ? "less" : "more"}...
      </div>
    </div>
  );
};

export default SkillOffer;
