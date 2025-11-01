// fixed top-0 right-0 left-0 z-2
import React, { useState } from "react";
import { IoMailSharp } from "react-icons/io5";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="border-b border-gray-600">
      {/* container div */}
      <div className="flex justify-between items-center max-w-7xl mx-auto p-6 relative">
        {/* left side */}
        <div className="z-50 flex items-center space-x-2 container">
          <span>
            <IoMailSharp />
          </span>
          <span>asifbadsha98@gmail.com</span>
        </div>
        {/* right side : descktop navigation */}
        <div className="hidden md:block">
          <ul className="flex space-x-3">
            <li>
              <a href="#" className="text-gray-300 hover:text-white">
                LinkedIn
              </a>
              <span className="text-gray-300 ml-2">/</span>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white">
                Dribble
              </a>
              <span className="text-gray-300 ml-2">/</span>
            </li>
            <li>
              <a href="#" className="text-gray-300 hover:text-white">
                Instagram
              </a>
            </li>
          </ul>
        </div>
        {/* mobile menu button */}
        <div className="z-50 md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <div
            className={`w-6 h-0.5 bg-gray-300 transition-all ${
              menuOpen ? "rotate-50 translate-y-2" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-gray-300 my-1.5 transition-all ${
              menuOpen ? "opacity-0" : ""
            }`}
          ></div>
          <div
            className={`w-6 h-0.5 bg-gray-300 transition-all ${
              menuOpen ? "-rotate-50 -translate-y-2" : ""
            }`}
          ></div>
        </div>
        {/* mobile navbar after toggling nav button  */}
        <div
          className={`z-50 md:hidden absolute top-full left-0 w-full bg-black text-center transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-screen py-12" : "max-h-0 py-0"
          }`}
        >
          <ul className="space-y-8">
            <li>
              <a onClick={() => setMenuOpen(false)} href="#" className="block text-gray-300 hover:text-white">
                LinkedIn
              </a>
            </li>
            <li>
              <a onClick={() => setMenuOpen(false)} href="#" className="block text-gray-300 hover:text-white">
                Dribbble
              </a>
            </li>
            <li>
              <a onClick={() => setMenuOpen(false)} href="#" className="block text-gray-300 hover:text-white">
                Instagram
              </a>
            </li>
          </ul>
        </div>
        {/* dropshadow */}
        {menuOpen && (
          <div
            className="fixed left-0 right-0 top-[72px] bottom-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setMenuOpen(false)}
          ></div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

//new concepts
//1. top-full in position
