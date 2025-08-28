import React, { useEffect, useState } from "react";

const roles = [
  { text: "Shahzeb Khan", color: "text-sky-600" },
  { text: "Web Developer", color: "text-green-500" },
  { text: "Frontend Developer", color: "text-yellow-500" },
  { text: "React Developer", color: "text-pink-500" },
];

const Home = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000); // change every 2s
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      id="home"
      className="w-full min-h-screen flex items-center justify-center bg-black px-4"
    >
      <div className="flex flex-col items-center gap-6 w-full max-w-3xl bg-black p-6 md:p-10 rounded-lg">

        {/* Heading */}
        <h1 className="font-semibold text-3xl sm:text-4xl md:text-5xl text-center text-white">
          Hi, I'm{" "}
          <span className={`${roles[index].color}`}>
            {roles[index].text}
          </span>
        </h1>

        {/* Paragraph */}
        <p className="px-4 md:px-10 py-4 text-gray-500 text-center text-sm sm:text-base md:text-lg">
          I'm a full-stack developer who loves creating clean, scalable web applications.
          My goal is to build solutions that offer both exceptional performance
          and a delightful user experience.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-2">
          <button className="border bg-sky-600 px-4 py-2 rounded text-gray-300 hover:bg-sky-700 transition">
            <a
              href="https://github.com/shahzebup123-del/Growly-frontend"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Projects
            </a>
          </button>
          <button className="border px-4 py-2 rounded text-gray-400 hover:bg-gray-700 transition">
            <a
              href="https://www.linkedin.com/in/shahzeb-khan-9b6558254"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact Me
            </a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
