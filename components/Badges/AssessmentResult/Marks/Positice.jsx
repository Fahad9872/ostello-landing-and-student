import React from 'react'

const Positive = ({marks}) => {
    return (
        <p className="text-[#027A48]  text-center capitalize font-bold rounded-full bg-green-100 p-1.5 px-2 text-sm  max-w-28">
            + {marks} Marks
        </p>
    )
}

export default Positive
