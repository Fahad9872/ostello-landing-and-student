import { isEmpty } from "./utils";
let testMode;
export let INSTITUTE_ID;

export let ACCESS_TOKEN;
export let REFRESH_TOKEN;
export let OWNER_ID;
export let OWNER_PHONE;
export let Host_ORIGIN;

if (typeof window !== "undefined") {
  testMode = Number(window.sessionStorage.getItem("testMode")) || 0;

  INSTITUTE_ID = window.localStorage.getItem("INSTITUTE_ID");

  ACCESS_TOKEN = window.localStorage.getItem("ACCESS_TOKEN");

  OWNER_ID = window.localStorage.getItem("OWNER_ID");
  OWNER_PHONE = window.localStorage.getItem("OWNER_PHONE");
  REFRESH_TOKEN = window.localStorage.getItem("REFRESH_TOKEN");
  Host_ORIGIN = window.location.origin;
}
// export let host = "https://api2.ostello.co.in";
export let host = "https://dev42n01.ostello.co.in";
// export let webhost = "https://www.ostello.co.in";
// export let getStreamAPIKey = "23xersqfz4j9";
export let getStreamAPIKey = "qpzx7cjz8a3x"; //dev
// export let webhost = "https://dev42.ostello.co.in";
export let webhost = "http://localhost:3001";
// export let host =
//   "http://backend-dev-env.eba-yyrnzjmd.ap-south-1.elasticbeanstalk.com";
export const cdnHost = "https://cdn.ostello.co.in";

export const geo_api_url = (lat, lng) =>
  `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&sensor=false&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`;

// export const geo_api_search_url = (searchText) =>
//   `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${searchText}&region=in&key=AIzaSyAPGGk2CEkAAwFiLqO9oqKAkSizlxpciOI`
export const geo_api_search_url = (searchText) =>
  `https://maps.googleapis.com/maps/api/geocode/json?address=${searchText}&region=in&sensor=true&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`;

export const socketHost = "https://api.ostello.co.in/";

export const community_group_link =
  "https://chat.whatsapp.com/K2TxCrG5ySo4ryBufzBIqO";

export const AuthenticationHeaders = {
  "Access-Control-Allow-Origin": "*",
  Authorization: `Bearer ${ACCESS_TOKEN}}`,
};

export const LogOut = () => {
  typeof window !== "undefined" && window.localStorage.clear();
  typeof window !== "undefined" && window.location.replace("/");
};
export const cookieCreator = (cookieName, cookieValue, minutesToExpire) => {
  let date = new Date();
  date.setTime(date.getTime() + minutesToExpire * 1000);
  document.cookie =
    cookieName + " = " + cookieValue + "; expires = " + date.toGMTString();
};

export const getCookie = (name) => {
  let match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : "";
};

export const isAuthenticated = !isEmpty(ACCESS_TOKEN) && !isEmpty(OWNER_ID);

export const CourseDomains = [
  {
    domainName: "Academics",
    title: "Junior Secondary School (Class 6-10th)",
    classes: [
      {
        name: "Class 6",
        subjects: [
          "English",
          "Hindi",
          "Maths",
          "Science",
          "Social Studies",
          "Computer Science",
        ],
      },
      {
        name: "Class 7",
        subjects: [
          "English",
          "Hindi",
          "Maths",
          "Science",
          "Social Studies",
          "Computer Science",
        ],
      },
      {
        name: "Class 8",
        subjects: [
          "English",
          "Hindi",
          "Maths",
          "Science",
          "Social Studies",
          "Computer Science",
        ],
      },
      {
        name: "Class 9",
        subjects: [
          "English",
          "Hindi",
          "Maths",
          "Physics",
          "Chemistry",
          "Biology",
          "Social Studies",
          "Computer Science",
        ],
      },
      {
        name: "Class 10",
        subjects: [
          "English",
          "Hindi",
          "Maths",
          "Physics",
          "Chemistry",
          "Biology",
          "Social Studies",
          "Computer Science",
        ],
      },
    ],
  },
  {
    domainName: "Academics",
    title: "Senior Secondary School (Class 11-12th)",
    classes: ["Class 11", ""],
  },
  {
    domainName: "Competitive Exams",
    title: "Competitive Exams",
  },
  {
    domainName: "Skill Based Courses",
    title: "Skill Based Courses",
  },
  {
    domainName: "Graduation",
    title: "Graduation",
  },
];
