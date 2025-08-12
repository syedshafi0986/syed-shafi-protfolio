import React from 'react';
import EducationCard from './education_card';

const educationData = [
  {
    year: "2021-2025",
    course: "Bachelor of Engineering(B.E) in Computer Science Engineering",
    clg: "Osmania University",
    percentage: "CGPA: 8.19/10"
  },
  {
    year: "2019-2021",
    course: "Intermediate - MPC (Maths, Physics, Chemistry)",
    clg: "Narayana Junior College",
    percentage: "Percentage: 97.2%"
  }
];

const Education = () => {
  return (
    <div className="relative py-12 px-4 sm:px-8 education">
      <h2 className="text-xl text-green-500 uppercase text-center mb-2">My Resume</h2>
      <h1 className="text-3xl text-cyan-50 text-center font-bold mb-8">Education</h1>

      <div className="relative">
        {/* Center vertical line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-500 z-0"></div>

        {/* Timeline cards */}
        <div className="flex flex-col gap-12">
          {educationData.map((item, index) => (
            <EducationCard
              key={index}
              year={item.year}
              course={item.course}
              clg={item.clg}
              percentage={item.percentage}
              align={index % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;
