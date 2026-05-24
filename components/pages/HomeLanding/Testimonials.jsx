import React, { useState } from 'react'
import Carousel from 'react-elastic-carousel'


const StudentsReview = [
    {
        id: 1,
        reviewtext: "The course was fantastic! I learned so much about web development, and the examples were very practical.",
        user: {
            name: "Tanmay",
            avatar: {
                url: "https://example.com/avatar1.jpg"
            }
        }
    },
    {
        id: 2,
        reviewtext: "I loved the interactive sessions and the way the instructor explained complex topics in a simple manner.",
        user: {
            name: "Ayesha",
            avatar: {
                url: "https://example.com/avatar2.jpg"
            }
        }
    },
    {
        id: 3,
        reviewtext: "The hands-on projects helped me a lot to understand the real-world applications of the concepts.",
        user: {
            name: "Ravi",
            avatar: {
                url: "https://example.com/avatar3.jpg"
            }
        }
    },
    {
        id: 4,
        reviewtext: "Great course with excellent resources! I would definitely recommend it to anyone looking to improve their coding skills.",
        user: {
            name: "Priya",
            avatar: {
                url: "https://example.com/avatar4.jpg"
            }
        }
    },
    {
        id: 5,
        reviewtext: "A very well-structured course. The support team was also very responsive to all my questions.",
        user: {
            name: "Vikram",
            avatar: {
                url: "https://example.com/avatar5.jpg"
            }
        }
    }
];


const Testimonials = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleDescription = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div className=' p-5'>
            <div className='flex flex-col items-center pb-8'>
                <div>
                    <h1 className=' font-medium text-xs p-2 rounded-2xl bg-[#EFF4F8B8] border border-[#DFE5EB] text-[#5B6D83] '>Testimonials </h1>
                </div>

                <h1 className=' font-bold text-4xl p-4 text-center '>Hear from Our Students </h1>
            </div>

            <Carousel
                itemsToShow={3}
                showArrows={false}
                loop={true}
                breakPoints={[
                    { width: 1, itemsToShow: 1 },
                    { width: 600, itemsToShow: 2 },
                    { width: 900, itemsToShow: 3 },
                ]}
            >
                {StudentsReview?.map((message) => (
                    <div
                        key={message.id}
                        className="bg-[#EAECF0] p-5 rounded-xl shadow-sm border-2 border-[#D0D0D0] flex flex-col justify-between  w-[360px] h-[180px]"
                    >
                        <p className="text-gray-700 mb-4 text-start">
                            {isExpanded
                                ? message?.reviewtext
                                : `${message?.reviewtext.split(" ").slice(0, 30).join(" ")}...`}
                            <button
                                className="text-[#7D23E0] ml-2"
                                onClick={toggleDescription}
                            >
                                {!isExpanded ? "Show more" : "Show less"}
                            </button>
                        </p>
                        <div className="flex items-center mt-4">
                            <img
                                src={message?.user?.avatar?.url}
                                alt={message?.user?.name}
                                className="w-12 h-12 rounded-full mr-4"
                            />
                            <div>
                                <h3 className="font-bold text-gray-900">{message?.user?.name}</h3>
                            </div>
                        </div>
                    </div>
                ))}
            </Carousel>

        </div>)
}

export default Testimonials