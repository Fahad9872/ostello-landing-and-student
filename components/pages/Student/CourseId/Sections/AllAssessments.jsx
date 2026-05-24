/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { host } from '../../../../../utils/constant';
import { formatISOToReadable } from '../../../../../utils/utils';
import Completed from '../../../../Badges/Completed';
import Pending from '../../../../Badges/Pending';
import { useDispatch } from 'react-redux';
import { backtrackCourseID } from '../../../../../redux/Assessment/assessmentSlice';


const ITEMS_PER_PAGE = 7;

const AllAssessments = ({ courseId, instituteId }) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [assignments, setAssignments] = useState([]);
  const [total, setTotal] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const token = typeof window !== 'undefined' && localStorage.getItem('ACCESS_TOKEN');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const skip = (currentPage - 1) * ITEMS_PER_PAGE;

        const { data } = await axios.get(
          `${host}/assessments?limit=${ITEMS_PER_PAGE}&skip=${skip}&order_by=created_at&order=DESC&online_course_id=${courseId}&institute_id=${instituteId}&status=active`,
          config
        );

        setAssignments(data?.data || []);
        setTotal(data?.total || 0);
      } catch (error) {
        console.error('Error fetching assessments:', error);
      }
    };

    fetchAssignments();
  }, [currentPage, openModal, courseId, instituteId]);

  const filteredAssignments = useMemo(
    () =>
      assignments.filter(assignment =>
        assignment.name.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [assignments, searchQuery]
  );

  
const setCourseBacktrackID = () => {
  console.log("CALLED backtract")
 dispatch(backtrackCourseID({courseId})); 
};

  const handlePrev = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="mb-5 mx-auto border border-[#EAECF0] rounded-md p-4 bg-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">
          All Assessments{' '}
          <span className="text-gray-500 text-sm">({assignments.length} Assessments)</span>
        </h2>
      </div>

      {filteredAssignments.length > 0 ? (
        <div className="overflow-x-auto">
          <div className="min-w-full overflow-hidden">
            <table className="w-full table-fixed border-collapse text-sm">
              <thead>
                <tr className="bg-gray-100 text-left text-xs font-light border-b border-[#EAECF0] text-[#667085]">
                  <th className="p-4 w-1/3">Title</th>
                  <th className="p-4 w-1/6">Start Date</th>
                  <th className="p-4 w-1/6">End Date</th>
                  <th className="p-4 w-1/6">Duration</th>
                  <th className="p-4 w-1/6">Status</th>
                  <th className="p-4 w-1/6"></th>
                </tr>
              </thead>
              <tbody>
                {filteredAssignments.map(({ id, name, start_time, end_time, duration, assessment_attempts }) => (
                  <tr key={id} className="border-b border-[#EAECF0] text-[#667085] font-normal">
                    <td className="p-4 font-medium text-[#414651] truncate">{name || 'N/A'}</td>
                    <td className="p-4 whitespace-nowrap">{start_time ? formatISOToReadable(start_time) : 'NA'}</td>
                    <td className="p-4 whitespace-nowrap">{end_time ? formatISOToReadable(end_time) : 'NA'}</td>
                    <td className="p-4">{duration ? `${duration} mins` : 'N/A'}</td>
                    <td className="p-4">{assessment_attempts.length ? <Completed /> : <Pending />}</td>
                    <td className="p-4">
                      {assessment_attempts.length ?
                        <button
                          onClick={() => { router.push(`/student/assessment/${id}/result`); setCourseBacktrackID() }}
                          className="bg-[#6941C6] text-white py-2 px-4 rounded-lg hover:bg-[#5A31B8] transition"
                        >
                          Review.
                        </button>
                        :
                        <button
                          onClick={() => { router.push(`/student/assessment/${id}`); setCourseBacktrackID() }}
                          className="bg-[#6941C6] text-white py-2 px-4 rounded-lg hover:bg-[#5A31B8] transition"
                        >
                          Start.
                        </button>

                      }

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="w-full py-8 flex justify-center items-center">
          <h1 className="text-base text-gray-600 font-semibold">No assessments available</h1>
        </div>
      )}

      <div className="flex justify-between items-center mt-6">
        <p className="text-sm text-gray-600">
          Page {currentPage} of {totalPages || 1}
        </p>
        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="px-5 py-2 text-sm rounded-lg border bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-5 py-2 text-sm rounded-lg border bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AllAssessments;
