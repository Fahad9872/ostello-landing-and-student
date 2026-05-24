import { useEffect, useState, useRef } from "react";
import { IoMdSend } from "react-icons/io";
import { db, onValue, push, ref, set } from "../../../../../lib/firebaseConfig";


const LiveChat = ({ userId, userName, lectureId }) => {
    const [messages, setMessages] = useState([]);
    const [messageText, setMessageText] = useState("");
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const messagesRef = ref(db, `chat_rooms/${lectureId}/messages`);

        const unsubscribe = onValue(messagesRef, (snapshot) => {
            if (snapshot.exists()) {
                const messagesData = snapshot.val();
                const messagesArray = Object.keys(messagesData).map((key) => ({
                    id: key,
                    ...messagesData[key],
                }));
                const sortedMessages = messagesArray.sort((a, b) => a.timestamp - b.timestamp);
                setMessages(sortedMessages);
                console.log(messages);
            }
        });

        return () => unsubscribe();
    }, [lectureId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async () => {
        if (messageText.trim() === "") return;

        const messagesRef = ref(db, `chat_rooms/${lectureId}/messages`);
        const newMessageRef = push(messagesRef);

        await set(newMessageRef, {
            sender: userId,
            sender_name: userName,
            message: messageText,
            timestamp: Date.now(),
        });

        setMessageText("");
    };


    return (
        <div className="flex flex-col w-full h-[600px] bg-white shadow-lg rounded-md border border-[#E6EBF0]">
            {/* Chat Header */}
            <div className=" text-lg font-semibold p-4 rounded-t-2xl flex flex-col border-b border-[#E6EBF0]">
                <span>Live Chat</span>
                <span className="text-base text-[#787878]">Total Members</span>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-100">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.sender === userId ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`p-3 max-w-xs  rounded-lg shadow-md ${msg.sender === userId ? "text-white bg-purple-500 text-right" : "bg-gray-300 text-[#000000] "
                                }`}
                        >
                            <p className="text-xs font-semibold opacity-80">
                                {msg.sender === userId ? "You" : msg?.sender_name}
                            </p>
                            <p>{msg.message}</p>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="flex items-center p-3 py-5 border-t border-[#E6EBF0] bg-white rounded-b-md ">
                <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 p-2 border border-[#E6EBF0] rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                    onClick={() => { sendMessage() }}
                    className="ml-3 bg-purple-500 text-white p-2 rounded-full hover:bg-purple-600 transition-all"
                >
                    <IoMdSend />
                </button>

            </div>
        </div>
    );
};

export default LiveChat;
