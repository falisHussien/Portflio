import React from "react";
import profilePic from "../assets/ff.jpg"; // sawirkaaga

export default function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-20 bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-10">

        {/* Left: Profile Image */}
        <div className="flex justify-center md:justify-start md:w-1/3">
          <img
            src={profilePic}
            alt="Falis Hussien"
            className="w-48 h-48 md:w-64 md:h-64 rounded-full shadow-2xl border-4 border-pink-300 object-cover"
          />
        </div>

        {/* Right: Text + Skills */}
        <div className="md:w-2/3 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-6">
            Hi! I'm <span className="font-semibold text-pink-500">Falis Hussien</span>, a passionate full-stack web developer who loves creating <span className="text-pink-500 font-semibold">beautiful, functional, and user-friendly websites</span>.
            I combine <span className="text-pink-500">design</span> and <span className="text-pink-500">technology</span> to build impactful digital experiences.
          </p>

          {/* Skills */}
          <h3 className="text-2xl font-semibold mb-4 text-gray-900">Skills</h3>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full shadow-sm">HTML</span>
            <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full shadow-sm">CSS</span>
            <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full shadow-sm">JavaScript</span>
            <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full shadow-sm">React</span>
            <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full shadow-sm">Node.js</span>
            <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full shadow-sm">Tailwind CSS</span>
            <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full shadow-sm">Photoshop</span>
           
          </div>
        </div>

      </div>
    </section>
  );
}
