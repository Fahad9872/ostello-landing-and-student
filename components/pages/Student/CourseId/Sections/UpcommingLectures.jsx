import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';

import { ACCESS_TOKEN, host } from '../../../../../utils/constant';
import { formatISOToReadable } from '../../../../../utils/utils';

import FacultyTag from '../../../../Badges/Faculty';
import Live from '../../../../Badges/Live';
import Scheduled from '../../../../Badges/Scheduled';
import { FiCalendar } from 'react-icons/fi';

const UpcommingLectures = ({ courseId }) => {
  const [lectures, setLectures] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const config = {
          headers: {
            'Access-Control-Allow-Origin': '*',
            Authorization: `Bearer ${ACCESS_TOKEN}`,
          },
        };

        const { data } = await axios.get(
          `${host}/onlineCourses/lecture/upcomingOrLive?online_course_id=${courseId}&limit=20&skip=0&order_by=start_time&order=DESC`,
          config
        );

        setLectures(data?.data || []);
      } catch (error) {
        console.error('Error fetching upcoming lectures:', error);
      }
    };

    if (courseId) {
      fetchLectures();
    }
  }, [courseId]);

  return (
    <div className="mb-5 mx-auto w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">
          Lectures{' '}
          <span className="text-gray-500 text-sm">
            ({lectures?.length || 0} lectures)
          </span>
        </h2>
      </div>

      {/* Lecture List */}
      <div className="bg-white rounded-lg p-2 mb-5">
        {lectures.length > 0 ? (
          lectures.map((lecture, index) => (
            <div
              key={lecture.id || index}
              className="flex justify-between items-center p-3 border-b border-[#EAECF0] last:border-none "
            >
              {/* Lecture Info */}
              <div className="flex items-center space-x-4 ">
                <div className="bg-[#F4EBFF] w-8 h-8 rounded-full flex items-center justify-center">
                  <span className="text-[#7D23E0] font-semibold">
                    {index + 1}
                  </span>
                </div>

                <div>
                  <div className="text-gray-700 font-medium truncate">
                    {lecture?.name}
                  </div>
                  <div className="text-gray-400 text-sm truncate max-w-[300px]">
                    {lecture?.description?.slice(0, 50) || 'No description'}
                  </div>
                </div>
              </div>

              {/* Lecture Meta Info */}
              <div className="flex items-center justify-between gap-4 w-3/5 text-sm">
                {lecture?.lecture_status === 'live' ? <Live /> : <Scheduled />}

                <span className="w-40">
                  {formatISOToReadable(lecture?.start_time)}
                </span>

                <div className="w-40">
                  <FacultyTag faculties={lecture?.faculty} />
                </div>

                {lecture?.lecture_status === 'live' ? (
                  <button
                    className="text-purple-600 font-medium hover:underline"
                    onClick={() =>
                      router.push(`/student/courses/${courseId}/${lecture?.id}`)
                    }
                  >
                    Watch Now
                  </button>
                ) : (
                    <div className="flex items-center gap-1 text-gray-500">
                    <FiCalendar className="text-lg" />
                    <span>Upcoming</span>
                  </div>
                   )}
              </div>
            </div>
          ))
        ) : (
          <div className="h-[300px] flex items-center justify-center">
            <h1 className="font-medium text-lg text-gray-600">
              No live or upcoming lectures available
            </h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcommingLectures;
