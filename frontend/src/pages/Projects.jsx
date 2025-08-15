import { div } from "framer-motion/client";
import React from "react";

const Projects = () => {
  const projects = [
    {
      name: "Green Stack — Farm-to-Consumer Marketplace",
      description:
        "Developed a Flutter app connecting farmers with consumers for direct produce ordering. Handled product listings, orders, and real-time updates with a Node.js and SQL backend, improving accessibility and reducing middlemen.",
      myrole:
        "I implemented the full frontend in Flutter, including UI design, navigation, and integrated RESTful APIs to connect the frontend with the backend.",
      link: "https://github.com/ragupari/AgroBridge-FlutterApp",
      image: "/Agro.png",
    },
    {
      name: "Event Ticketing & Management System (Ongoing)",
      description:
        "Creating a web platform for event browsing, ticket booking with dynamic seating, and reminders via email/SMS. Built with Spring Boot, React, and PostgreSQL, focusing on streamlined event handling and real-time communication.",
      myrole:
        "I designed and developed Organizer and Admin modules, implementing both backend logic and frontend UI. Handled features such as event creation, seat management, report generation, and user administration.",
      link: "https://github.com/RahaviSiri/EventTicketting_Backend",
      image: "/EventEase.png",
    },
    {
      name: "Sports Hive — Your Sports Hub",
      description:
        "Built a MERN stack web application for booking coaches and grounds, applying to academies, and joining clubs.",
      myrole:
        "My responsibilities included developing the logic for adding and viewing grounds, implementing ground booking functionality, and maintaining the overall project.",
      link: "https://github.com/RahaviSiri/SpiritX_ImagineX",
      image: "/SportsHive.png",
    },
    {
      name: "FaceRoll — Face Recognition Attendance System (Own)",
      description:
        "Built a full-stack app using the PERN stack and Flask for automated student attendance via facial recognition. Used Python’s face_recognition library for encoding and matching faces in real time, integrated with a React frontend and PostgreSQL for data storage.",
      link: "https://github.com/RahaviSiri/FaceRoll",
      image: "/Faceroll.png",
    },
    
  ];

  const handleClick = () => {
    window.open("https://github.com/RahaviSiri", "_blank");
  };

  return (
    <div
      id="projects"
      className="text-white px-6 mb-9 md:px-16 min-h-screen mt-10"
    >
      <h1 className="text-4xl font-bold text-center text-pink-300 mb-5">
        My Projects
      </h1>

      {/* Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div className="flex flex-col items-center" key={index}>
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-auto max-h-80 object-contain"
            />
            <div
              onClick={() => window.open(project.link, "_blank")}
              className="bg-[#1f1f1f] rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-800 cursor-pointer overflow-hidden "
            >
              <div className="p-6 flex flex-col gap-3">
                <h2 className="text-2xl font-semibold text-pink-300">
                  {project.name}
                </h2>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {project.description}
                </p>
                {project.myrole && (
                  <p className="text-gray-400 text-sm">
                    <strong className="text-pink-300">My Role:</strong>{" "}
                    {project.myrole}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* GitHub Button */}
      <div className="flex justify-center mt-12">
        <button
          onClick={handleClick}
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-900 text-white rounded-full shadow-lg hover:scale-105 transition-transform duration-300 font-semibold"
        >
          Explore More on GitHub
        </button>
      </div>
    </div>
  );
};

export default Projects;
