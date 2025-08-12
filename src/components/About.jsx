import React from 'react'
// import coder from "./images/coder.jpg"
import myself from "./images/me.jpg"

const About = () => {
  return (
    <>
    <div className="about-heading text-cyan-50">

      <h1>About Me ...</h1>
      {/* <p>________________</p> */}
    </div>
    <div className='about-section'>
      <div className="right-about">
        <img src={myself} alt="" />
      </div>
      <div className="left-about">
        <h2 className='text-green-400 uppercase text-xl'>Who Am I?</h2>
                <p className="text-lg leading-relaxed border-l-4 pl-4 border-green-600">

        <p>I’m Syed Shafi, a Computer Science Engineering undergraduate with a passion for building meaningful digital experiences. I specialize in full-stack web development, combining clean, responsive frontends with scalable backend systems. Alongside that, I explore Artificial Intelligence and Machine Learning to create intelligent, data-driven solutions for real-world challenges. I’m driven by curiosity, continuous learning, and a desire to push the boundaries of what technology can doI’m Syed Shafi, an undergraduate in Computer Science Engineering with a strong passion for building innovative tech solutions. I specialize in full-stack web development — crafting intuitive frontends with React and building scalable backend.

Alongside web development, I explore Artificial Intelligence and Machine Learning to solve real-world challenges through data-driven systems and intelligent automation. From developing predictive models to creating interactive web apps, I enjoy bridging the gap between software engineering and AI.

I'm a curious learner, always eager to explore new technologies, improve my skills, and take on challenges that push me forward.
        </p>
        </p>
       
        {/* <p>p> */}
        <div className='flex items-center justify-center gap-8 '>
        <button className='bg-green-800 w-[10rem] border-green-800 text-xl font-semibold hover:shadow-green-500 shadow-lg  about-btn transition-all btn'>Hire Me</button>
        <button className='bg-green-800 w-[10rem]  font-semibold text-xl btn'>Contact  Me</button>
        </div>
      </div>
    </div>
    </>
  )
}

export default About
