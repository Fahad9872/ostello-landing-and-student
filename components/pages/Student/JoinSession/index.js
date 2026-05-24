import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import {
  Video,
  PlayCircle,
  Calendar,
  Clock,
  SearchX,
  ArrowRight,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  Avatar,
  Skeleton,
  Pagination,
  Modal,
  Box,
  Typography,
} from "@mui/material";
import { host } from "utils/constant";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import { db } from "lib/firebaseConfig";
import { ref, get } from "firebase/database";

const JoinSession = () => {
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [count, setCount] = useState(0);
  const [skip, setSkip] = useState(0);
  const [liveStatuses, setLiveStatuses] = useState({}); // Stores {sessionId: true/false}
  const limit = 9;

  // Popup state for "Not Live"
  const [showNotLivePopup, setShowNotLivePopup] = useState(false);
  const [checkingLive, setCheckingLive] = useState(null);

  const router = useRouter();

  // --- Check Firebase for Live Status of visible upcoming sessions ---
  const checkLiveSessions = async (sessions) => {
    const statuses = {};
    const upcomingSessions = sessions.filter((s) => !s.completed);

    await Promise.all(
      upcomingSessions.map(async (session) => {
        try {
          const sessionRef = ref(db, `slot_session/${session.id}`);
          const snapshot = await get(sessionRef);
          if (snapshot.exists()) {
            statuses[session.id] = snapshot.val().is_live;
          }
        } catch (err) {
          console.error("Firebase Check Error:", err);
        }
      }),
    );
    setLiveStatuses(statuses);
  };

  const fetchSessions = useCallback(async () => {
    try {
      setLoading(true);
      let url = `${host}/livestream-sessions/booked-sessions?limit=${limit}&skip=${
        skip * limit
      }&order_by=start_time&order=DESC`;
      if (filter === "upcoming") url += `&completed=false`;
      if (filter === "completed") url += `&completed=true`;

      const { data } = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("ACCESS_TOKEN")}`,
        },
      });

      const sessions = data.data || [];
      setInteractions(sessions);
      setCount(data.count || 0);

      // Trigger live check for this specific batch
      checkLiveSessions(sessions);
    } catch (err) {
      toast.error("Failed to load your sessions");
    } finally {
      setLoading(false);
    }
  }, [skip, filter]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  const handleJoinClick = async (session) => {
    if (session.completed) {
      router.push(`/student/join-session/${session.id}`);
      return;
    }

    setCheckingLive(session.id);
    try {
      const sessionRef = ref(db, `slot_session/${session.id}`);
      const snapshot = await get(sessionRef);

      if (snapshot.exists()) {
        const data = snapshot.val();
        if (data.is_live === true) {
          router.push(`/student/join-session/${session.id}`);
        } else {
          setShowNotLivePopup(true);
        }
      } else {
        setShowNotLivePopup(true);
      }
    } catch (error) {
      console.error("Firebase Check Error:", error);
      toast.error("Connection error. Try again.");
    } finally {
      setCheckingLive(null);
    }
  };

  return (
    <div className="p-5 md:p-10 bg-[#FAFBFF] min-h-screen">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
          My Learning Journey
        </h1>
        <div className="flex gap-3 mt-8 bg-white p-1.5 rounded-2xl border border-slate-100 w-fit shadow-sm">
          {["all", "upcoming", "completed"].map((type) => (
            <button
              key={type}
              onClick={() => {
                setFilter(type);
                setSkip(0);
              }}
              className={`px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${
                filter === type
                  ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                  : "text-slate-400"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading
          ? [...Array(6)].map((_, i) => <SessionSkeleton key={i} />)
          : interactions.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                isChecking={checkingLive === session.id}
                isOngoing={liveStatuses[session.id]} // Pass live state
                onAction={() => handleJoinClick(session)}
              />
            ))}
      </div>

      {count > limit && (
        <div className="flex justify-center mt-16">
          <Pagination
            count={Math.ceil(count / limit)}
            page={skip + 1}
            onChange={(_, val) => setSkip(val - 1)}
            color="primary"
            sx={{ "& .MuiPaginationItem-root": { fontWeight: "bold" } }}
          />
        </div>
      )}

      <Modal open={showNotLivePopup} onClose={() => setShowNotLivePopup(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 380,
            bgcolor: "background.paper",
            borderRadius: "24px",
            boxShadow: 24,
            p: 4,
            textAlign: "center",
          }}
        >
          <div className="bg-orange-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="text-orange-500" size={32} />
          </div>
          <Typography
            variant="h6"
            sx={{ fontWeight: 900, mb: 1, color: "#1E293B" }}
          >
            Class Not Started
          </Typography>
          <Typography
            sx={{ color: "#64748B", mb: 4, fontSize: "14px", fontWeight: 500 }}
          >
            Your educator hasn't started the live session yet. Please wait or
            try again in a few minutes.
          </Typography>
          <button
            onClick={() => setShowNotLivePopup(false)}
            className="w-full py-3 bg-slate-900 mt-3 text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-slate-800 transition-all"
          >
            Got it, Thanks
          </button>
        </Box>
      </Modal>
    </div>
  );
};

const SessionCard = ({ session, onAction, isChecking, isOngoing }) => {
  const isCompleted = session.completed;
  const date = new Date(session.start_time);

  return (
    <div className="bg-white rounded-[20px] border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col overflow-hidden group relative">
      {/* Live Indicator Badge */}
      {isOngoing && !isCompleted && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-red-500 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest animate-pulse shadow-lg shadow-red-200">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
          Live Now
        </div>
      )}

      <div className="p-4 pb-2 flex items-center gap-4">
        <Avatar
          src={session.institute?.avatar?.[0]?.url}
          sx={{ width: 56, height: 56, border: "3px solid #F1F5F9" }}
        />
        <div className="flex-1 overflow-hidden">
          <h3 className="font-black text-slate-800 text-lg truncate leading-tight">
            {session.institute?.name}
          </h3>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mt-1">
            {session.name || "English Session"}
          </p>
        </div>
      </div>

      <div className="px-6 py-4 bg-slate-50/50 space-y-2">
        <div className="flex items-center gap-3 text-slate-600">
          <Calendar size={16} className="text-purple-600" />
          <span className="text-sm font-bold">
            {date.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-600">
          <Clock size={16} className="text-purple-600" />
          <span className="text-sm font-bold">
            {date.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </span>
        </div>
      </div>

      <div className="p-4 mt-auto">
        <button
          onClick={onAction}
          disabled={isChecking}
          className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
            isCompleted
              ? "bg-slate-900 text-white hover:bg-slate-800"
              : isOngoing
                ? "bg-red-600 text-white shadow-lg shadow-red-100 hover:bg-red-700 ring-4 ring-red-50"
                : "bg-purple-600 text-white shadow-lg shadow-purple-100 hover:bg-purple-700"
          }`}
        >
          {isChecking ? (
            <Loader2 className="animate-spin" size={18} />
          ) : isCompleted ? (
            <>
              <PlayCircle size={18} /> Watch Recording
            </>
          ) : isOngoing ? (
            <>
              <div className="w-2 h-2 bg-white rounded-full animate-ping" />
              Live Ongoing <ArrowRight size={16} />
            </>
          ) : (
            <>
              <Video size={18} /> Join Live Class <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const SessionSkeleton = () => (
  <div className="bg-white rounded-[32px] p-6 border border-slate-100">
    <div className="flex items-center gap-4 mb-6">
      <Skeleton variant="circular" width={56} height={56} />
      <div className="flex-1">
        <Skeleton variant="text" width="60%" height={24} />
        <Skeleton variant="text" width="40%" height={16} />
      </div>
    </div>
    <Skeleton
      variant="rectangular"
      height={80}
      sx={{ borderRadius: "16px", mb: 3 }}
    />
    <Skeleton variant="rectangular" height={50} sx={{ borderRadius: "16px" }} />
  </div>
);

export default JoinSession;
