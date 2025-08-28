import React, { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full h-[10vh] bg-black flex justify-between items-center px-6 md:px-20">
      {/* Logo */}
      <h1 className="font-semibold text-xl md:text-2xl text-sky-600">
        <span className="text-gray-400">Shahzeb.</span>khan
      </h1>

      {/* Desktop Menu */}
      <nav className="hidden md:flex gap-10">
        <h2 className="text-gray-400 hover:text-sky-600 cursor-pointer"><a href="#home">Home</a></h2>
          <h2 className="text-gray-400 hover:text-sky-600 cursor-pointer"><a href="#about">About</a></h2>
          <h2 className="text-gray-400 hover:text-sky-600 cursor-pointer"><a href="#projects">Projects</a></h2>
          <h2 className="text-gray-400 hover:text-sky-600 cursor-pointer"><a href="#contact">Contact</a></h2>
      </nav>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden text-gray-400 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* Hamburger icon */}
        {isOpen ? (
          <span className="text-2xl">✖</span>
        ) : (
          <span className="text-2xl">☰</span>
        )}
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-[10vh] right-0 w-1/2 bg-black flex flex-col items-center py-6 gap-6 md:hidden shadow-lg">
          <h2 className="text-gray-400 hover:text-sky-600 cursor-pointer"><a href="#home">Home</a></h2>
          <h2 className="text-gray-400 hover:text-sky-600 cursor-pointer"><a href="#about">About</a></h2>
          <h2 className="text-gray-400 hover:text-sky-600 cursor-pointer"><a href="#">Projects</a></h2>
          <h2 className="text-gray-400 hover:text-sky-600 cursor-pointer"><a href="#">Contact</a></h2>
          
        </div>
      )}
    </header>
  );
};

export default Header;
