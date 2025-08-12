import React from 'react';
import { Icon } from '@iconify/react';
// import myself from './images/myself.png'; // transparent PNG
import my from "./images/my-img.jpg"

const HeroPage = () => {
  return (
    <div className="flex  flex-col md:flex-row gap-5 min-h-screen px-8  text-white heropage">
      <div className="text-left w-1/2">
        <p className="text-lg text-gray-400">Hello, I'm</p>
        <h1 className="text-4xl font-bold">Syed Shafi</h1>
        <h2 className="text-2xl text-green-400 font-semibold">Full Stack Developer | AI Enthusiast</h2>
        <p className="mt-4 text-gray-300">
          I'm a full-stack developer skilled in building scalable web applications with clean and responsive UIs. I explore AI/ML to develop intelligent solutions that tackle real-world problems. From designing robust APIs to implementing predictive models, I enjoy bridging software engineering with data-driven innovation. Always curious, always building
        </p>

        <div className="flex gap-4 mt-6 text-2xl text-green-500">
          <a href="#"><Icon icon="mdi:github"width={30}  className= "text-green-500  hover:text-black shadow-green-400" /></a>
          <a href="#"><Icon icon="mdi:instagram"width={30}  className="text-green-500 hover:text-[#E1306C]" /></a>
          <a href="#"><Icon icon="mdi:linkedin" width={30} className="text-green-500 hover:text-[#0077B5]" /></a>
        </div>

        <div className="mt-6 flex gap-4">
          <button className="bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 capitalize btn">Get In touch</button>
          
        </div>
      </div>
      {/* Profile with glowing background */}
      <div className="relative w-72 h-72 rounded-full p-1 glow-green">
  <div className="w-full h-full rounded-full  flex items-center justify-center">
    <img
      src={my}
      alt="Myself"
      className="w-72 h-72 object-cover rounded-full"
    />
  </div>
</div>


      {/* Text and Links */}
    </div>
  );
};

export default HeroPage;
