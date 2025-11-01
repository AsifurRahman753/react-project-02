import { div } from "framer-motion/client";
import React from "react";
import { BiPencil } from "react-icons/bi";
import { BsPhone } from "react-icons/bs";
import { MdOutlineDesignServices } from "react-icons/md";
import { TbCode } from "react-icons/tb";
import { motion } from "framer-motion";
import { fadeInUp, transitions } from "../utils/animation.js";

const services = [
  {
    icon: <BiPencil className="text-2xl" />,
    title: "UX & UI",
    description:
      "Designing interfaces that are intuitive, efficient, and enjoyable to use.",
  },
  {
    icon: <BsPhone className="text-2xl" />,
    title: "Web & Mobile App",
    description:
      "Transforming ideas into exceptional web and mobile app experiences.",
  },
  {
    icon: <MdOutlineDesignServices className="text-2xl" />,
    title: "Design & Creative",
    description:
      "Crafting visually stunning designs that connect with your audience.",
  },
  {
    icon: <TbCode className="text-2xl" />,
    title: "Development",
    description:
      "Bringing your vision to life with the latest technology and design trends.",
  },
];

const Services = () => {
  return (
    <div className=" py-18 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto">
        {/* texts */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ ...transitions.default }}
          className="text-center"
        >
          <h2 className="text-2xl md:text-3xl">
            <span className="bg-linear-to-r from-white via-gray-300 to-gray-400 text-transparent bg-clip-text">
              Collaborate with brands
            </span>{" "}
            <br />
            <span className="bg-linear-to-r from-gray-200 via-gray-400 to-gray-500 text-transparent bg-clip-text">
              and agencies to
            </span>{" "}
            <br />
            <span className="bg-linear-to-r from-gray-300 via-gray-500 to-gray-600 text-transparent bg-clip-text">
              create impactful results.
            </span>
          </h2>
        </motion.div>
        {/* grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 my-12 px-2">
          {services.map((service, i) => (
            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ ...transitions.default, delay: i * 0.2 }}
              key={i}
              className="bg-black/30 p-8 rounded-lg border border-gray-800 cursor-pointer hover:border-gray-600 transition-colors"
            >
              <div className="bg-gray-800/50 inline-block p-5 rounded-lg mb-5">
                {service.icon}
              </div>
              <h3 className="text-lg font-medium mb-2 text-white">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
