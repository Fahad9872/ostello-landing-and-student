"use client";
import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  StreamVideoClient,
  StreamVideo,
  StreamCall,
  StreamTheme,
  ParticipantView,
  useCallStateHooks,
  ToggleAudioPublishingButton,
  ToggleVideoPublishingButton,
} from "@stream-io/video-react-sdk";
import "@stream-io/video-react-sdk/dist/css/styles.css";
import {
  FaArrowLeft,
  FaClock,
  FaCheckCircle,
  FaLock,
  FaCalendarAlt,
  FaUsers,
} from "react-icons/fa";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { host, getStreamAPIKey } from "utils/constant";
import { db, ref, onValue } from "lib/firebaseConfig";
import LoadingSpinner from "components/layout/LoadingSpinner";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import LiveSessionChat from "./LiveSessionChat";
import { useSelector } from "react-redux";
import { authSelector } from "redux/slices/authSlice";

const GetStreamStudentSession = () => {
  const [client, setClient] = useState(null);
  const [classDetails, setClassDetails] = useState({});
  const [call, setCall] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recordings, setRecordings] = useState([]);
  const [isTeacherLive, setIsTeacherLive] = useState(false);
  const [isQueueCompleted, setIsQueueCompleted] = useState(false); // Track real-time completion status
  const router = useRouter();
  const { userData } = useSelector(authSelector);

  // Keep strict tracking refs to prevent re-instantiation execution loops
  const activeSessionIdRef = useRef(null);
  const clientInitializingRef = useRef(false);

  // 1. Parallelization: Fetch Class Details + Trace Authorization Instantly
  useEffect(() => {
    const sessionId = router?.query?.sessionId;
    if (!sessionId || activeSessionIdRef.current === sessionId) return;

    activeSessionIdRef.current = sessionId;
    let isMounted = true;

    const fetchDetails = async () => {
      try {
        const token = window.localStorage.getItem("ACCESS_TOKEN");
        // Parallel data pre-fetching setup
        const [detailsResponse] = await Promise.all([
          axios.get(`${host}/livestream-sessions/slotById?id=${sessionId}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!isMounted) return;

        const sessionData = detailsResponse?.data?.data || {};
        setClassDetails(sessionData);

        // Instant validation check before waiting for state conditions
        const ownerId = localStorage.getItem("OWNER_ID");
        const studentIdFromClass =
          sessionData?.student?.id || sessionData?.student_id;

        if (
          sessionData?.id &&
          ownerId &&
          String(ownerId) !== String(studentIdFromClass)
        ) {
          toast.error(
            "Unauthorized access: You are not assigned to this session.",
          );
          router.replace("/");
          return;
        }

        // If the session is already completed, kill the main global loading overlay immediately
        if (sessionData.completed) {
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          toast.error("Failed to load session details");
          setLoading(false);
        }
      }
    };

    fetchDetails();
    return () => {
      isMounted = false;
    };
  }, [router?.query?.sessionId, router]);

  // 2. Real-time Firebase Listener (Optimized dependency arrays with dual validation path matching)
  useEffect(() => {
    if (!classDetails?.id || classDetails.completed) return;

    const studentId = classDetails?.student?.id || classDetails?.student_id;
    const sessionRef = ref(db, `slot_session/${classDetails.id}`);

    // Listening path framework for student queue updates
    const requestQueueRef = ref(
      db,
      `live_stream_queue_requests/${classDetails.id}/${studentId}`,
    );

    const unsubscribeSession = onValue(sessionRef, (snapshot) => {
      const data = snapshot.val();
      const liveStatus = !!(data && data.is_live);

      setIsTeacherLive(liveStatus);

      if (!liveStatus) {
        setCall(null);
      }
      setLoading(false);
    });

    // Real-time queue status evaluation block
    const unsubscribeQueue = onValue(requestQueueRef, (snapshot) => {
      const queueData = snapshot.val();
      if (queueData && queueData.status === "completed") {
        setIsQueueCompleted(true);
        setCall(null); // Disconnect ongoing live processes dynamically
      }
    });

    return () => {
      unsubscribeSession();
      unsubscribeQueue();
    };
  }, [
    classDetails?.id,
    classDetails.completed,
    classDetails?.student?.id,
    classDetails?.student_id,
  ]);

  // 3. Optimized Stream SDK Connection Initialization
  const initStudent = useCallback(async () => {
    if (
      !classDetails?.id ||
      !isTeacherLive ||
      call ||
      clientInitializingRef.current ||
      isQueueCompleted // Do not re-init if slot track is completed
    )
      return;

    try {
      clientInitializingRef.current = true;
      const accessToken = localStorage.getItem("ACCESS_TOKEN");

      const res = await fetch(`${host}/livestream/user`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const { token, user } = await res.json();

      const streamClient = new StreamVideoClient({
        apiKey: getStreamAPIKey,
        user: { id: user.id, name: user.name, role: "user" },
        token,
      });

      const callInstance = streamClient.call("livestream", classDetails.id);
      await callInstance.join({ create: false });

      setClient(streamClient);
      setCall(callInstance);
    } catch (err) {
      console.error("Join Error:", err);
      if (err.code === 17) {
        setIsTeacherLive(false);
      }
    } finally {
      clientInitializingRef.current = false;
      setLoading(false);
    }
  }, [classDetails?.id, isTeacherLive, call, isQueueCompleted]);

  // 4. Background Query for Recorded Session Archives
  useEffect(() => {
    if (!classDetails?.completed || !classDetails?.id) return;

    const fetchRec = async () => {
      try {
        const accessToken = localStorage.getItem("ACCESS_TOKEN");
        const res = await fetch(`${host}/livestream/user`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        const { token, user } = await res.json();

        const streamClient = new StreamVideoClient({
          apiKey: getStreamAPIKey,
          user,
          token,
        });

        const callInstance = streamClient.call("livestream", classDetails.id);
        const recRes = await callInstance.queryRecordings();
        setRecordings(recRes.recordings || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchRec();
  }, [classDetails?.id, classDetails?.completed]);

  // Side-effect execution bridge
  useEffect(() => {
    if (isTeacherLive && !call) {
      initStudent();
    }
  }, [isTeacherLive, initStudent, call]);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (document.documentElement) {
      document.documentElement.scrollTop = 0;
    }
    if (document.body) {
      document.body.scrollTop = 0;
    }
  }, [router?.query?.sessionId]);

  // Optimized Guard Condition: Prevents permanent locking states
  if (
    loading &&
    !isTeacherLive &&
    !classDetails?.completed &&
    Object.keys(classDetails).length === 0
  ) {
    return <LoadingSpinner />;
  }

  // --- NEW TARGET RENDERING VIEW: REALTIME QUEUE COMPLETED SCREEN ---
  if (isQueueCompleted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#080B10] p-6 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-24 h-24 bg-emerald-600/10 rounded-full flex items-center justify-center mb-8 border border-emerald-500/20"
        >
          <FaCheckCircle className="text-emerald-500 text-5xl" />
        </motion.div>

        <h1 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">
          Session Completed
        </h1>
        <p className="text-slate-400 max-w-sm text-sm mb-10 font-medium leading-relaxed">
          Your interaction session has been completed successfully by the
          educator. You can now leave this workspace.
        </p>

        <button
          onClick={() => router.push("/student/join-session")}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-black px-6 py-3 rounded-full border border-white/10 transition-all text-xs uppercase tracking-widest active:scale-95"
        >
          <FaArrowLeft /> Back to Dashboard
        </button>
      </div>
    );
  }

  // --- VIEW 1: RECORDED SESSION ---
  if (classDetails?.completed && recordings.length > 0) {
    return (
      <div className="md:min-h-[1500px] text-white flex flex-col lg:flex-row">
        <div className="flex-1 p-4 lg:p-8 overflow-y-auto no-scrollbar">
          <button
            onClick={() => router.push("/student/join-session")}
            className="flex items-center gap-2 text-slate-500 transition-colors mb-6 font-bold text-xs uppercase tracking-widest"
          >
            <FaArrowLeft /> Exit to Dashboard
          </button>

          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-black px-2 py-1 rounded border border-emerald-500/20 uppercase tracking-tighter">
                Verified Session
              </span>
              <span className="text-slate-500 text-xs font-medium flex items-center gap-2">
                <FaCalendarAlt />{" "}
                {new Date(classDetails?.start_time).toLocaleDateString()}
              </span>
            </div>
            <h1 className="text-2xl md:text-5xl font-black tracking-tight">
              {classDetails?.name}
            </h1>
          </div>

          <div className="relative aspect-video bg-black rounded-3xl overflow-hidden border border-white/5 shadow-2xl shadow-black/50">
            <video
              src={recordings[0]?.url}
              controls
              className="w-full h-full"
              poster={classDetails?.thumbnail}
            />
          </div>
        </div>

        <div className="w-full lg:w-[400px] border-l border-white/5 h-[600px] lg:h-screen flex flex-col">
          <LiveSessionChat
            userId={userData?.id}
            userName={userData?.name}
            lectureId={classDetails?.id}
            classDetails={classDetails}
            isEducator={false}
          />
        </div>
      </div>
    );
  }

  // --- VIEW 2: WAITING ROOM ---
  if (!isTeacherLive && !classDetails?.completed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#080B10] p-6 text-center">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="w-24 h-24 bg-blue-600/10 rounded-full flex items-center justify-center mb-8 border border-blue-500/20"
        >
          <FaClock className="text-blue-500 text-4xl" />
        </motion.div>
        <h1 className="text-3xl font-black text-white mb-2 uppercase">
          Class in Prep
        </h1>
        <p className="text-slate-500 max-w-sm text-sm mb-10 font-medium">
          Your educator is setting up the stage. You'll be admitted
          automatically.
        </p>
        <div className="flex items-center gap-3 bg-white/5 px-6 py-2 rounded-full border border-white/10">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
          <span className="text-slate-300 text-[10px] font-black uppercase tracking-widest">
            Waiting for host...
          </span>
        </div>
      </div>
    );
  }

  if (!client || !call) return <LoadingSpinner />;

  // --- VIEW 3: LIVE CLASS ---
  return (
    <StreamVideo client={client}>
      <StreamCall call={call}>
        <StreamTheme>
          <div className="flex flex-col lg:flex-row h-full md:gap-6">
            {/* MAIN VIDEO AREA */}
            <div className="flex-1 relative flex flex-col h-[45vh] md:h-[60vh] lg:h-full">
              <StudentLiveUI />
            </div>

            {/* SIDEBAR AREA */}
            <div className="w-full lg:w-[380px] xl:w-[420px] border-l border-white/5 flex-1 lg:flex-none flex flex-col">
              <div className="p-4 border-b border-white/5 flex items-center justify-between lg:block">
                <h3 className="text-white font-black uppercase text-xs tracking-widest mb-1">
                  Live Interaction
                </h3>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold">
                  <FaUsers className="text-blue-500" /> SYNCED CLASSROOM
                </div>
              </div>
              <div className="flex-1 flex flex-col md:h-full h-[600px]">
                <LiveSessionChat
                  userId={userData.id}
                  userName={userData.name}
                  lectureId={classDetails.id}
                  classDetails={classDetails}
                />
              </div>
            </div>
          </div>
        </StreamTheme>
      </StreamCall>
    </StreamVideo>
  );
};

const StudentLiveUI = () => {
  const { useParticipants, useLocalParticipant } = useCallStateHooks();
  const participants = useParticipants();
  const localParticipant = useLocalParticipant();
  const [teacher, setTeacher] = useState(null);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setTeacher(
      participants.find(
        (p) =>
          p.roles.includes("host") ||
          p.roles.includes("admin") ||
          p.userId !== localParticipant?.userId,
      ),
    );
  }, [localParticipant?.userId, participants]);

  const isSharingScreen = teacher?.publishedTracks?.some(
    (t) => t === 3 || t === "screen_share",
  );

  return (
    <div className="w-full md:h-full h-[700px] relative group">
      {/* HEADER OVERLAY */}
      <div className="absolute top-0 left-0 right-0 z-30 p-4 md:p-8 pointer-events-none opacity-100 group-hover:opacity-100 transition-opacity">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-red-600 px-3 py-1 rounded-md flex items-center gap-2 shadow-lg border border-red-500/50">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
              <span className="text-white text-[10px] font-black uppercase tracking-widest">
                Live
              </span>
            </div>
            {isSharingScreen && (
              <div className="bg-blue-600/90 backdrop-blur-md px-3 py-1 rounded-md border border-white/10 hidden md:flex items-center gap-2">
                <span className="text-white text-[10px] font-black uppercase tracking-widest">
                  Presentation Active
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MAIN VIEW */}
      <div className="w-full h-full md:min-h-[700px]">
        {teacher ? (
          <div className="w-full h-full relative flex flex-col gap-2">
            <style>{`
              .screen-share-mode video {
                object-fit: contain !important;
                width: 100% !important;
                height: 100% !important;
              }
              .camera-mode video {
                object-fit: cover !important;
              }
            `}</style>

            <ParticipantView
              key={`${teacher?.sessionId}-${isSharingScreen}`}
              participant={teacher}
              trackType={isSharingScreen ? "screenShareTrack" : "videoTrack"}
              className={`w-full ${isSharingScreen ? "md:h-[600px]" : "md:h-full"} h-[51%] text-white bg-black ${
                isSharingScreen ? "screen-share-mode" : "camera-mode"
              }`}
              style={{
                width: "100%",
                height: "100%",
              }}
              ParticipantName={() => null}
              ParticipantFootnote={() => null}
            />

            <div
              className={`${isSharingScreen ? "flex" : "absolute top-4 right-4 md:top-8 md:right-8"} flex gap-3 z-40`}
            >
              {isSharingScreen && teacher && (
                <div
                  className={`${isSharingScreen ? "w-[50%]" : "w-[250px]"} h-[350px] md:block hidden rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl bg-black`}
                >
                  <ParticipantView
                    participant={teacher}
                    trackType="videoTrack"
                    className="w-full h-full object-cover text-white"
                    ParticipantName={() => null}
                    ParticipantFootnote={() => null}
                  />
                </div>
              )}
              {localParticipant && (
                <div
                  className={`${isSharingScreen ? "w-[50%]" : "w-[250px]"} h-[350px] md:block hidden rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl bg-[#1A1C20]`}
                >
                  <ParticipantView
                    participant={localParticipant}
                    className="w-full h-full object-cover text-white"
                    ParticipantName={() => null}
                    ParticipantFootnote={() => null}
                  />
                </div>
              )}
            </div>

            {/* BOTTOM MOBILE CAMERAS */}
            {localParticipant && (
              <div
                className={`
                  md:hidden flex overflow-hidden rounded-xl border-2 border-white/10 gap-3 bg-[#1A1C20]
                  ${isSharingScreen && teacher ? "w-full h-[30%] flex-row" : "w-full h-[30%] flex-col"} 
                  transition-all duration-300
                `}
              >
                <div
                  className={`${isSharingScreen && teacher ? "flex-1 w-[50%]" : "w-full h-full"}`}
                >
                  <ParticipantView
                    participant={localParticipant}
                    className="w-full h-full object-cover text-white"
                    ParticipantName={() => null}
                    ParticipantFootnote={() => null}
                  />
                </div>

                {isSharingScreen && teacher && (
                  <div className="flex-1 w-[50%] border-l border-white/10">
                    <ParticipantView
                      participant={teacher}
                      trackType="videoTrack"
                      className="w-full h-full object-cover text-white"
                      ParticipantName={() => null}
                      ParticipantFootnote={() => null}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900/40">
            <div className="w-8 h-8 border-2 border-t-blue-500 border-white/5 rounded-full animate-spin mb-4" />
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Optimizing Feed...
            </p>
          </div>
        )}
      </div>

      {/* CONTROLS OVERLAY */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 md:gap-5 bg-black/40 backdrop-blur-2xl px-5 py-3 md:px-8 md:py-5 rounded-full border border-white/10 shadow-2xl opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-500">
        <ToggleAudioPublishingButton className="!bg-white/5 !w-10 !h-10 md:!w-12 md:!h-12 !rounded-full !text-white hover:!bg-white/10" />
        <ToggleVideoPublishingButton className="!bg-white/5 !w-10 !h-10 md:!w-12 md:!h-12 !rounded-full !text-white hover:!bg-white/10" />
        <div className="w-[1px] h-6 md:h-10 bg-white/10 mx-1" />
        <button
          onClick={() => setShowLeaveConfirm(true)}
          className="bg-red-600 hover:bg-red-500 text-white font-black px-6 md:px-10 py-2.5 md:py-4 rounded-full text-[10px] md:text-xs uppercase tracking-widest transition-all"
        >
          Leave
        </button>
      </div>

      {/* LEAVE CONFIRMATION MODAL */}
      <AnimatePresence>
        {showLeaveConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md px-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#1A1C20] border border-white/10 p-8 rounded-[2.5rem] max-w-xs w-full text-center"
            >
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaLock className="text-red-500 text-2xl" />
              </div>
              <h3 className="text-white text-xl font-black uppercase mb-2">
                Leave Session?
              </h3>
              <p className="text-slate-500 text-xs mb-8 font-medium">
                You can rejoin anytime while the class is still live.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => router.push("/student/join-session")}
                  className="w-full bg-red-600 text-white font-black py-4 rounded-2xl uppercase tracking-widest text-[10px]"
                >
                  Confirm &amp; Exit
                </button>
                <button
                  onClick={() => setShowLeaveConfirm(false)}
                  className="w-full bg-white/5 text-slate-300 font-black py-4 rounded-2xl uppercase tracking-widest text-[10px]"
                >
                  Stay in Class
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GetStreamStudentSession;
