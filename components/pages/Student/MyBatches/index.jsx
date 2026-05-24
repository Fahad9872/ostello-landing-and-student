import axios from 'axios';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { host } from '../../../../utils/constant';


const MyBatches = () => {
    const router = useRouter();

    const [batches, setBatches] = useState([]);
    const [batchType, setBatchType] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchBatches = async () => {
            const token = window.localStorage.getItem("ACCESS_TOKEN");

            const config = {
                headers: {
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*",
                    "Authorization": `Bearer ${token}`,
                }
            };
            try {
                const { data } = await axios.get(`${host}/onlineCourses?skip=0&limit=20&order_by=score&order=DESC&is_enrolled=true`, config);

                setBatches(data?.data);

            } catch (error) {
                console.error("Error fetching batches:", error);
            }
        };

        fetchBatches();
    }, []);

    // Filter batches based on batchType
    const filteredBatches = batches.filter(batch =>
        (batchType === "all" || batch.type === batchType) &&
        batch?.name.toLowerCase().includes(searchTerm.toLowerCase())

    );

    return (
        <div className="p-4 border border-[#EAECF0] rounded-lg">
            <h1 className="text-2xl font-semibold">My Purchases</h1>
            <span className="text-purple-600">{batches.length} Courses</span>

            {/* Filter Buttons */}
            <div className=' flex md:flex-row justify-between '>
                {/* <div className="mt-4 flex ">
                    <button
                        className={`px-4 py-2  border-2 border-[#EAECF0] rounded-l-md ${batchType === "all" ? "bg-purple-600 border-2 border-purple-600 text-white" : "bg-gray-200"}`}
                        onClick={() => setBatchType("all")}
                    >
                        All Purchases
                    </button>
                    <button
                        className={`px-4 py-2  border-y-2 border-[#EAECF0] ${batchType === "free" ? "bg-purple-600 border-2 border-purple-600 text-white" : "bg-gray-200"}`}
                        onClick={() => setBatchType("free")}
                    >
                        Free Batches
                    </button>
                    <button
                        className={`px-4 py-2  border-2 border-[#EAECF0] rounded-r-md ${batchType === "paid" ? "bg-purple-600 border-2 border-purple-600 text-white" : "bg-gray-200"}`}
                        onClick={() => setBatchType("paid")}
                    >
                        Paid Batches
                    </button>
                </div> */}

                {/* Search Bar */}
                {/* <input
                    type="text"
                    placeholder="Search"
                    className="mt-4 w-1/3 p-2 border border-[#EAECF0] rounded-md"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                /> */}
            </div>

            {/* Courses List */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredBatches.length > 0 ? (
                    filteredBatches.map((batch, index) => (
                   
                        <div key={index} className="border border-[#EAECF0] rounded-lg p-4 shadow-lg">
                            <img
                                src={batch?.image?.url}
                                alt="Course Thumbnail"
                                className="w-full h-40 object-cover rounded"
                            />
                            <h3 className="mt-2 text-lg font-semibold">{batch?.name}</h3>
                   
                            {/* <div className='flex flex-row justify-between items-center'>
                            <p className="text-gray-500  py-1 text-sm font-semibold">
                                Amount: {batch.amount === 0 ? "Free" : `₹${batch?.amount || "NA"}`}
                            </p>
                            <span
                                className={`mt-2 inline-block px-3 py-1 rounded-full text-xs ${batch?.amount === 0
                                    ? "bg-red-200 text-red-700"
                                    : "bg-green-200 text-green-700"
                                    }`}
                            >
                                {batch.amount === 0 ? "Free" : "Paid"}
                            </span>
                            </div>
                            <p className="text-gray-500">Payment Date: {batch?.paymentDate || "NA"}</p>
                            <p className="text-gray-500">Mentor: {batch.mentor || "NA"}</p>
                            */}
                            <button className="mt-4 w-full border border-purple-600  text-purple-600 p-2 rounded"
                            onClick={ () => {
                                router.push(`/student/courses/${batch?.id}`)
                            }}
                            >
                                View Details
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="col-span-1 sm:col-span-2 lg:col-span-4 text-center p-10">
                        <h1 className="text-2xl font-semibold text-gray-700">No Courses Available</h1>
                        <p className="text-gray-500 mt-2">You haven’t purchased any courses yet.</p>
                        <button className="mt-4 bg-purple-600 text-white px-6 py-2 rounded" onClick={() => { router.push("/cuet") }}>
                            Explore Courses
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
};

export default MyBatches;
