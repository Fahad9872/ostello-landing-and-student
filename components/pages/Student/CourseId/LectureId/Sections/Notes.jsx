"use client";
import React, { useEffect, useRef, useState } from "react";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/system";
import { Box, Modal } from "@mui/material";
import { FaDownload } from "react-icons/fa";
import {
} from "react-icons/pi";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import axios from "axios";
import { host } from "../../../../../../utils/constant";
import pdfImage from "../../.././../../../assets/Pages/student/pdfIcon.png";
import Image from "next/image";


const ITEMS_PER_PAGE = 5;



const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  borderRadius: "5px",
  backgroundColor: "white",
  color: "black",
  overflow: "hidden",
  p: 2,
};
const LectureNotes = ({  courseId, lectureId }) => {
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  const [editOpen, setEditOpen] = useState(false);
  const handleEditClose = () => {
    setEditOpen(false);
  };
  const [viewOpen, setViewOpen] = useState(false);
  const handleViewClose = () => {
    setViewOpen(false);
  };
  const [deleteOpen, setDeleteOpen] = useState(false);
  const handleDeleteClose = () => {
    setDeleteOpen(false);
  };
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewLink, setPreviewLink] = useState();
  const handlPreviewClose = () => {
    setPreviewOpen(false);
  };

  const theme = useTheme();
  const useStyle = makeStyles({
    modalBox: {
      width: "30%",
      maxHeight: "80%",
      overflowY: "scroll!important",
      [theme.breakpoints.down("sm")]: {
        width: "80%",
        overflowY: "scroll!important",
      },
    },
  });

  const { modalBox } = useStyle();

  // Notes table

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [notes, setNotes] = useState([]);

  const filteredNotes = notes?.filter(note =>
    note.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredNotes?.length / ITEMS_PER_PAGE);
  const paginatedNotes = filteredNotes?.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);



  const [name, setName] = useState("");
  const [batchName, setBatchName] = useState("");
  const [subTopic, setSubTopic] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState([]);
  const [pdfFile, setPdfFile] = useState([]);
  const PdfInputRef = useRef({});
  const videoInputRef = useRef({});

  const handlepdfFile = (files) => {
    Object.values(files).forEach((item) => {
      if (item.type.includes("pdf")) {
        setPdfFile([item]); // Add the selected image to the state
      }
    });
  };

  // Handle drag over event
  const handlePdfDragOver = (e) => {
    e.preventDefault(); // Prevent default behavior to allow drop
    e.stopPropagation(); // Stop event from bubbling up
  };

  // Handle drop event
  const handlePdfDrop = (e) => {
    e.preventDefault(); // Prevent default behavior
    e.stopPropagation(); // Stop event from bubbling up
    const files = e.dataTransfer.files; // Get the files from the drag event
    handlepdfFile(files); // Handle the file selection
  };
  const handleVideoFile = (files) => {
    Object.values(files).forEach((item) => {
      if (item.type.includes("video")) {
        setVideoFile([item]); // Add the selected image to the state
      }
    });
  };

  // Handle drag over event
  const handleVideoDragOver = (e) => {
    e.preventDefault(); // Prevent default behavior to allow drop
    e.stopPropagation(); // Stop event from bubbling up
  };

  // Handle drop event
  const handleVideoDrop = (e) => {
    e.preventDefault(); // Prevent default behavior
    e.stopPropagation(); // Stop event from bubbling up
    const files = e.dataTransfer.files; // Get the files from the drag event
    handleVideoFile(files); // Handle the file selection
  };

  const [disable, setDisable] = useState(false);
  const dispatch = useDispatch();

  const [refetch, setRefetch] = useState(false);

  useEffect(() => {
    const run = async () => {
      if (lectureId) {
        const config = {
          headers: {
            "Access-Control-Allow-Origin": "*",
            Authorization: `Bearer ${window.localStorage.getItem(
              "ACCESS_TOKEN"
            )}`,
          },
        };
        try {
          const { data } = await axios.get(
            `${host}/onlineCourses/content?content_type=notes&online_lecture_id=${lectureId}`,
            config
          );
          if (data?.data?.length) {
            setNotes(data?.data);
          }
          setRefetch(false);
        } catch (err) {
          toast.error(err.message);
        }
      }
    };
    run();
  }, [lectureId, refetch]);

  console.log(lectureId, refetch, courseId, "test");

  const [singleRecorded, setSingleRecorded] = useState({});
  const [singleId, setSingleId] = useState(null);

  useEffect(() => {
    const run = async () => {
      if (lectureId && singleId) {
        const config = {
          headers: {
            "Access-Control-Allow-Origin": "*",
            Authorization: `Bearer ${window.localStorage.getItem(
              "ACCESS_TOKEN"
            )}`,
          },
        };
        try {
          const { data } = await axios.get(
            `${host}/onlineCourses/content?content_type=notes&online_lecture_id=${lectureId}&online_course_content_id=${singleId}`,
            config
          );
          console.log(data);
          setRefetch(false);
          if (data?.data?.length) {
            setSingleRecorded(data?.data[0]);
            setName(data?.data[0]?.name);
            setDescription(data?.data[0]?.description);
            setPdfFile([data?.data[0]?.file]);
            setVideoFile([data?.data[0]?.video]);
          } else {
            setSingleRecorded({});
          }
        } catch (err) {
          toast.error(err.message);
        } finally {
        }
      }
    };
    run();
  }, [lectureId, singleId, refetch]);

  console.log(singleRecorded, singleId);

  return (
    <div>

      <div className="mb-5 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h2 className=" text-sm md:text-2xl font-semibold text-gray-800">All Notes  <br /><span className="text-gray-500 text-xs md:text-sm">({notes.length} notes)</span></h2>
        </div>

        {/* Table */}
        {console.log("NOTEES", notes)}
        {notes?.length > 0 ?
          <div className="overflow-x-auto bg-white rounded-lg border border-[#EAECF0]">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-gray-100 text-left text-gray-600 border-b border-[#EAECF0]">
                  <th className="p-4 text-sm font-medium">S.No</th>
                  <th className="p-4 text-sm font-medium">Name</th>
                  <th className="p-4 text-sm font-medium">Description</th>
                  <th className="p-4 text-sm font-medium">Uploded On</th>
                  <th className="p-4 text-sm font-medium"> </th>
                </tr>
              </thead>
              <tbody className="">

                {notes.length > 0 ? (


                  notes.map((note, i) => (

                    <tr key={note.id} className=" h-[80px] border-b border-[#EAECF0] transition-all duration-300 ">
                      <td className="p-4  gap-2 h-[80px]">
                        <p className="font-semibold text-gray-800">{i + 1}</p>
                      </td>

                      <td className="p-4 gap-2 h-[80px]">
                        <p className="font-semibold text-gray-800 flex items-center"> <Image src={pdfImage} height={0} width={0} alt="pdf" className="h-7 w-7" /> {note?.name}</p>
                      </td>
                      <td className="p-4 gap-2 text-gray-600 truncate h-[80px]">{note?.description ? note.description.substring(0, 10) + "..." : "No description"}</td>
                      <td className="p-4 gap-2 font-semibold text-gray-800 h-[80px]">
                        {note?.updated_at ? note.updated_at.split('T')[0] : "No date"}
                      </td>
                      <td className="flex p-4 h-[80px] ">


                        <a
                        target="_blank"
                        rel="noreferrer"
                        href={note?.file?.url} download={note?.name}
                          className=" flex justify-center items-center font-semibold text-base"
                          onClick={() => {
                            console.log("Download", );
                          }}
                        >
                        <FaDownload className="h-5 w-5" />
                        </a>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center p-4">
                      <h1>No notes at the moment</h1>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          :
          <div className="w-full h-[200px] flex justify-center items-center">
            <h1 className="text-base p-4 text-gray-600 font-semibold">No Notes at the movement</h1>
          </div>
        }

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <p className="text-sm text-gray-600">Page {currentPage} of {totalPages}</p>
          <div className="flex gap-3">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              className="px-5 py-2 text-sm rounded-lg border bg-gray-100 hover:bg-gray-200 disabled:opacity-50 transition duration-200"
            >
              Previous
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              className="px-5 py-2 text-sm rounded-lg border bg-gray-100 hover:bg-gray-200 disabled:opacity-50 transition duration-200"
            >
              Next
            </button>
          </div>
        </div>
      </div>



      {/* PDF Viewer Modal */}
      <Modal open={previewOpen} onClose={handlPreviewClose}>
        <Box sx={style}>
          <iframe src={previewLink} width="100%" height="500px" title="PDF Viewer"></iframe>
          <button onClick={handlPreviewClose} className="mt-2 w-full bg-gray-200 py-2 rounded-lg">
            Close
          </button>
        </Box>
      </Modal>




    </div>
  );
};

export default LectureNotes;
