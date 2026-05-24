import React, { useEffect, useState } from 'react'
import ReactPlayer from 'react-player';
import LiveChat from './LiveChat';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { authSelector, getUser } from '../../../../../redux/slices/authSlice';
import { useRouter } from 'next/router';
import { ACCESS_TOKEN, cdnHost, host } from '../../../../../utils/constant';
import { Tabs } from 'antd';
import LectureNotes from './Sections/Notes';
import toast from 'react-hot-toast';
const LecturePlayer = ({ courseId, lectureId }) => {
    const [activeCategory, setActiveCategory] = useState(0);

    const [lecture, setLecture] = useState({});
    const [streamOnYoutube, setStreamOnYoutube] = useState(false);
    const { isAuthenticated, userData } = useSelector(authSelector);
    const dispatch = useDispatch();
    const router = useRouter();

    useEffect(() => {

        if (!isAuthenticated) {
        } else {
            dispatch(getUser());
        }

    }, [isAuthenticated, dispatch]);

    console.log("used data LIVE PAGE", userData?.id);



    useEffect(() => {

        const fetchLectureData = async () => {
            try {
                const config = {
                    headers: {
                        "Access-Control-Allow-Origin": "*",
                        Authorization: `Bearer ${ACCESS_TOKEN}`,

                    },
                };
                const { data } = await axios.get(`${host}/onlineCourses/lecture?lecture_id=${lectureId}&online_course_id=${courseId}`, config)
                setLecture(data?.data[0]);
                setStreamOnYoutube(data?.data[0]?.stream_on_youtube)
                console.log("lecture", data?.data[0], lecture);
            } catch (error) {
                console.error(error);
            }
        }
        fetchLectureData();

    }, [])


    const [recordedClasses, setRecordedClasses] = useState([]);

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
                        `${host}/onlineCourses/lecture/recorded?online_lecture_id=${lectureId}`,
                        config
                    );
                    if (data?.data?.length) {
                        console.log("DATA Recorded Lecture", data?.data)
                        setRecordedClasses(data?.data);
                    } else {
                        setRecordedClasses([]);
                    }
                } catch (err) {
                    toast.error(err.message);
                }
            }
        };
        run();
    }, [lectureId]);

    console.log(recordedClasses);


    useEffect(() => {
        const JoinRoom = async () => {
            try {
                const roomRef = ref(db, `chat_rooms/${lectureId}`);
                const roomSnapshot = await get(roomRef);

                if (roomSnapshot.exists()) {
                    const usersRef = ref(db, `chat_rooms/${lectureId}/users/${userData?.id}`);
                    await set(usersRef, { name: userData?.name, joined_at: Date.now() });
                    console.log("Joined existing chat room!");
                }
            } catch (error) {
                console.error("Error checking or creating/joining chat room:", error);
            }
        };

        if (lectureId) {
            JoinRoom();
        }
    }, [lectureId, userData]);


    return (



        <div>
            <div className='flex gap-6'>
                <div className={`flex flex-col  ${streamOnYoutube ? 'w-4/6' : 'w-full' } `}>
                    <div>

                        {
                            streamOnYoutube ? (
                                // Live Class
                                <div
                                    className="relative w-full"
                                    style={{ paddingBottom: "56.25%" }}
                                >
                                    <iframe
                                        className="absolute top-0 left-0 w-full h-full"
                                        src={`https://www.youtube.com/embed/${lecture?.youtube_livestream_id}?controls=1&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&autoplay=1&mute=1`}
                                        title="Tanmay"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                    ></iframe>
                                </div>
                            ) : (
                                // Recorded Class
                                <div>
                                    <ReactPlayer
                                        controlsList="nodownload"
                                        controls
                                        className="react-player"
                                        width="100%"
                                        height="500px"
                                        light={
                                            recordedClasses[0]?.thumbnail?.key ? (
                                                <img
                                                    alt=""
                                                    src={`${cdnHost}/${recordedClasses[0]?.thumbnail?.key}`}
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = `${cdnHost}/${instituteDetails?.avatar[0]?.key}`;
                                                    }}
                                                    className="w-full h-[350px] md:h-[500px] object-cover"
                                                />
                                            ) : (
                                                ""
                                            )
                                        }

                                        url={`${lecture?.video_processing ? `https://ostellomedia-raw.s3.ap-south-1.amazonaws.com` : cdnHost}/${recordedClasses[0]?.video?.key}`}
                                        style={{
                                            margin: "auto",
                                            textAlign: "center",
                                        }}
                                    />
                                </div>
                            )
                        }

                    </div>

                    <div>
                        <div className="hidden md:block ">
                            <div>
                                <Tabs
                                    defaultActiveKey={activeCategory}
                                    className=""
                                    onChange={(e) => {
                                        console.log(e);

                                        setActiveCategory(parseInt(e));
                                    }}
                                >
                                    {[{ id: 0, title: "Notes" }]?.map((item, key) => (
                                        <>
                                            <Tabs.TabPane key={item?.id} tab={item?.title}>
                                            </Tabs.TabPane>
                                        </>
                                    ))}
                                </Tabs>
                            </div>
                            <LectureNotes courseId={courseId} lectureId={lectureId} />

                            {/* {
                      activeCategory == 0 ?

                        <DoubtTable courseId={courseId} lectureId={lectureId} />
                        :
                        <LectureNotes courseId={courseId} lectureId={lectureId} />
                    } */}
                        </div>
                    </div>
                </div>
                <div className={`${streamOnYoutube ? 'w-2/6' : 'hidden' } `}>
                    {
                        streamOnYoutube ?
                            <LiveChat userId={userData?.id} userName={userData?.name} lectureId={lectureId} />
                            : <></>
                    }
                </div>

            </div>


        </div>
    )
}

export default LecturePlayer