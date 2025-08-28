import React from "react";

const Projects = () => {
  return (
    <div
      id="projects"
      className="w-full min-h-screen flex flex-col items-center justify-center bg-black px-6 py-16"
    >
      {/* Section Heading */}
      <h1 className="text-sky-500 font-semibold text-3xl md:text-4xl mb-14 text-center">
        Featured Projects
      </h1>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl">
        {/* Card 1 */}
        <div className="border border-gray-800 w-full h-[35vh] text-start rounded-2xl p-6 shadow-lg hover:shadow-sky-700 transition">
          <h1 className="font-semibold mb-2 text-xl text-gray-100">Expansecoamos website</h1>
          <p className="text-gray-500 text-sm mb-6">
            Designed and developed a responsive website for Expanse Cosmos, a space-focused platform, using modern web technologies to deliver an engaging and user-friendly experience.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              React
            </span>
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              Node.js
            </span>
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              AWS
            </span>
          </div>
          <button className="border px-5 py-2 rounded-lg text-sky-500 hover:bg-sky-700 transition">
            <a
              href="https://github.com/shahzebup123-del/Growly-frontend"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </button>
        </div>

        {/* Card 2 */}
        <div className="border border-gray-800 w-full h-[35vh] text-start rounded-2xl p-6 shadow-lg hover:shadow-sky-700 transition">
          <h1 className="font-semibold mb-2 text-xl text-gray-100">Sentiment Analysis</h1>
          <p className="text-gray-500 text-sm mb-6">
           Built a Flipkart reviews sentiment analysis model using Python and ML libraries to classify customer feedback into sentiments.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              Python
            </span>
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              TensorFlow
            </span>
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              Django
            </span>
          </div>
          <button className="border px-5 py-2 rounded-lg text-sky-500 hover:bg-sky-700 transition">
            <a
              href="https://github.com/shahzebup123-del/Growly-frontend"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project 
            </a>
          </button>
        </div>

        {/* Card 3 */}
        <div className="border border-gray-800 w-full h-[35vh] text-start rounded-2xl p-6 shadow-lg hover:shadow-sky-700 transition">
          <h1 className="font-semibold mb-2 text-xl text-gray-100">E-Commerce Clone</h1>
          <p className="text-gray-500 text-sm mb-6">
            Flipkart-inspired clone with product listings, search functionality,
            and user authentication.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              React
            </span>
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              Express
            </span>
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              MongoDB
            </span>
          </div>
          <button className="border px-5 py-2 rounded-lg text-sky-500 hover:bg-sky-700 transition">
            <a
              href="https://github.com/shahzebup123-del/Growly-frontend"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </button>
        </div>

        {/* Card 4 */}
        <div className="border border-gray-800 w-full h-[35vh] text-start rounded-2xl p-6 shadow-lg hover:shadow-sky-700 transition">
          <h1 className="font-semibold mb-2 text-xl text-gray-100">Portfolio Website</h1>
          <p className="text-gray-500 text-sm mb-6">
            A responsive personal portfolio showcasing projects, skills, and
            contact information.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              HTML
            </span>
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              CSS
            </span>
            <span className="border rounded-xl text-sky-500 px-3 text-sm py-1">
              JavaScript
            </span>
          </div>
          <button className="border px-5 py-2 rounded-lg text-sky-500 hover:bg-sky-700 transition">
            <a
              href="https://github.com/shahzebup123-del/Growly-frontend"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Projects;
