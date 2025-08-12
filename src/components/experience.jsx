import React from 'react';
import expereince from './ExpereinceData';

const Experience = () => {
  return (
    <div className='experience-section py-12 px-4 text-white'>
      <h1 className=' font-bold mb-14 ml-8 text-cyan-50'>Experience</h1>

      <div className="relative border-l-4  border-green-500 ml-6">
        {expereince.map((item, index) => (
          <div key={index} className="mb-10 ml-6 relative">
            {/* Timeline Dot */}
            <div className="absolute w-4 h-4 bg-green-500 rounded-full -left-8 top-5 border-2 border-white" />

            <div className="p-6 bg-green-950 rounded-md shadow-2xl hover:shadow-lg transition">
              <h3 className='text-xl font-semibold text-green-400'>{item.name}</h3>
              <h4 className='text-md font-medium text-green-500'>{item.company}</h4>
              <p className='text-sm text-green-300 mb-2 underline'>{item.Year}</p>
              <ul className='list-disc list-inside text-gray-300 space-y-1'>
                {item.work.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
