import React, { useEffect, useState, useRef, useCallback } from "react";
import { db, onValue, push, ref } from "lib/firebaseConfig";
import { remove } from "firebase/database"; // <--- Add this line
import {
  FaDownload,
  FaFileAlt,
  FaFilePdf,
  FaFileImage,
  FaFileWord,
  FaTrash,
  FaPaperPlane,
} from "react-icons/fa";
import { LuLoader2 } from "react-icons/lu";
import toast from "react-hot-toast";
import { AiOutlineClose, AiOutlineEye } from "react-icons/ai";

// Utility for deterministic avatar colors
const stringToColor = (str = "") => {
  let hash = 0;
  for (let i = 0; i < str.length; i++)
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  let color = "#";
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xff;
    color += ("00" + value.toString(16)).substr(-2);
  }
  return color;
};

const LiveSessionChat = ({
  userId,
  userName,
  lectureId,
  classDetails,
  isEducator = false,
}) => {
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [activeTab, setActiveTab] = useState("messages");
  const messagesEndRef = useRef(null);

  // 1. Real-time Message Listener
  useEffect(() => {
    if (!lectureId) return;
    const messagesRef = ref(db, `chat_rooms/${lectureId}/messages`);
    const unsub = onValue(messagesRef, (snap) => {
      if (!snap.exists()) return setMessages([]);
      const arr = Object.entries(snap.val()).map(([id, v]) => ({ id, ...v }));
      setMessages(arr.sort((a, b) => a.timestamp - b.timestamp));
    });
    return unsub;
  }, [lectureId]);

  // 2. Auto-scroll to bottom
  // --- REPLACE YOUR OLD AUTO-SCROLL EFFECT WITH THIS ---
  useEffect(() => {
    // 1. Find the specific message tracking box div element
    const chatContainer = messagesEndRef.current?.parentElement;

    if (chatContainer) {
      // 2. Adjust ONLY the inner container scroll offset position
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  }, [messages, activeTab]); // Keeps chat container focused without hijacking parent page scroll position

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim() || !lectureId) return;

    try {
      await push(ref(db, `chat_rooms/${lectureId}/messages`), {
        sender: userId,
        sender_name: userName || "User",
        message: messageText.trim(),
        timestamp: Date.now(),
        role: isEducator ? "educator" : "student",
      });
      setMessageText("");
    } catch (err) {
      toast.error("Failed to send message");
    }
  };

  const deleteMessage = async (msgId) => {
    try {
      await remove(ref(db, `chat_rooms/${lectureId}/messages/${msgId}`));
      toast.success("Message removed");
    } catch (err) {
      toast.error("Permission denied");
    }
  };

  const renderMessages = () => (
    <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50/50 custom-scrollbar">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
          <FaFileAlt size={40} className="mb-3" />
          <p className="text-sm font-medium">
            No messages yet. Start the conversation!
          </p>
        </div>
      ) : (
        messages.map((msg) => {
          const isMe = msg.sender === userId;
          const isEdu = msg.role === "educator";
          const bgColor = stringToColor(msg.sender_name);

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                isMe ? "flex-row-reverse" : "flex-row"
              }`}
            >
              {/* Avatar */}
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-black shadow-sm shrink-0 border-2 border-white"
                style={{ backgroundColor: bgColor }}
              >
                {msg.sender_name?.[0].toUpperCase()}
              </div>

              {/* Message Content */}
              <div
                className={`flex flex-col max-w-[75%] ${
                  isMe ? "items-end" : "items-start"
                }`}
              >
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">
                    {isMe ? "You" : msg.sender_name}
                  </span>
                  {isEdu && (
                    <span className="bg-violet-100 text-violet-600 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                      Educator
                    </span>
                  )}
                  <span className="text-[9px] text-slate-400 font-medium">
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                <div
                  className={`relative group p-3 rounded-2xl text-[13px] leading-relaxed shadow-sm transition-all ${
                    isMe
                      ? "bg-violet-600 text-white rounded-tr-none"
                      : isEdu
                        ? "bg-white border-2 border-violet-100 text-slate-800 rounded-tl-none shadow-violet-50"
                        : "bg-white border border-slate-100 text-slate-700 rounded-tl-none"
                  }`}
                >
                  {msg.message}

                  {/* Delete Button (Visible to educator or sender on hover) */}
                  {/* {(isEducator || isMe) && (
                    <button
                      onClick={() => deleteMessage(msg.id)}
                      className={`absolute -top-2 ${
                        isMe ? "-left-6" : "-right-6"
                      } p-1.5 bg-white text-red-400 rounded-full shadow-md opacity-0 group-hover:opacity-100 hover:text-red-600 transition-all`}
                    >
                      <FaTrash size={10} />
                    </button>
                  )} */}
                </div>
              </div>
            </div>
          );
        })
      )}
      <div ref={messagesEndRef} />
    </div>
  );

  const [previewMedia, setPreviewMedia] = useState(null);

  const isVideo = (url) => url?.match(/\.(mp4|webm|ogg|mov)$/i);
  const isPDF = (url) => url?.toLowerCase().includes(".pdf");

  const renderFiles = () => {
    const files = classDetails?.files || [];
    const getIcon = (name) => {
      const ext = name?.split(".").pop().toLowerCase();
      if (ext === "pdf") return <FaFilePdf className="text-red-500" />;
      if (["jpg", "png", "jpeg"].includes(ext))
        return <FaFileImage className="text-blue-500" />;
      if (["doc", "docx"].includes(ext))
        return <FaFileWord className="text-indigo-600" />;
      return <FaFileAlt className="text-slate-400" />;
    };

    return (
      <div className="flex-1 overflow-y-auto min-h-[500px] p-5 bg-slate-50/50">
        <header className="mb-6">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">
            Resources
          </h3>
          <p className="text-[11px] text-slate-500 font-medium">
            Materials shared for this lecture
          </p>
        </header>

        {files.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100">
              <FaFileAlt className="text-slate-200" size={24} />
            </div>
            <p className="text-slate-400 text-sm italic">
              No materials uploaded yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {files.map((file, idx) => (
              <div key={idx}>
                <div className="group flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-violet-200 hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-4 overflow-hidden">
                    <div className="text-2xl p-2 bg-slate-50 rounded-xl group-hover:bg-violet-50 transition-colors">
                      {getIcon(file.name)}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-slate-700 truncate tracking-tight">
                        {file.name}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">
                        Lecture Asset
                      </p>
                    </div>
                  </div>
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-violet-600 hover:text-white shadow-sm transition-all active:scale-90"
                  >
                    <FaDownload size={14} />
                  </a>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setPreviewMedia(file.url)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-violet-600 transition-all shadow-md shadow-slate-200 active:scale-95"
                  >
                    <AiOutlineEye size={14} /> View
                  </button>
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noreferrer"
                    download
                    className="p-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all active:scale-90 border border-slate-200"
                  >
                    <FaDownload size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col w-full h-full bg-white rounded-[2rem] overflow-hidden border border-slate-100 ring-1 ring-black/5">
      {/* Tab Switcher */}
      <div className="p-3 bg-white/80 backdrop-blur-md border-b border-slate-50 flex items-center gap-1">
        {["messages", "files"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] transition-all duration-300 ${
              activeTab === tab
                ? "bg-slate-900 text-white shadow-lg"
                : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-0 relative">
        {activeTab === "messages" ? renderMessages() : renderFiles()}
      </div>

      {/* --- MEDIA PREVIEW MODAL --- */}
      {previewMedia && (
        <div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300"
          onClick={() => setPreviewMedia(null)}
        >
          <button
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-[210]"
            onClick={() => setPreviewMedia(null)}
          >
            <AiOutlineClose size={24} />
          </button>

          <div
            className="relative w-full max-w-4xl h-[80vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {isPDF(previewMedia) ? (
              <iframe
                src={`https://docs.google.com/viewer?url=${encodeURIComponent(previewMedia)}&embedded=true`}
                className="w-full h-full rounded-2xl bg-white shadow-2xl border-none"
              />
            ) : isVideo(previewMedia) ? (
              <video
                src={previewMedia}
                controls
                autoPlay
                className="max-w-full max-h-full rounded-2xl shadow-2xl"
              />
            ) : (
              <img
                src={previewMedia}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                alt="Preview"
              />
            )}
          </div>
        </div>
      )}

      {/* Input Area (Only for messages) */}
      {activeTab === "messages" && (
        <div className="p-4 bg-white border-t border-slate-50">
          <form
            onSubmit={handleSendMessage}
            className="relative flex items-center group"
          >
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Message your classroom..."
              className="w-full pl-6 pr-14 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-violet-500/20 transition-all font-medium text-[13px] text-slate-700"
            />
            <button
              type="submit"
              disabled={!messageText.trim()}
              className="absolute right-2 p-3 bg-slate-900 text-white rounded-xl hover:bg-violet-600 disabled:bg-slate-200 disabled:text-slate-400 shadow-xl transition-all active:scale-95 flex items-center justify-center"
            >
              <FaPaperPlane size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default LiveSessionChat;
