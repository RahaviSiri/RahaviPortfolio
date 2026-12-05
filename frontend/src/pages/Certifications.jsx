
import React from "react";
import { motion } from "framer-motion";

const Certifications = () => {
  const certifications = [
    {
      title: "PostgreSQL: Become an SQL Developer",
      issuer: "Simplilearn",
      date: "2026",
      link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzMjA1IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvODE0NDcyNl84NDkzMDA1MTc0Mzg0NDU0OTE4MS5wbmciLCJ1c2VybmFtZSI6IlJhaGF2aSBTaXJpdGhhciJ9",
      category: "Database",
    },
    {
      title: "Introduction to MERN Stack",
      issuer: "Simplilearn",
      date: "2026",
      link: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzMzM3IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvODEzMzM0N184NDkzMDA1MTc0MzY1NzA4MTc0OC5wbmciLCJ1c2VybmFtZSI6IlJhaGF2aSJ9",
      category: "Web Development",
    },
    {
      title: "React: Frontend Developer",
      issuer: "HackerRank",
      date: "2026",
      link: "https://www.hackerrank.com/certificates/6e580105c880",
      category: "Frontend Development",
    },
    {
      title: "Problem Solving (Basic)",
      issuer: "HackerRank",
      date: "2026",
      link: "https://www.hackerrank.com/certificates/349d7137f16c",
      category: "Programming",
    },
    {
      title: "Pandas",
      issuer: "Kaggle",
      date: "2026",
      link: "https://www.kaggle.com/learn/certification/rahavisirithar/pandas",
      category: "Data Science",
    },
    {
      title: "Introduction to Machine Learning",
      issuer: "Kaggle",
      date: "2026",
      link: "https://www.kaggle.com/learn/certification/rahavisirithar/intro-to-machine-learning",
      category: "Machine Learning",
    },
  ];

  return (
    <section id="certifications" className="min-h-screen bg-black text-white px-6 md:px-20 py-12">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-3xl md:text-4xl font-semibold">
          My <span className="text-pink-400">Certifications</span>
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Professional certifications and continuous learning
        </p>

        <div className="w-24 h-1 bg-pink-400 mx-auto mt-5 rounded-full" />
      </motion.div>

      {/* Certification Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="bg-[#111111] border border-gray-800 rounded-2xl overflow-hidden
            hover:border-pink-400 transition-all duration-300 hover:-translate-y-2 group"
          >

            {/* Details */}
            <div className="p-6">

              <span className="text-pink-400 text-sm font-medium">
                {cert.category}
              </span>

              <h2 className="text-xl font-semibold mt-3 mb-3 group-hover:text-pink-400 transition-colors">
                {cert.title}
              </h2>

              <p className="text-gray-400 text-sm">
                Issued by: {cert.issuer}
              </p>

              <p className="text-gray-500 text-sm mt-2">
                {cert.date}
              </p>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 text-pink-400 border border-pink-400
                px-5 py-2 rounded-lg hover:bg-pink-400 hover:text-white
                transition-all duration-300"
              >
                View Certificate →
              </a>

            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
};

export default Certifications;
