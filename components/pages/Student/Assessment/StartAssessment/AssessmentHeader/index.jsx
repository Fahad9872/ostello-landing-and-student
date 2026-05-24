import React from 'react'
import Timer from './Timer/timer'

const AssessmentHeader = ({ name, duration }) => {

  return (
    <div
      className="flex justify-between items-center bg-white border-b border-[#E6EBF0] px-6 py-3 shadow-sm mb-3">

      <h1 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
        {name} Hello
      </h1>
      <Timer duration={duration} />
    </div>
  )
}

export default AssessmentHeader;
