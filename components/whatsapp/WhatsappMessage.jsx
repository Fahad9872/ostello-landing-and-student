import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { AiOutlineSend } from "react-icons/ai";
import { RiMessage2Line } from "react-icons/ri";
import { host } from "../../utils/constant";
import { Box, Modal } from "@mui/material";
import { GiCancel } from "react-icons/gi/index.js";
import { GoChevronDown } from "react-icons/go";
import {
  FaCheckCircle,
  FaRegCircle,
  FaRegImage,
  FaVideo,
} from "react-icons/fa";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/system";
import { TfiText } from "react-icons/tfi";
import { IoMdDocument } from "react-icons/io";
import toast from "react-hot-toast";
import wpImage from "../../assets/whatsapp.jpg";
const languageData = [
  {
    name: "All Language",
    value: "all-language",
  },
  {
    name: "English",
    value: "english",
  },
  {
    name: "English US",
    value: "english-us",
  },
];

const categoryData = [
  {
    name: "All Categories",
    value: "all-categories",
  },
  {
    name: "Marketing",
    value: "marketing",
  },
  {
    name: "Utility",
    value: "utility",
  },
];
const templateSortingData = [
  {
    image: <FaRegImage />,
    value: "Image",
  },
  {
    image: <FaVideo />,
    value: "Video",
  },
  {
    image: <TfiText />,
    value: "Text",
  },
  {
    image: <IoMdDocument />,
    value: "Document",
  },
];

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 0,
  borderRadius: "5px",
};

const WhatsappMessage = ({ contactwaid, studentName }) => {
  const theme = useTheme();
  const useStyle = makeStyles({
    modalBox: {
      width: "50%",
      height: "100%",
      maxHeight: "75%",
      overflowY: "scroll!important",
      [theme.breakpoints.down("sm")]: {
        width: "80%",
        maxHeight: "60%",
        overflowY: "scroll!important",
      },
    },
  });
  const { modalBox } = useStyle();
  const [getAllTemplate, setGetAllTemplate] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState({});
  const [showSidebar, setShowSidebar] = useState(false);
  const [showAllFields, setShowAllFields] = useState(false);
  const [languageShow, setLangugeShow] = useState(false);
  const [categoriesShow, setCategoriesShow] = useState(false);
  const [refetch, setRefetch] = useState(false);
  const [language, setLanguage] = useState({
    name: "All Language",
    value: "all-language",
  });
  const [category, setCategory] = useState({
    name: "All Categories",
    value: "all-categories",
  });

  const [templateSort, setTemplateSort] = useState();

  useEffect(() => {
    const run = async () => {
      try {
        const config = {
          headers: {
            "Access-Control-Allow-Origin": "*",
            Authorization: `Bearer ${window.localStorage.getItem(
              "ACCESS_TOKEN",
            )}`,
          },
        };
        const { data } = await axios.get(
          `${host}/crm-messaging/template`,
          config,
        );
        console.log(data?.data?.data, data, "template");
        setGetAllTemplate(data?.data);
      } catch (error) {
        console.log(error);
      }
    };
    run();
  }, []);

  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  console.log(selectedTemplate);

  const [messageText, setMessageText] = useState("");

  const chatHandle = async (messageData) => {
    try {
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem(
            "ACCESS_TOKEN",
          )}`,
        },
      };
      const response = await axios.post(
        `${host}/crm-messaging/whatsapp/send/text-message`,
        messageData,
        config,
      );
      console.log(response);
      const data = response?.data;
      if (data?.message === "Error sending message!") {
        toast.error(data?.message);
      } else {
        toast.success("Message Sent");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setMessageText("");
    }
  };

  const [messageData, setMessageData] = useState({});

  useEffect(() => {
    const run = async () => {
      try {
        const config = {
          headers: {
            "Access-Control-Allow-Origin": "*",
            Authorization: `Bearer ${window.localStorage.getItem(
              "ACCESS_TOKEN",
            )}`,
          },
        };
        const response = await axios.get(
          `${host}/crm-messaging/whatsapp/conversations`,
          config,
        );
        const data = response?.data?.data;
        if (data?.length) {
          setMessageData(
            data?.find(
              (element) => element?.contactwaid === `91${contactwaid}`,
            ),
          );
        }
        console.log(data, response, "response");
      } catch (error) {
        console.log(error);
      } finally {
      }
    };

    run();
  }, [contactwaid]);

  console.log(messageData);
  const [chatData, setChatData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const dataRun = async (id) => {
    setIsLoading(true);
    try {
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem(
            "ACCESS_TOKEN",
          )}`,
        },
      };
      const res = await axios.get(
        `${host}/crm-messaging/whatsapp/${id}/chat?nolimit=true`,
        config,
      );

      //
      //   ...prevItems,
      //   ...res?.data?.room?.history,
      // ]);
      console.log(res?.data?.data);
      setChatData(res?.data?.data);
      // setChatData((prevData) => [...prevData, ...res?.data?.data]);
      setRefetch(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    dataRun(messageData?.contactwaid);
  }, [messageData?.contactwaid, refetch]);

  const [inputs, setInputs] = useState([]);
  const inputRefs = useRef([]);

  const replacePlaceholders = (text, example) => {
    if (!example || !example.body_text || example.body_text.length === 0) {
      return text;
    }

    const parts = text.split(/({{\d+}})/g);

    return parts.map((part, index) => {
      if (part.match(/{{\d+}}/)) {
        const placeholderNumber = parseInt(part.match(/\d+/)[0]);
        return (
          <>
            {inputs[placeholderNumber - 1] ? (
              <div className="flex items-center bg-white justify-between w-[140px]">
                <input
                  key={placeholderNumber} // Assigning unique key
                  type="text"
                  defaultValue={
                    inputs[placeholderNumber - 1] === "null"
                      ? ""
                      : inputs[placeholderNumber - 1]
                  }
                  className="w-[120px] m-[2px] border-none outline-none"
                  onBlur={(e) => {
                    handleSelectChange(placeholderNumber - 1, e.target.value);
                  }}
                />
                <button
                  className="mr-2 mt-1 text-red-500"
                  onClick={() => handleSelectChange(placeholderNumber - 1, "")} // Clear input
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ) : (
              <select
                key={placeholderNumber} // Assigning unique key
                className="w-fit m-[2px]"
                value={inputs[placeholderNumber - 1] || ""}
                onChange={(e) => {
                  handleSelectChange(placeholderNumber - 1, e.target.value);
                }}
              >
                <option value="" disabled hidden>
                  Select Property
                </option>
                <option value={studentName}>Name</option>
                <option value={contactwaid}>Phonenumber</option>
                <option value={"null"}>Enter Text</option>
              </select>
            )}
          </>
        );
      } else {
        return part;
      }
    });
  };

  const handleSelectChange = (index, value) => {
    setInputs((prevInputs) => {
      const newInputs = [...prevInputs];
      newInputs[index] = value !== "Select Property" ? value : ""; // Set value to empty string if "Select Property" is selected
      return newInputs;
    });
  };

  console.log(inputs);

  const sendTemplate = async (messageData) => {
    try {
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem(
            "ACCESS_TOKEN",
          )}`,
        },
      };
      const response = await axios.post(
        `${host}/crm-messaging/whatsapp/send/template-message`,
        messageData,
        config,
      );
      const data = response?.data;
      if (data?.statusCode === 500) {
        toast.error(data?.message);
      }
      console.log(data, response);
      setRefetch(true);
      handleClose();
      setMessageText("");
      setInputs([]);
    } catch (error) {
      console.log(error);
    } finally {
    }
  };

  const HeaderComponent = ({ example }) => {
    return (
      <div>
        {example?.format === "TEXT" ? (
          <p>{example?.text}</p>
        ) : example?.format === "IMAGE" ? (
          <img
            src={example?.example?.header_handle[0] || ""}
            alt="Header Image"
          />
        ) : (
          ""
        )}
      </div>
    );
  };

  // BodyComponent.js
  const BodyComponent = ({ example }) => {
    return (
      <div className="my-2">
        <div> {replacePlaceholders(example?.text, example?.example)}</div>
      </div>
    );
  };

  // FooterComponent.js
  const FooterComponent = ({ text }) => {
    return <div className="my-2">{text}</div>;
  };

  // ButtonsComponent.js
  const ButtonsComponent = ({ buttons }) => {
    return (
      <div className="flex flex-wrap gap-2">
        {buttons?.map((button, index) => (
          <button
            className="bg-primary rounded text-white py-1 px-2"
            key={index}
          >
            {button?.text}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div>
      <div className="bg-grey-lighter px-4 py-4 md:flex items-center hidden ">
        <div
          className="bg-primary text-white px-2 py-1 rounded flex items-center gap-1 cursor-pointer"
          onClick={() => {
            setOpen(true);
          }}
        >
          <RiMessage2Line />
          <p>Send Template</p>
        </div>
        {chatData?.filter((element) => element?.messageflow === "incoming")
          ?.length ? (
          <div className="flex ">
            <div className="flex-1 mx-4">
              <input
                className="w-full border-light-gray border rounded px-2 py-2"
                type="text"
                value={messageText}
                onChange={(e) => {
                  setMessageText(e.target.value);
                }}
              />
            </div>
            <div className="rounded-full bg-primary p-3">
              <AiOutlineSend
                onClick={(e) => {
                  chatHandle({
                    to: contactwaid,
                    text: messageText,
                    previewUrl: true,
                  });
                  e.stopPropagation();
                }}
                className="text-white text-xl cursor-pointer"
              />
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      <div className="bg-grey-lighter py-1 px-1 block md:hidden">
        {chatData?.filter((element) => element?.messageflow === "incoming")
          ?.length ? (
          <div className="flex items-center">
            <div className="flex-1 mr-2">
              <input
                className="w-full border-light-gray border rounded px-2 py-2"
                type="text"
                value={messageText}
                onChange={(e) => {
                  setMessageText(e.target.value);
                }}
              />
            </div>
            <div className="rounded-full bg-primary p-3">
              <AiOutlineSend
                onClick={(e) => {
                  chatHandle({
                    to: contactwaid,
                    text: messageText,
                    previewUrl: true,
                  });
                  e.stopPropagation();
                }}
                className="text-white text-xl cursor-pointer"
              />
            </div>
          </div>
        ) : (
          ""
        )}

        <div
          className="bg-primary text-white   px-2 py-1 mt-1 rounded flex items-center justify-center gap-1 cursor-pointer"
          onClick={() => {
            setOpen(true);
          }}
        >
          <RiMessage2Line />
          <p className="text-center">Send Template</p>
        </div>
      </div>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={style}
          className={modalBox}
          onClick={(event) => {
            // removeDropdown(event);
            event.stopPropagation();
          }}
        >
          <div className="flex  justify-between p-5">
            <div>
              {" "}
              <p className="text-xl font-bold py-0">Choose Template</p>
            </div>
            <GiCancel
              onClick={() => {
                handleClose();
              }}
              className="text-right text-2xl text-primary cursor-pointer"
            ></GiCancel>
          </div>
          <div className={`flex gap-3 justify-between px-5 w-full my-1`}>
            <div className="w-[60%]">
              <input
                className="border border-2 w-full border-gray/20 px-2 py-1 rounded "
                type="text"
                placeholder="Search templates by name or content"
              />
            </div>

            <div className="w-[40%] gap-2 flex items-center">
              <div className="relative w-full w-full">
                <div
                  onClick={(e) => {
                    setLangugeShow(!languageShow);
                    setCategoriesShow(false);

                    e.stopPropagation();
                  }}
                  className="flex w-full justify-between w-fit items-center  cursor-pointer border-2 border-solid border-light-gray  p-1 "
                >
                  <p className={` text-[#000000] text-[14px] `}>
                    {language.name || "Language"}
                  </p>
                  {languageShow ? (
                    <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                  ) : (
                    <GoChevronDown className="ml-1 text-[14px]" />
                  )}
                </div>
                {languageShow ? (
                  <>
                    {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                    <div className="absolute left-0 z-10 mt-2 w-fit origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1 divide-y divide-gray/20" role="none">
                        {languageData?.map((element, idx) => {
                          return (
                            <div
                              key={idx}
                              className={`flex ${
                                language?.value === element.value
                                  ? "text-primary"
                                  : "text-[#000000]"
                              }   justify-between cursor-pointer  items-center`}
                              onClick={() => {
                                setLanguage(element);
                                setLangugeShow(false);
                              }}
                            >
                              <p className={`  text-[14px]  px-4 py-2 `}>
                                {element.name}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </div>
              <div className="relative w-full">
                <div
                  onClick={(e) => {
                    setLangugeShow(false);
                    setCategoriesShow(!categoriesShow);
                    e.stopPropagation();
                  }}
                  className="flex w-full justify-between w-fit items-center  cursor-pointer border-2 border-solid border-light-gray  p-1 "
                >
                  <p className={` text-[#000000] text-[14px] `}>
                    {category?.name || "Sort By"}
                  </p>
                  {categoriesShow ? (
                    <GoChevronDown className="ml-1 text-[14px] rotate-180" />
                  ) : (
                    <GoChevronDown className="ml-1 text-[14px]" />
                  )}
                </div>
                {categoriesShow ? (
                  <>
                    {/* <div className="arrow  absolute h-[20px]  w-[20px] bg-black rotate-45" id="arrow"/> */}
                    <div className="absolute left-0 z-10 mt-2 w-fit origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1 divide-y divide-gray/20" role="none">
                        {categoryData?.map((element, idx) => {
                          return (
                            <div
                              key={idx}
                              className={`flex ${
                                category?.value === element.value
                                  ? "text-primary"
                                  : "text-[#000000]"
                              }   justify-between cursor-pointer  items-center`}
                              onClick={() => {
                                setCategory(element);
                                setCategoriesShow(false);
                              }}
                            >
                              <p className={`  text-[14px]  px-4 py-2 `}>
                                {element.name}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center px-5 gap-1 border-b-2  border-light-gray">
            {templateSortingData.map((item, i) => {
              return (
                <div
                  onClick={() => setTemplateSort(item?.value)}
                  key={i}
                  className={`flex items-center gap-1 hover:bg-[#efefef] cursor-pointer px-2 py-3 ${
                    item?.value === templateSort
                      ? "border-b-2 border-primary"
                      : ""
                  }`}
                >
                  {item.image}
                  <p>{item.value}</p>
                </div>
              );
            })}
          </div>

          <div className="md:flex gap-5  h-full ">
            <div
              className={`grid md:grid-cols-${
                selectedTemplate?.id?.length ? "2 md:w-[70%]" : "3 w-full"
              } gap-5 p-5 h-fit`}
            >
              {getAllTemplate?.map((template) => {
                return (
                  <div
                    key={template?.id}
                    onClick={() => {
                      if (selectedTemplate?.id === template?.id) {
                        setSelectedTemplate({});
                      } else {
                        setSelectedTemplate(template);
                      }
                    }}
                    className={` border-2 border-gray/20
                       rounded  cursor-pointer h-fit  bg-primary/20`}
                  >
                    <div className="relative  px-3 py-2">
                      <p className="w-full  break-words">{template?.name}</p>
                      <div className="absolute top-2 right-1">
                        {selectedTemplate?.id === template?.id ? (
                          <FaCheckCircle />
                        ) : (
                          <FaRegCircle />
                        )}
                      </div>
                    </div>

                    <div className="bg-white px-3">
                      <p>Category : {template?.category}</p>

                      <p>
                        {template?.components
                          .find((component) => component.type === "BODY")
                          ?.text?.slice(0, 50)}
                      </p>
                    </div>
                    {template?.components.find(
                      (component) => component.type === "BUTTONS",
                    )?.buttons?.length ? (
                      <div className="flex flex-wrap gap-3 m-2">
                        {template?.components
                          .find((component) => component.type === "BUTTONS")
                          ?.buttons?.map((button, index) => (
                            <button
                              className="bg-primary rounded text-white py-1 px-2"
                              key={index}
                            >
                              {button?.text}
                            </button>
                          ))}
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                );
              })}
            </div>

            {selectedTemplate?.id ? (
              <div
                style={{
                  // backgroundColor: " #DAD3CC",
                  background: `url(${wpImage.src})`,
                  backgroundSize: "contain",
                }}
                className="border-2 border-gray/20 md:w-[30%] p-3  h-[100%]"
              >
                <div className="max-h-[500px] h-fit overflow-y-scroll ">
                  <p className="mt-2 mb-5 w-full  break-words">
                    {selectedTemplate?.name}
                  </p>
                  <div className="bg-[#f5f2e9] p-2">
                    {selectedTemplate?.components?.map((component, index) => {
                      switch (component.type) {
                        case "HEADER":
                          return (
                            <HeaderComponent key={index} example={component} />
                          );
                        case "BODY":
                          return (
                            <BodyComponent key={index} example={component} />
                          );
                        case "FOOTER":
                          return (
                            <FooterComponent
                              key={index}
                              text={component.text}
                            />
                          );
                        case "BUTTONS":
                          return (
                            <ButtonsComponent
                              key={index}
                              buttons={component.buttons}
                            />
                          );
                        default:
                          return null;
                      }
                    })}
                  </div>
                </div>
                <button
                  onClick={() =>
                    sendTemplate({
                      to: contactwaid,
                      templateName: selectedTemplate?.name,
                      languageCode: selectedTemplate?.language,
                      components: [
                        {
                          type: "body",
                          parameters: inputs.map((item) => {
                            return { type: "TEXT", text: item };
                          }),
                        },
                      ],
                    })
                  }
                  className="bg-primary rounded text-white py-1 px-2 my-3"
                >
                  Send
                </button>
              </div>
            ) : (
              ""
            )}
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default WhatsappMessage;
