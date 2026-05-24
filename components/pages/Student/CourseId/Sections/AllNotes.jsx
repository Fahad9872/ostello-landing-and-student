import Image from "next/image";
import { useEffect, useState } from "react";
import { AiOutlineSearch, AiOutlineDownload } from "react-icons/ai";
import pdfImage from "../../../../../assets/Pages/student/pdfIcon.png";
import axios from "axios";
import { ACCESS_TOKEN, host } from "../../../../../utils/constant";

const ITEMS_PER_PAGE = 5;

const Notes = ({ courseId }) => {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredNotes = notes.filter((note) =>
    note.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredNotes.length / ITEMS_PER_PAGE);
  const paginatedNotes = filteredNotes.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    const fetchNotes = async () => {
      const config = {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      };

      try {
        const { data } = await axios.get(
          `${host}/onlineCourses/content?content_type=notes&online_course_id=${courseId}&skip=0&limit=10&order_by=created_at&order=DESC`,
          config
        );
        setNotes(data?.data || []);
        console.log("Fetched notes:", data?.data);
      } catch (error) {
        console.error("Error fetching notes:", error);
      }
    };

    if (courseId) {
      fetchNotes();
    }
  }, [courseId]);

  // Log the notes state separately like this:
  useEffect(() => {
    console.log("SETNOTES", notes);
  }, [notes]);

  return (
    <div className="mb-5 mx-auto border border-[#EAECF0] rounded-md p-4">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">
          All Notes <span className="text-gray-500 text-sm">({notes.length} Notes)</span>
        </h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="pl-10 pr-4 py-2 border border-[#EAECF0] rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <AiOutlineSearch className="absolute left-3 top-2.5 text-gray-500 w-5 h-5" />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-xs font-light border-b border-[#EAECF0] text-[#667085]">
              <th className="p-3">Notes Name</th>
              <th className="p-3">Description</th>
              <th className="p-3">Lecture Name</th>
              <th className="p-3">Uploaded On</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {paginatedNotes.map((note) => (
              <tr key={note.id} className="border-b border-[#EAECF0] text-[#667085] font-normal">
                <td className="p-5 flex items-center gap-3">
                  <Image src={pdfImage} height={32} width={32} alt="pdf" />
                  <div>
                    <p className="font-semibold text-[#414651] text-sm">{note.name}</p>
                    {/* <p className="text-gray-500 text-xs">{note.file}</p> */}
                  </div>
                </td>
                <td className="text-gray-600 text-sm truncate">{note.description}</td>
                <td className="text-gray-600 text-sm">{note.lecture}</td>
                <td className="text-gray-600 text-sm">{note.created_at}</td>
                <td>
                  <button
                    className="p-2 rounded-lg hover:bg-gray-200"
                    onClick={() => {
                      const fileUrl = note.file?.url;
                      const link = document.createElement("a");
                      link.href = fileUrl;
                      link.download = "document.pdf"; // Change file name if needed
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                  >
                    <AiOutlineDownload className="w-5 h-5 text-gray-600" />
                  </button>


                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <p className="text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="px-4 py-2 text-sm rounded-lg border bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            className="px-4 py-2 text-sm rounded-lg border bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notes;
