// import React from 'react'
import Title from "./Title";
import assets from "../assets/assets";
import { motion } from "framer-motion";

const OurWork = () => {
  const workData = [
    {
      title: "Mobile App Marketing",
      description:
        "A sleek and user-friendly e-commerce website designed to provide a seamless shopping experience, featuring.",
      image: assets.work_mobile_app,
    },
    {
      title: "Dashboard Management",
      description:
        "A sleek and user-friendly e-commerce website designed to provide a seamless shopping   .",
      image: assets.work_dashboard_management,
    },
    {
      title: "Fitness App Promotion",
      description:
        "A sleek and user-friendly e-commerce website designed to provide a seamless shopping experience, featuring.",
      image: assets.work_fitness_app,
    },
  ];
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center gap-7 px-4 sm:px-12 lg:px-24  xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Our latest Work"
        desc="From Strategy to Execution,we craft digital solutions that move your bussiness forward"
      />

      <div
        id="our-work"
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl"
      >
        {workData.map((work, index) => (
          <motion.div
            key={index}
            className="hover:scale-102 duration-500 transition-all cursor-pointer"
          >
            <img
              src={work.image}
              alt=""
              className="rounded-lg w-full h-64 object-cover"
            />
            <h3 className="mb-2 text-lg font-semibold mt-3">{work.title}</h3>
            <p className="text-sm opacity-60 w-5/6">{work.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default OurWork;
