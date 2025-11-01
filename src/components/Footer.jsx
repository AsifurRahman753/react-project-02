import React from "react";
import { motion } from "framer-motion";
import { fadeInUp, transitions } from "../utils/animation.js";

const Footer = () => {
  return (
    <footer className=" border-gray-800/50 border-t-4">
      <motion.div
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        transition={{ ...transitions.default, delay: 0.4 }}
        className="py-8 px-4 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center"
      >
        <p>© {new Date().getFullYear()} All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            LinkedIn
          </a>
          <span>/</span>
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            Dribble
          </a>
          <span>/</span>
          <a href="#" className="text-gray-300 hover:text-white transition-colors">
            Instagram
          </a>
          <span>/</span>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
