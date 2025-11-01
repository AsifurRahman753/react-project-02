import React from "react";
import { motion } from "framer-motion";
import { LuHandshake } from "react-icons/lu";
import { fadeInUp, transitions } from "../utils/animation.js";

const Contact = () => {
  return (
    <div className="  bg-[#0F0F0F]/80 ">
      <div className="max-w-7xl mx-auto px-2 pb-28 text-center">
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ ...transitions.default }}
        >
          <div className="bg-gray-950 size-24 rounded-full flex justify-center items-center mx-auto mb-5">
            <LuHandshake className="text-5xl text-gray-400" />
          </div>

          <h2 className="md:text-4xl lg:text-5xl text-3xl mb-12">
            <span className="bg-linear-to-r from-white via-gray-300 to-gray-500 text-transparent bg-clip-text">
              Tell me about your next
            </span>
            <br className="md:block hidden" />
            <span className="bg-linear-to-r from-white via-gray-400 to-gray-500 text-transparent bg-clip-text">
              project
            </span>
          </h2>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ ...transitions.default, delay: 0.2 }}
          // whileHover={{ scale: 1.1 }}
          // whileTap={{ scale: 0.9 }}
          className=" flex flex-wrap justify-center gap-4"
        >
          <a
            href="mailto:asifbadsha98@gmail.com"
            className=" bg-white text-black rounded-full px-8 py-3 border border-gray-700 font-medium hover:border-gray-200 transition-colors"
            target="_blank"
          >
            Email Me
          </a>
          <a
            href="https://wa.me/01708662261"
            target="_blank"
            className="px-8 py-3 border border-gray-700 text-white rounded-full font-medium hover:bg-white hover:text-black transition-colors duration-500"
          >
            WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
