import { Box, Modal } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useTheme } from "@mui/system";
import { useEffect, useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";
import { FaReply, FaTimes } from "react-icons/fa";
import { MdQuestionMark } from "react-icons/md";
import axios from "axios";
import { isEmpty } from "lodash";
import toast from "react-hot-toast";
import { host } from "../../../../../../utils/constant";

const ITEMS_PER_PAGE = 5;

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  borderRadius: "15px",
  color: "black",
  overflow: "hidden",
};


const DoubtTable = ({ courseId, lectureId }) => {

  const theme = useTheme();
  const useStyle = makeStyles({
    modalBox: {
      width: "40%",
      maxHeight: "95%",
      overflowY: "scroll!important",

      scrollbarColor: "red",
      [theme.breakpoints.down("sm")]: {
        width: "80%",
        height: "60%",
        overflowY: "scroll!important",
      },
    },
  });

  const { modalBox } = useStyle();


  const [open, setOpen] = useState(false);
  const [data, setData] = useState({});
  const handleClose = () => { setOpen(false) }

  // Reply
  const [reply, setReply] = useState("");
  const sendReply = async () => {
    if (isEmpty(reply) || isEmpty(data)) {
      toast.error("Reply cannot be empty");
      return;
    }
    const body = {
      doubt_id: data.id,
      reply_text: reply
    }

    try {
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem("ACCESS_TOKEN")}`,
        },
      };


      const { data } = await axios.post(`${host}/onlineCourses/doubt/reply`, body, config);


      toast.success("Reply sent successfully!");
      handleClose();
      toast.dismiss();
    } catch (error) {
      toast.error("An error occurred while sending the reply");
      console.error(error);
    }
  };

  const [doubts, setDoubt] = useState([]);

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredNotes = doubts.filter(note =>
    note.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredNotes.length / ITEMS_PER_PAGE);
  const paginatedNotes = filteredNotes.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);


  useEffect(() => {
    const instituteId = localStorage.getItem("INSTITUTE_ID");

    const getDoubtsData = async () => {
      const config = {
        headers: {
          "Access-Control-Allow-Origin": "*",
          Authorization: `Bearer ${window.localStorage.getItem("ACCESS_TOKEN")}`,
        },
      };

      try {
        const { data } = await axios.get(
          `${host}/onlineCourses/doubt?institute_id=${instituteId}&online_course_id=${courseId}&online_lecture_id=${lectureId}&limit=1&skip=0&order_by=created_at&order=DESC`,
          config
        );

        setDoubt(data?.data);

      } catch (error) {
        console.error("Error fetching doubts:", error);
      }
    };

    getDoubtsData();

  }, [courseId, lectureId]); // Only refetch when courseId or lectureId changes





  return (
    <div className="mb-5 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <h2 className=" text-sm md:text-2xl font-semibold text-gray-800">All Doubts  <br /><span className="text-gray-500 text-xs md:text-sm">({doubts.length} Doubts)</span></h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-4 py-2 border rounded-lg w-52 md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <AiOutlineSearch className="absolute left-3 top-2.5 text-gray-500 w-5 h-5" />
        </div>
      </div>

      {/* Table */}
      {doubts.length > 0 ? 
      <div className="overflow-x-auto bg-white rounded-lg border border-[#EAECF0]">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600 border-b border-[#EAECF0]">
              <th className="p-4 text-sm font-medium">Title</th>
              <th className="p-4 text-sm font-medium">Description</th>
              <th className="p-4 text-sm font-medium">Posted By</th>
              <th className="p-4 text-sm font-medium">Date</th>
              <th className="p-4 text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="">
            {console.log("doubts.length >", doubts.length)}
            {doubts.length > 0 ? doubts.map(note => (
              <tr key={note.id} className="border-b border-[#EAECF0]  transition-all duration-300">
                <td className="p-4 flex items-center gap-2">
                  <div>
                    <p className="font-semibold text-gray-800">{note?.doubt_text}</p>
                  </div>
                </td>
                <td className="p-4 text-gray-600 truncate"> {note?.doubt_description.trim(0, 10) + "..."}</td>
                <td className="p-4 text-gray-600">{note?.student?.name}</td>
                <td className="p-4 text-gray-600">{note?.created_at}</td>
                <td className="p-4">
                  <button className="px-4 py-2 rounded-lg border-2 border-[#EAECF0] flex justify-center items-center font-semibold text-sm"
                    onClick={() => { setOpen(true); setData(note) }}

                  >
                    <FaReply className="w-4 h-4 mr-2" />
                    Reply
                  </button>
                </td>
              </tr>
            ))
              :
              <h1>No doubts at the movement</h1>
             
            }
          </tbody>
        </table>
      </div>
        :
        <div className="w-full h-[200px] flex justify-center items-center">
          <h1 className="text-base p-4 text-gray-600 font-semibold">No doubts at the movement</h1>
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

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className={`${modalBox} scrollbar-hide`}>
          <div className="border rounded-md shadow-lg p-5 bg-white">
            {/* Head */}
            <div className="flex justify-between items-center mb-4">
              <p className="text-[20px] p-3 font-semibold border rounded-md">
                <MdQuestionMark />
              </p>
              <button
                className="text-[#2A2A2A] hover:text-gray-600 border border-[#2A2A2A] rounded-full p-1"
                onClick={handleClose}
              >
                <FaTimes size={16} />
              </button>
            </div>

            {/* Body */}

            <div>
              <h1 className="text-xl font-bold mb-2"> {data?.doubt_text}</h1>
              <p className="text-gray-600 mb-4">
                {data?.doubt_description}
              </p>
              {
                data?.replies?.length > 0 && (
                  <div className="rounded-lg p-2  border border-[#D5D7DA]">
                    <div className="flex items-center gap-2 mb-2">
                      <p className="font-medium text-gray-900">{data?.replies[0].sender_name}</p>
                    </div>
                    <p className="text-gray-700 mb-2">{data?.replies[0].reply_text}</p>
                    <span className="text-[10px] ">{new Date(data?.replies[0].created_at).toLocaleString()}</span>
                  </div>
                )
              }
              <p className="font-semibold mb-1 ">
                Reply
              </p>
              <div className="border border-[#D5D7DA] rounded-md p-3">

                <textarea
                  className="w-full h-20 border-0 focus:outline-none resize-none"
                  placeholder="Write here..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                />

              </div>

              {/* Reply Button */}
              <div className="flex justify-end mt-4">
                <button className="bg-[#6941C6] text-white py-2 px-4 rounded-lg hover:bg-[#5A31B8]"
                  onClick={() => {
                    sendReply();
                  }}
                >
                  Reply
                </button>
              </div>
            </div>
          </div>
        </Box>
      </Modal>
    </div>


  );
};

export default DoubtTable;
