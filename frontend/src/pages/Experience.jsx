
import React from "react";
import { motion } from "framer-motion";

const Experience = () => {
  const experiences = [
    {
      role: "Software Engineer Intern",
      company: "99x",
      type: "Internship",
      duration: "Nov 2025 - May 2026 · 7 mos",
      location: "Colombo, Western Province, Sri Lanka",
      workMode: "Hybrid",
      logo: "/99x.jpeg",
    },
  ];

  return (
    <section
      id="experience"
      className="bg-black text-white px-6 md:px-20 py-16"
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14 text-center"
      >
        <h1 className="text-3xl md:text-4xl font-semibold">
          My <span className="text-pink-400">Experience</span>
        </h1>

        <div className="w-24 h-1 bg-pink-400 mt-5 rounded-full mx-auto" />
      </motion.div>

      {/* Experience Cards */}
      <div className="max-w-5xl mx-auto space-y-8">
        {experiences.map((experience, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-5 p-6 rounded-2xl
            bg-[#111111] border border-pink-300
            hover:border-pink-400 transition-all duration-300"
          >
            {/* Company Logo */}
            <div className="flex-shrink-0">
              <img
                src={experience.logo}
                alt={`${experience.company} logo`}
                className="w-20 h-20 md:w-24 md:h-24 rounded-xl object-contain bg-white"
              />
            </div>

            {/* Experience Details */}
            <div className="flex-1">
              <h2 className="text-xl md:text-2xl font-semibold text-white">
                {experience.role}
              </h2>

              <p className="text-lg md:text-xl text-gray-300 mt-1">
                {experience.company} · {experience.type}
              </p>

              <p className="text-gray-400 mt-2">
                {experience.duration}
              </p>

              <p className="text-gray-400 mt-2">
                {experience.location} · {experience.workMode}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
