import React from 'react';

const EducationCard = ({ year, course, clg, percentage, align }) => {
  const isLeft = align === 'left';

  return (
    <div className={`relative flex gap-6 ${isLeft ? 'justify-start' : 'justify-end'} w-full`}>
      {/* Line connector dot */}
      <div className="absolute left-1/2 transform -translate-x-1/2 top-4 z-10">
        <div className="w-4 h-4 bg-green-500 rounded-full border-4 border-white"></div>
      </div>

      {/* Card */}
      <div className={`w-full sm:w-1/2 bg-[#043315c9] p-5  rounded-lg shadow-2xl
        ${isLeft ? ' ml-[-0.8rem]' : ' mr-[-0.8rem]'}`}>
        <p className="text-sm text-green-400">{year}</p>
        <h3 className="text-lg font-semibold text-white">{course}</h3>
        <p className="text-sm text-gray-300">{clg}</p>
        <p className="text-sm text-gray-400">{percentage}</p>
      </div>
    </div>
  );
};

export default EducationCard;
