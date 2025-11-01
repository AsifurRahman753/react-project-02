import React from "react";
import profileImg from "../assets/profilePic.jpg";
import { motion } from "framer-motion";
import {
  fadeInUp,
  nameTagAnimation,
  transitions,
  buttonHover,
} from "../utils/animation.js";

const HeroSection = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 flex flex-col justify-center items-center min-h-[70vh] text-center mt-12">
      {/* image and name animation */}
      <div className="relative">
        <img src={profileImg} className="h-35 w-35 rounded-full " />
        {/* animated name */}
        <motion.div
          initial={nameTagAnimation.initial}
          animate={nameTagAnimation.animate}
          transition={nameTagAnimation.transition}
          style={{
            transformOrigin: "center center",
          }}
          className="text-black bg-white px-4 py-2 rounded-full shadow-lg absolute top-0 -rotate-3  -right-28"
        >
          <p>Asifur Rahman 👋🏼</p>
        </motion.div>
      </div>
      {/* heading or title */}
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        transition={{ ...transitions.default, delay: 0.4 }}
        className="md:text-5xl text-3xl max-w-xl md:px-0 font-medium mt-8"
      >
        <span
          className="bg-linear-to-r from-white via-gray-300 to-gray-500 text-transparent
        bg-clip-text"
        >
          Building digital
        </span>{" "}
        <br />
        <span className="bg-linear-to-r from-gray-300 via-gray-400 to-gray-500 text-transparent bg-clip-text">
          products, brands, and
        </span>{" "}
        <br />
        <span className="bg-linear-to-r from-gray-400 via-gray-500 to-gray-600 text-transparent bg-clip-text">
          experience.
        </span>
      </motion.div>
      {/* btn */}
      <motion.button
        {...buttonHover}
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        transition={{ ...transitions.default, delay: 0.6 }}
        className="px-12 py-4 border bg-[#1A1A1A] border-gray-600 text-gray-600 hover:border-gray-400 hover:text-white rounded-full cursor-pointer transition-colors mt-12"
      >
        Latest Shots
      </motion.button>
    </div>
  );
};

export default HeroSection;
