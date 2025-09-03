import React from "react"
import profilePic from "../assets/ff.jpg"; // <-- Halkan gali sawirkaaga

export default function Hero() {
  return (
    <section id="home" className="h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-pink-50 to-white px-6 md:px-20">
      
      {/* Left: Text */}
      <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
          Hello, I'm <span className="text-pink-500">Falis</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
          I am a passionate <span className="text-pink-500 font-semibold">Full-Stack Developer</span> crafting modern, responsive, and user-friendly websites.
          I combine <span className="text-pink-500">design</span> and <span className="text-pink-500">technology</span> to create impactful digital experiences.
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <a
            href="#contact"
            className="bg-pink-500 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-pink-600 transition transform hover:-translate-y-1"
          >
            Contact Me
          </a>
          <a
            href="#projects"
            className="bg-white border-2 border-pink-500 text-pink-500 px-6 py-3 rounded-xl shadow hover:bg-pink-50 transition transform hover:-translate-y-1"
          >
            View Projects
          </a>
        </div>
      </div>

      {/* Right: Profile Image */}
      <div className="md:w-1/2 flex justify-center">
        <div className="relative w-64 h-64 md:w-80 md:h-80">
          <img
            src={profilePic} // <-- Halkan gali sawirkaaga
            alt="Falis Hussien"
            className="w-full h-full rounded-full object-cover shadow-2xl border-4 border-pink-300"
          />
          {/* Optional: Decorative Circle */}
          <div className="absolute -bottom-6 -right-6 w-24 h-24 border-4 border-pink-200 rounded-full animate-pulse"></div>
        </div>
      </div>

    </section>
  );
}
