import React, { useState } from 'react';
import { skills, Tools } from './images/skills_data';
import { Icon } from '@iconify/react/dist/iconify.js';

const Skills = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [Showskills, setShowskills] = useState(true);

  return (
    <div className="skills-section flex flex-col md:flex-row justify-between items-center gap-10 px-10 py-20">
      
      {/* Left Section */}
      <div className="w-full md:w-1/2 flex flex-col gap-6 text-left relative">
        <p className="uppercase text-green-400 tracking-widest text-lg section-subtitle mr-6">My Skills</p>
        <h1 className="text-5xl font-extrabold leading-tight ml-3">
          What Skills  <br /> Do I Possess?
        </h1>
        <p className="text-lg leading-relaxed max-w-lg border-l-4 pl-4 border-green-600">
          I am a skilled software developer with expertise in full-stack web development and a strong interest in AI and ML technologies, bringing innovative solutions to life.
        </p>

        {/* Toggle Button */}
        <div className="relative w-[17rem] h-16 bg-[#163514f7] flex items-center justify-between rounded-full p-1 shadow-inner">
          <div
            className={`absolute top-1 left-1 h-14 w-32 rounded-full bg-[#358434] transition-all duration-500 ease-in-out ${
              Showskills ? 'translate-x-0' : 'translate-x-32'
            }`}
          ></div>
          <button
            onClick={() => setShowskills(true)}
            className={`relative z-10 w-32 h-14 font-extrabold text-xl rounded-full ${
              Showskills ? 'text-white bg-[#358434]' : 'text-white bg-[#163514f7]'
            }`}
          >
            Skills
          </button>
          <button
            onClick={() => setShowskills(false)}
            className={`relative z-10 w-32 h-14 font-extrabold text-xl rounded-full ${
              !Showskills ? 'text-white bg-[#358434]' : 'text-white bg-[#163514f7]'
            }`}
          >
            Tools
          </button>
        </div>
      </div>

      {/* Right Section */}
<div className="w-full md:w-1/2 grid grid-cols-4 gap-6">
  {(Showskills ? skills : Tools).map((item, index) => (
    <div
      key={index}
      className="w-28 h-28 flex items-center justify-center rounded-lg shadow-2xl hover:shadow-green-500 relative transition-all"
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <Icon
        icon={item.icon}
        className={`transition-all duration-500 ${
          hoveredIndex === index ? ' scale-125 ' : 'grayscale-0'
        }`}
        width="48"
        height="48"
      />
      {hoveredIndex === index && (
        <span className="absolute bottom-28 text-white font-bold text-sm align-text-top ">
          {item.name}
        </span>
      )}
    </div>
  ))}
</div>
    </div>
  );
};

export default Skills;
