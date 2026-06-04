// import React from 'react'

import assets from "../assets/assets";
import ServiceCard from "./ServiceCard";
import Title from "./Title";
import { motion } from "motion/react";

const Services = () => {
  const servicesData = [
    {
      title: "Advertising",
      description:
        "We create compelling ad campaigns that resonate with your target audience, driving engagement and conversions.",
      icon: assets.ads_icon,
    },
    {
      title: "Content marketing",
      description:
        "Our content marketing strategies are designed to captivate your audience, build brand authority, and drive organic growth.",
      icon: assets.content_marketing_icon,
    },

    {
      title: "Social media",
      description:
        "We manage your social media presence with engaging content and strategic campaigns to connect with your audience and grow your brand.",
      icon: assets.social_icon,
    },
    {
      title: "Content Writing",
      description:
        "Our skilled writers create compelling content that resonates with your audience and drives engagement.",
      icon: assets.content_icon,
    },
  ];
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="services"
      className="relative flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 gap-7 text-gray-700 dark:text-white"
    >
      <img
        src={assets.bgImage2}
        alt=""
        className="absolute  -top-110 -left-70 sm:-left-70  -z-1 dark:hidden"
      />

      <Title
        title="How can we help"
        desc="From strategy to execution, we craft digital solutions that move your bussiness forward"
      />

      <div className="flex flex-col md:grid md:grid-cols-2">
        {servicesData.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </div> 
    </motion.div>
  );
};

export default Services;
