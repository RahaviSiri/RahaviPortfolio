import React, { useState } from "react";
import { FaCode, FaDatabase, FaJava, FaStar, FaRegStar } from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
  SiReact,
  SiMongodb,
  SiPostgresql,
  SiHtml5,
  SiNodedotjs,
  SiPython,
  SiCplusplus,
} from "react-icons/si";
import { motion } from "framer-motion";
import { FaComments, FaClock, FaUsers, FaLightbulb, FaChalkboardTeacher } from "react-icons/fa";

// Floating Icons
const floatingIcons = [
  { icon: <SiReact className="text-cyan-400 text-3xl" />, x: "-10vw", delay: 0 },
  { icon: <SiTailwindcss className="text-blue-400 text-3xl" />, x: "20vw", delay: 1 },
  { icon: <SiNodedotjs className="text-green-400 text-3xl" />, x: "-15vw", delay: 2 },
  { icon: <SiJavascript className="text-yellow-300 text-3xl" />, x: "15vw", delay: 3 },
  { icon: <SiHtml5 className="text-orange-400 text-3xl" />, x: "-20vw", delay: 4 },
  { icon: <SiMongodb className="text-green-600 text-3xl" />, x: "10vw", delay: 5 },
  { icon: <SiPostgresql className="text-blue-500 text-3xl" />, x: "-10vw", delay: 6 },
  { icon: <SiPython className="text-blue-500 text-3xl" />, x: "15vw", delay: 7 },
  { icon: <SiCplusplus className="text-blue-700 text-3xl" />, x: "-15vw", delay: 8 },
  { icon: <FaJava className="text-red-600 text-3xl" />, x: "5vw", delay: 9 },
];

// Technical Skills with individual stacks and ratings
const technicalSkills = [
  {
    name: "Frontend Development",
    icon: <FaCode className="text-teal-400 text-2xl" />,
    description: "Creating responsive and engaging UIs.",
    stacks: [
      { name: "HTML", rating: 4 },
      { name: "CSS", rating: 4 },
      { name: "React", rating: 4 },
      { name: "Tailwind CSS", rating: 3 },
    ],
  },
  {
    name: "Backend Development",
    icon: <FaDatabase className="text-purple-400 text-2xl" />,
    description: "Building robust server-side logic & APIs.",
    stacks: [
      { name: "Node.js", rating: 3 },
      { name: "Express", rating: 3 },
      { name: "Spring Boot", rating: 3 },
      { name: ".Net", rating: 3 },
    ],
  },
  {
    name: "Database Management",
    icon: <SiPostgresql className="text-blue-500 text-2xl" />,
    description: "Designing and managing databases.",
    stacks: [
      { name: "MySQL", rating: 3 },
      { name: "PostgreSQL", rating: 3 },
      { name: "MongoDB", rating: 4 },
    ],
  },
  {
    name: "Mobile Development",
    icon: <SiReact className="text-cyan-400 text-2xl" />,
    description: "Cross-platform mobile apps.",
    stacks: [{ name: "Flutter", rating: 3 },{ name: "Kotlin", rating: 1 }],
  },
  {
    name: "Version Control",
    icon: <FaCode className="text-green-400 text-2xl" />,
    description: "Managing code collaboration.",
    stacks: [
      { name: "Git", rating: 4 },
      { name: "GitHub", rating: 4 },
    ],
  },
  {
    name: "API Integration",
    icon: <FaCode className="text-yellow-300 text-2xl" />,
    description: "Connecting systems with REST APIs.",
    stacks: [
      { name: "RESTful APIs", rating: 4 },
    ],
  },
  {
    name: "Deployment & DevOps",
    icon: <FaCode className="text-pink-400 text-2xl" />,
    description: "Deploying & automating workflows.",
    stacks: [
      { name: "Docker", rating: 2 },
      { name: "Vercel", rating: 3 },
      { name: "Netlify", rating: 3 },
      { name: "Render", rating: 3 },
    ],
  },
  {
    name: "Testing & Debugging",
    icon: <FaCode className="text-red-400 text-2xl" />,
    description: "Ensuring smooth functionality.",
    stacks: [
      { name: "Postman", rating: 5 },
    ],
  },
  {
    name: "Programming Languages",
    icon: <FaCode className="text-red-400 text-2xl" />,
    description: "Proficient in multiple programming languages for building software solutions.",
    stacks: [
      { name: "JavaScript", rating: 4 },
      { name: "Python", rating: 3 },
      { name: "Java", rating: 4 },
      { name: "C++", rating: 2 },
    ],
  },
];

// Soft Skills
const softSkills = [
  { name: "Communication", icon: <FaComments className="text-blue-400 text-2xl" />, description: "Clear and effective communication." },
  { name: "Time Management", icon: <FaClock className="text-orange-400 text-2xl" />, description: "Managing tasks efficiently." },
  { name: "Teamwork", icon: <FaUsers className="text-cyan-400 text-2xl" />, description: "Collaborating effectively in teams." },
  { name: "Problem Solving", icon: <FaLightbulb className="text-green-400 text-2xl" />, description: "Finding innovative solutions." },
  { name: "Leadership", icon: <FaChalkboardTeacher className="text-purple-400 text-2xl" />, description: "Guiding teams to achieve goals." },
  { name: "Quick Learner", icon: <FaCode className="text-purple-400 text-2xl" />, description: "Adapting to new technologies and concepts quickly." },
];

const Skills = () => {
  const [expandedSkill, setExpandedSkill] = useState(null);

  return (
    <div id="skills" className="relative z-20 text-white px-6 min-h-screen mb-9">
      {/* Floating Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-10vh", opacity: 1 }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "loop",
            delay: item.delay,
            ease: "linear",
          }}
          className="absolute"
          style={{ left: `calc(50% + ${item.x})`, top: `${index * 20 + 10}vh`, zIndex: 10 }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Technical Skills */}
      <h3 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-pink-300">Technical Skills</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
        {technicalSkills.map((skill, index) => (
          <div
            key={index}
            className="bg-[#1f1f1f] rounded-xl p-6 flex flex-col items-start gap-4 hover:bg-[#2c2c2c] transition duration-300 shadow-md hover:shadow-xl cursor-pointer"
            onClick={() => setExpandedSkill(expandedSkill === index ? null : index)}
          >
            <div className="w-14 h-14 bg-[#2d2d2d] rounded-full flex items-center justify-center shadow-inner">
              {skill.icon}
            </div>
            <h3 className="text-xl font-semibold tracking-wide">{skill.name}</h3>
            <p className="text-gray-400 text-sm">{skill.description}</p>

            {/* Show stacks with star rating when expanded */}
            {expandedSkill === index && (
              <div className="mt-2 space-y-1">
                {skill.stacks.map((stack, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-gray-200 w-24">{stack.name}:</span>
                    {[...Array(5)].map((_, starIndex) =>
                      starIndex < stack.rating ? (
                        <FaStar key={starIndex} className="text-pink-400 text-sm" />
                      ) : (
                        <FaRegStar key={starIndex} className="text-gray-500 text-sm" />
                      )
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Soft Skills */}
      <h3 className="text-3xl md:text-4xl font-semibold text-center mb-8 text-pink-300">Soft Skills</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {softSkills.map((skill, index) => (
          <div
            key={index}
            className="bg-[#1f1f1f] rounded-xl p-6 flex flex-col items-start gap-4 hover:bg-[#2c2c2c] transition duration-300 shadow-md hover:shadow-xl"
          >
            <div className="w-14 h-14 bg-[#2d2d2d] rounded-full flex items-center justify-center shadow-inner">
              {skill.icon}
            </div>
            <h3 className="text-xl font-semibold tracking-wide">{skill.name}</h3>
            <p className="text-gray-400 text-sm">{skill.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;



