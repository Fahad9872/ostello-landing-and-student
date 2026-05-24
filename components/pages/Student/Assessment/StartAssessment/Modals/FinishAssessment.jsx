import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { HiOutlineClipboardCheck } from 'react-icons/hi';
import { IoCloseOutline } from 'react-icons/io5';
import axios from 'axios';
import { host } from 'utils/constant';

const FinishAssessment = ({ id, modalState, setModalState }) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleModalClose = () => {
    setOpen(false);
    setModalState(false);
  };

  useEffect(() => {
    setOpen(modalState);
  }, [modalState]);

  const handleFinishAssessment = () => {
    console.log("Assessment submitted");

    const config = {
      headers: {
        "Access-Control-Allow-Origin": "*",
        Authorization: `Bearer ${typeof window !== "undefined" && window.localStorage.getItem("ACCESS_TOKEN")
          }`,
      },
    };

    const body = { assessment_id: id }

    try {
      const { data } = axios.post(`${host}/assessments/submit`, body, config);
      router.push(`/student/assessment/${id}/result`)

    } catch (error) {
      console.error(error);
    }
    handleModalClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-black bg-opacity-50 flex items-center justify-center">
      <div className="w-full max-w-xl max-h-[80vh] bg-white text-black rounded-md shadow-lg p-6 overflow-y-auto relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg text-gray-700 flex items-center gap-2">
            <HiOutlineClipboardCheck size={22} />
            Submit Assessment
          </h1>
          <IoCloseOutline
            onClick={handleModalClose}
            className="text-gray-600 cursor-pointer text-2xl"
          />
        </div>

        {/* Content */}
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">
            Do you want to submit your answers now?
          </h2>
          <p className="mb-6 text-gray-600">
            Once submitted, you won’t be able to make any changes.
          </p>

          <div className="flex justify-center gap-4">
            <button
              onClick={handleFinishAssessment}
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded"
            >
              Submit
            </button>
            <button
              onClick={handleModalClose}
              className="border border-gray-400 hover:bg-gray-100 text-gray-700 font-semibold py-2 px-6 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinishAssessment;
