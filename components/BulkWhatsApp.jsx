import { Box, Modal } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { AiOutlineSend } from "react-icons/ai";
import { CgMail } from "react-icons/cg";
import {
  FaCheck,
  FaCheckCircle,
  FaRegCircle,
  FaRegImage,
  FaRupeeSign,
  FaVideo,
  FaWhatsapp,
} from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { GiCancel } from "react-icons/gi/index.js";
import { GoChevronDown } from "react-icons/go";
import { RiMessage2Line } from "react-icons/ri";
import { TfiText, TfiTime, TfiWorld } from "react-icons/tfi";
import PhoneInput from "react-phone-number-input";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/system";
import axios from "axios";
import { useRouter } from "next/router";
import { BsThreeDotsVertical } from "react-icons/bs";
import wpImage from "../assets/whatsapp.jpg";
import toast from "react-hot-toast";
import { MdEmail, MdOutlineNoteAdd, MdSms } from "react-icons/md";
import { host } from "../utils/constant";
import { IoMdDocument } from "react-icons/io";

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

const BulkWhatsApp = ({
  instituteLeads,
  selectedInstituteLead,
  setOpen,
  open,
  setBulkWp,
  bulkWp,
  messageText,
  setMessageText,
}) => {
  const [inputs, setInputs] = useState([]);
  const [bulkInputs, setBulkInputs] = useState([]);
  const inputRefs = useRef([]);

  const [getAllTemplate, setGetAllTemplate] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState({});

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

  const [showAllFields, setShowAllFields] = useState(false);
  const [languageShow, setLangugeShow] = useState(false);
  const [categoriesShow, setCategoriesShow] = useState(false);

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

  console.log(selectedInstituteLead);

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
                <option value={selectedInstituteLead?.name}>Name</option>
                <option value={selectedInstituteLead?.phonenumber}>
                  Phonenumber
                </option>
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

  const [inputShow, setInputShow] = useState([]);

  const replacePlaceholdersBulk = (text, example) => {
    if (!example || !example.body_text || example.body_text.length === 0) {
      return text;
    }

    const parts = text.split(/({{\d+}})/g);

    return parts.map((part, index) => {
      if (part.match(/{{\d+}}/)) {
        const placeholderNumber = parseInt(part.match(/\d+/)[0]);
        return (
          <>
            {inputShow?.find((element) => element === placeholderNumber - 1) ? (
              <div className="flex items-center bg-white justify-between w-[140px]">
                <input
                  key={placeholderNumber} // Assigning unique key
                  type="text"
                  defaultValue={
                    bulkInputs[placeholderNumber - 1] === "null"
                      ? ""
                      : bulkInputs[placeholderNumber - 1]
                  }
                  className="w-[120px] m-[2px] border-none outline-none"
                  onBlur={(e) => {
                    handleBulkSelectChange(
                      placeholderNumber - 1,
                      e.target.value,
                    );
                  }}
                />
                <button
                  className=" mr-2 mt-1 text-red-500"
                  onClick={() => {
                    setInputShow(
                      inputShow?.filter((a) => a !== placeholderNumber - 1),
                    );
                  }}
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
                value={bulkInputs[placeholderNumber - 1] || ""}
                onChange={(e) => {
                  const selectedValue = e.target.value;
                  console.log(
                    selectedValue,
                    placeholderNumber - 1,
                    inputShow,
                    "check",
                  );
                  if (selectedValue === "") {
                    setInputShow([...inputShow, placeholderNumber - 1]);
                  }
                  handleBulkSelectChange(placeholderNumber - 1, selectedValue);
                }}
              >
                <option value="" disabled hidden>
                  Select Property
                </option>
                <option value={"name"}>Name</option>
                <option value={"phonenumber"}>Phonenumber</option>
                <option value={""}>Enter Text</option>
              </select>
            )}
          </>
        );
      } else {
        return part;
      }
    });
  };

  console.log(bulkInputs, inputShow);

  const handleBulkSelectChange = (index, value) => {
    setBulkInputs((prevInputs) => {
      const newInputs = [...prevInputs];
      newInputs[index] = value;
      return newInputs;
    });
  };

  const handleClose = () => {
    setOpen(false);
  };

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

      console.log(messageData);

      const response = await axios.post(
        `${host}/crm-messaging/whatsapp/send/text-message`,
        messageData,
        config,
      );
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
      toast.success("Message Sent");
    } catch (error) {
      console.log(error);
    } finally {
      handleClose();
      setMessageText("");
      setInputs([]);
    }
  };

  const sendBulkTemplate = async (messageData) => {
    console.log(messageData);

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
        `${host}/crm-messaging/whatsapp/send/bulk-template-message`,
        messageData,
        config,
      );
      const data = response?.data;
      if (data?.statusCode === 500) {
        toast.error(data?.message);
      }
      console.log(data, response);
      setBulkWp(false);
      toast.success("Message Sent");
      handleClose();
      setMessageText("");
      setInputs([]);
    } catch (error) {
      toast.error(error.message);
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
        <div>
          {" "}
          {bulkWp ? (
            <>{replacePlaceholdersBulk(example?.text, example?.example)}</>
          ) : (
            <>{replacePlaceholders(example?.text, example?.example)}</>
          )}{" "}
        </div>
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

  const [check, setCheck] = useState(false);
  const [jobName, setJobName] = useState("");

  return (
    <div>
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
                  <p className="mt-2 mb-5  w-full  break-words">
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

                <div
                  onClick={() => {
                    setCheck(!check);
                  }}
                  className="flex items-center gap-1 cursor-pointer mt-2"
                >
                  <div
                    className={`border-2 rounded border-primary ${
                      check ? "p-[2px] bg-primary" : "py-2 px-2"
                    }`}
                  >
                    {check ? <FaCheck className="text-white" /> : ""}
                  </div>
                  <p>Create Job</p>
                </div>

                {check ? (
                  <div>
                    <input
                      type="text"
                      className="p-2 border-2 border-light-gray outline-none focus-none rounded mt-1 w-full"
                      placeholder="Name of job"
                      onChange={(e) => {
                        setJobName(e.target.value);
                      }}
                      id=""
                    />
                  </div>
                ) : (
                  ""
                )}
                <button
                  onClick={() => {
                    if (bulkWp) {
                      sendBulkTemplate({
                        templateName: selectedTemplate?.name,
                        languageCode: selectedTemplate?.language,
                        createJob: check, // Optional | required only when creating a job
                        jobname: check ? jobName : "",
                        recipientsData: instituteLeads.map((instituteLead) => {
                          return {
                            to: instituteLead?.id, // include country code too
                            recipientType: "id", //phone_number, id
                            recipientCategory: "institute_lead", // student_lead, institute_lead, institute ; Note : if "recipientType": "phone_number" the send any valid value in recipient Category but not empty.
                            components:
                              selectedTemplate?.name === "holi_message"
                                ? selectedTemplate?.components
                                    .map((component) => {
                                      switch (component.type) {
                                        case "HEADER":
                                          return {
                                            type: "HEADER",
                                            parameters: [
                                              {
                                                type: "IMAGE",
                                                image: {
                                                  id: "394698693511743", // Assuming only one URL is provided
                                                },
                                              },
                                            ],
                                          };

                                        default:
                                          return null;
                                      }
                                    })
                                    .filter(Boolean)
                                : [
                                    // components according to whatsAapp messaging API for templates.
                                    {
                                      type: "body",
                                      parameters: bulkInputs.map((item) => {
                                        return {
                                          type: "TEXT",
                                          text: instituteLead[item],
                                        };
                                      }),
                                    },
                                  ],
                          };
                        }),
                      });
                    } else {
                      sendTemplate({
                        to: selectedInstituteLead?.phonenumber,
                        templateName: selectedTemplate?.name,
                        languageCode: selectedTemplate?.language,
                        components:
                          selectedTemplate?.name === "holi_message"
                            ? selectedTemplate?.components
                                .map((component) => {
                                  switch (component.type) {
                                    case "HEADER":
                                      return {
                                        type: "HEADER",
                                        parameters: [
                                          {
                                            type: "IMAGE",
                                            image: {
                                              id: "394698693511743", // Assuming only one URL is provided
                                            },
                                          },
                                        ],
                                      };

                                    default:
                                      return null;
                                  }
                                })
                                .filter(Boolean)
                            : [
                                {
                                  type: "body",
                                  parameters: inputs.map((item) => {
                                    return { type: "TEXT", text: item };
                                  }),
                                },
                              ],
                      });
                    }
                  }}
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

export default BulkWhatsApp;
