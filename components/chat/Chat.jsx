import axios from "axios";
import React, { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { AiOutlineSend } from "react-icons/ai";
import { authSelector } from "../../redux/slices/authSlice";
import { useSelector } from "react-redux";
import { host } from "../../utils/constant";
import { capitalize } from "../../utils/utils";
import logo from "../../assets/logo.svg";

const Chat = () => {
  const [chatData, setChatData] = useState([]);

  const { userData, isAuthenticated, authModalState } =
    useSelector(authSelector);
  const [reFetch, setRefetch] = useState(false);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const run = async () => {
      if (userData?.id) {
        try {
          const res = await axios.get(`${host}/chat?roomid=${userData?.id}`);
          setChatData(res?.data?.message?.history);
 
          setRefetch(false);
          setLoader(false);
          setText("");
        } catch (err) {
          toast.error(err.message);
        }
      }
    };
    run();
  }, [userData.id, reFetch]);

  const [text, setText] = useState("");
  const [recentText, setRecentText] = useState("");
  const [result, setResult] = useState("");
  const chatHandle = () => {
   
    setLoader(true);
    setRecentText(text);
    setText("");
    try {
      axios
        .post(`https://ai.ostello.co.in/completions/chat`, {
          roomid: userData?.id,
          prompt: text,
        })
        .then(function (response) {
          setResult(response.data);
          setRefetch(true);
        });
    } catch (err) {}
  };

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [reFetch, chatData, loader]);



  const [hide, setHide] = useState();

  function getDurationFromDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;

    const threeMinute = 60 * 3000;
    const minute = 60 * 1000;
    const hour = 60 * minute;
    const day = 24 * hour;
    const month = 30 * day;
    const year = 365 * day;

    if (diff < minute) {
      return "just now";
    }

    if (diff < minute) {
      return "just now";
    } else if (diff < hour) {
      const minutes = Math.floor(diff / minute);
      return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    } else if (diff < day) {
      const hours = Math.floor(diff / hour);
      return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    } else if (diff < month) {
      const days = Math.floor(diff / day);
      return `${days} day${days > 1 ? "s" : ""} ago`;
    } else if (diff < year) {
      const months = Math.floor(diff / month);
      return `${months} month${months > 1 ? "s" : ""} ago`;
    } else {
      const years = Math.floor(diff / year);
      return `${years} year${years > 1 ? "s" : ""} ago`;
    }
  }

  function shouldShowImageWithTimeConstraint(currentObj, previousObj) {
    const timeDiff = currentObj?.time - previousObj?.time;
    const timeDiffMinutes = timeDiff / (1000 * 60);

    return timeDiffMinutes >= 2;
  }

  return (
    <div className="flex flex-col items-center justify-center  min-h-screen bg-gray-100 text-gray-800 md:p-10 p-2 md:mb-0 mb-10">
      <div className="flex flex-col flex-grow w-full max-w-xl bg-white md:shadow-xl rounded-lg overflow-hidden ">
        <div className="flex flex-col  flex-grow h-0 p-5 overflow-auto">
          {chatData
           ?.filter((a) => a.role !== "system")
            ?.map((chat, idx, arr) => {
              return (
                <>
                  {chat?.content?.length ? (
                    <div
                      key={idx}
                      className={`flex   w-full mt-2 space-x-3 max-w-xs ${
                        chat.role === "user" ? "ml-auto justify-end" : ""
                      }`}
                    >
                      {chat.role === "user" ? (
                        <div>
                          {userData?.avatar?.url ? (
                            <img
                              src={`https://cdn.ostello.co.in/${userData?.avatar?.key}`}
                              className="mx-auto h-8 w-8 cursor-pointer"
                              style={{
                                // height: "200px",
                                // width: "200px",
                                borderRadius: "50%",
                              }}
                              alt=""
                            />
                          ) : (
                            <div className="bg-primary h-8 w-8 rounded-full flex items-center justify-center p-3 text-white cursor-pointer ">
                              {userData?.name?.slice(0, 1).toUpperCase()}
                            </div>
                          )}
                        </div>
                      ) : (
                        <img
                          src={logo.src}
                          className="mx-auto h-8 w-8 cursor-pointer"
                          style={{
                            // height: "200px",
                            // width: "200px",
                            borderRadius: "50%",
                          }}
                          alt=""
                        />
                      )}
                      <div className="bg-[#EDF4FE] relative md:min-w-[300px] p-3 rounded-l-lg rounded-br-lg">
                        <p className="text-[#1F439A] font-semibold">
                          {chat?.role === "user"
                            ? capitalize(userData?.name)
                            : "Ostello"}
                        </p>
                        <p className="text-sm mb-3">{chat?.content}</p>

                        <small className="text-right md:block hidden absolute right-2 bottom-2 text-[10px] ">
                          {getDurationFromDate(chat?.date)}
                        </small>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </>
              );
            })}

          <div ref={messagesEndRef} />

          {loader ? (
            <div
              className={`flex  w-full mt-2 space-x-3 max-w-xs ml-auto justify-end
              `}
            >
              <div>
                {userData?.avatar?.url ? (
                  <img
                    src={`https://cdn.ostello.co.in/${userData?.avatar?.key}`}
                    className="mx-auto h-8 w-8 cursor-pointer"
                    style={{
                      // height: "200px",
                      // width: "200px",
                      borderRadius: "50%",
                    }}
                    alt=""
                  />
                ) : (
                  <div className="bg-primary h-8 w-8 rounded-full flex items-center justify-center p-3 text-white cursor-pointer ">
                    {userData?.name?.slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>

              <div className="bg-[#EDF4FE] relative p-3 rounded-l-lg rounded-br-lg">
                <p className="text-[#1F439A] font-semibold">
                  {capitalize(userData?.name)}
                </p>
                <p className="text-sm mb-3">{recentText}</p>

                <small className="text-right absolute right-2 bottom-2 text-[10px] ">
                  just now
                </small>
              </div>
            </div>
          ) : (
            ""
          )}

          <div></div>

          {loader ? (
            <div className="flex items-center gap-2 mt-3 ml-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
            </div>
          ) : (
            ""
          )}
        </div>

        <div className="bg-gray-300 p-4 md:mb-3 mb-10">
          <div
            className={` shrink   p-1 pl-10    rounded-[30px] text-base font-normal text-slate bg-white bg-clip-padding bg-no-repeat border-2 border-solid border-light-gray first-letter:transition ease-in-out flex items-center justify-between `}
          >
            <input
              type="text"
              placeholder="Message..."
              autoFocus
              className="text-md bg-white  focus:outline-none w-full"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  chatHandle();
                }
              }}
            />
            <div className="rounded-full bg-primary p-3">
              <AiOutlineSend
                onClick={(e) => {
                  chatHandle();
                  e.stopPropagation();
                }}
                className="text-white text-xl cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
