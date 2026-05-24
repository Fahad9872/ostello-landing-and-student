import React, { useState } from "react";
import { Box, Modal, TextField } from "@mui/material";
import { IoCallOutline } from "react-icons/io5";
import { isEmpty } from "lodash";
import toast from "react-hot-toast";
import { host } from "../../../utils/constant";
import axios from "axios";

const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    bgcolor: "background.paper",
    borderRadius: "10px",
    backgroundColor: "white",
    color: "black",
    boxShadow: 24,
    p: 3,
    width: 400,
};

const ScheduleCall = ({ type, onClose }) => {
    const [modal, setModal] = useState(true);
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [query, setQuery] = useState("");
    const [isCompleted, setIsCompleted] = useState((false));

    const handleCloseModal = () => {
        onClose();
        setModal(false);
    };

    const handleScheduleCall = async () => {

        if (isEmpty(date) || isEmpty(time) || isEmpty(query)) {
            toast.error("Please add every field first");
            return;
        }

        // Format the preferred resolution time (date + time)
        const preferredResolutionTime = `${date}T${time}:00+05:30`;

        const requestData = {
            type: "general",
            subject: "First Ticket",
            description: query,
            preferred_resolution_time: preferredResolutionTime,
        };

        console.log("REQUESTED SCHEDULE CALL", requestData);
        const token = window.localStorage.getItem("ACCESS_TOKEN");

        const config = {
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Authorization": `Bearer ${token}`,
            }
        };

        try {
            // Make the API call using fetch
            const response = await axios.post(`${host}/support`,  requestData,config);
            console.log("Response", response);
            toast.success("Call scheduled successfully!");
            setIsCompleted(true);
        } catch (error) {
            conso
            // Handle error
            toast.error(error.message || "Something went wrong. Please try again later.");
        }
    };

    return (
        <div>
        {
            !isCompleted ? 
            <Modal open={modal} onClose={handleCloseModal}>
                <Box sx={style} className="h-[100vh] sm:w-96 sm:max-w-full sm:h-auto">
                    <div className="relative pb-6">
                        <div className="absolute top-1 left-1 border-2 rounded-md p-2">
                            <IoCallOutline className="text-gray-600 text-2xl" />
                        </div>
                        <button
                            onClick={handleCloseModal}
                            className="absolute top-1 right-3 text-gray-600 hover:text-black text-2xl"
                        >
                            ✕
                        </button>
                    </div>
                    <div className="px-2 py-10  md:py-0">
                        <h2 className="text-xl font-semibold mt-10">Schedule a Call with Our CUET Expert?</h2>
                        <p className="text-sm text-[#535862]">Support time will be 09:00 AM to 09:00 PM</p>

                        <div className="flex gap-4 mt-4 flex-col sm:flex-row">
                            {/* Date */}
                            <div className="mb-4 flex-1">
                                <p className="text-[14px] text-[#2A2A2A] font-medium">Date</p>
                                <input
                                    onChange={(e) => {
                                        setDate(e.target.value);
                                    }}
                                    value={date}
                                    type="date"
                                    placeholder="DD/MM/YY"
                                    className="mt-2 p-2 w-full border border-[#EEEEEE] rounded-lg focus:outline-none"
                                />
                            </div>
                            <div className="mb-4 flex-1">
                                <p className="text-[14px] text-[#2A2A2A] font-medium">Time</p>
                                <input
                                    onChange={(e) => {
                                        setTime(e.target.value);
                                    }}
                                    value={time}
                                    type="time"
                                    placeholder="HH:MM"
                                    className="mt-2 p-2 w-full border border-[#EEEEEE] rounded-lg focus:outline-none"
                                />
                            </div>
                        </div>
                        <div className="mb-4 py-4 md:py-auto">
                            <p className="text-[14px] text-[#2A2A2A] font-medium">Write your Query?</p>
                            <TextField
                                multiline
                                rows={5}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                fullWidth
                                className="mt-2 p-2 w-full border border-[#EEEEEE] rounded-lg focus:outline-none"
                            />
                        </div>

                        <div className="flex justify-between gap-4 mt-5 flex-col sm:flex-row">
                            <button
                                onClick={handleCloseModal}
                                className="font-medium text-base text-black border-2 border-[#D5D7DA] p-2 rounded-md w-full sm:w-1/2"
                            >
                                Cancel
                            </button>
                            <button
                                className="bg-[#7D23E0] font-medium text-base text-white w-full sm:w-1/2 rounded-md  p-2  sm:mt-0"
                                onClick={() => { handleScheduleCall(); }}
                            >
                                Schedule Call
                            </button>
                        </div>
                    </div>
                </Box>
            </Modal>
            :

            <Modal open={modal} onClose={handleCloseModal}>
                <Box sx={style} className="  w-80  sm:w-96 sm:max-w-full sm:h-auto">
                    <div className="relative pb-6">
                        <div className="absolute left-[120px] md:left-[150px]  border-2 rounded-md p-2">
                            <IoCallOutline className="text-gray-600 text-2xl" />
                        </div>

                    </div>
                    <div className="px-2  md:py-0 text-center">
                        <h2 className="text-xl font-bold mt-10 py-4 ">Your Call Scheduled Successfully!!</h2>
                        <p className="text-sm text-[#535862] text-center">Your call is confirmed for January 20, 2025, at 09:00 AM. Our counselor will reach out to you shortly. Stay tuned! 📞</p>




                        <div className="flex justify-between gap-4 mt-5 flex-col sm:flex-row">

                            <button
                                className="bg-[#7D23E0] font-medium text-base text-white w-full rounded-md  p-2  sm:mt-0"
                                onClick={handleCloseModal}
                            >
                                Back to home
                            </button>
                        </div>
                    </div>
                </Box>
            </Modal>
        }
        </div>
    );
};

export default ScheduleCall;
