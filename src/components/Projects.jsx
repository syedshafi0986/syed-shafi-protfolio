import React, { useState } from 'react';
import { projects } from './projects_data';
import { Icon } from '@iconify/react';

const Projects = () => {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  return (
    <div className='project-section relative text-white px-5  mt-10'>
      <h2 className='text-green-400 uppercase text-sm mb-2 section-subtitle top-6'>My Projects</h2>
      <h1 className='text-4xl font-bold '>Projects I have Built So Far...</h1>
      <h2 className='text-xl  text-gray-400'>Check out my college journey creations!</h2>

      <div className="flex flex-col lg:flex-row items-center gap-10 shadow-2xl h-[28rem] w-full">
        {/* Left Side */}
        <div className='lg:w-1/2 w-full space-y-4 px-6'>
          <div className="bg-green-700 text-white font-bold w-fit px-4 py-1 rounded-md text-lg">
            {selected + 1 < 10 ? `0${selected + 1}` : selected + 1}
          </div>

          <h2 className='text-3xl font-semibold'>
            {project.title}
          </h2>

          <p className='text-gray-400'>
            {project.shortDescription}
          </p>
          <p className='text-gray-400'>
            {project.fullDescription}
          </p>

          <div className='flex gap-2 flex-wrap text-green-400 text-sm'>
            {project.techStack.map((tech, i) => (
              <span key={i} className='bg-green-800 rounded-md w-fit px-2 py-2'>{tech}{i < project.techStack.length - 1 }</span>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 mt-4">
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noreferrer"
                className="bg-green-500 hover:bg-white hover:text-black p-2 rounded-full transition-colors">
                <Icon icon="ph:arrow-up-right-bold" className='text-white' width="22" />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer"
                className="bg-[#1a1a1a] hover:bg-white hover:text-black p-2 rounded-full transition-colors">
                <Icon icon="mdi:github" width="22" />
              </a>
            )}
          </div>
        </div>

        {/* Right Side (Image) */}
        <div className='lg:w-1/2 w-76 h-64 flex justify-center relative'>
          <img
            src={project.Image}
            alt={project.title}
            className='rounded-lg  pr-5 '
          />
          {/* Navigation Arrows */}
          <div className='absolute bottom-[-3.5rem]  right-4 flex gap-2'>
            <button
              onClick={() => setSelected((prev) => (prev === 0 ? projects.length - 1 : prev - 1))}
              className='bg-green-500 hover:bg-green-400 p-2 rounded-full text-black font-bold'
            >
              ‹
            </button>
            <button
              onClick={() => setSelected((prev) => (prev + 1) % projects.length)}
              className='bg-green-500 hover:bg-green-400 p-2 rounded-full text-black font-bold'
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
