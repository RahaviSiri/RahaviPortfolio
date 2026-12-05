import React, { useState } from "react";

const Education = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleSection = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const sections = [
    {
      number: 1,
      title: "Ordinary Level Education",
      details: ["Science - A", "Maths - A", "Hinduism - A","ICT - A","Commerce - A","History - A","English - A","Tamil - A","Music - A"],
    },
    {
      number: 2,
      title: "Advanced Level Education",
      details: [
        "Chemistry - A",
        "Physics - A",
        "Maths - A",
        "Z-Score: 2.157",
        "District Rank: 44",
      ],
    },
    {
      number: 3,
      title: "Bachelor of Science Engineering Honours Degree in Computer Science and Engineering - CSE Stream",
      details: ["1st Semester GPA: 3.6", "2nd Semester GPA: 3.65", "3rd Semester GPA: 3.38","4th Semester GPA: 3.39","5th Semester GPA: 3.56","6th Semester GPA: 3.70","7th Semester GPA: ",],
    },
  ];

  return (
    <div
      id="education"
      className="relative flex flex-col items-center py-16 min-h-screen text-white px-4"
    >
      {/* Title */}
      <h2 className="text-pink-300 text-3xl md:text-4xl font-bold text-center mb-12 pb-2">
        My Education
      </h2>

      {/* Vertical Line */}
      <div className="absolute top-32 left-1/2 transform -translate-x-1/2 h-[75%] w-1 bg-pink-300 z-0 rounded-full"></div>

      {/* Education Timeline */}
      {sections.map((section, index) => (
        <div
          key={index}
          className={`relative flex flex-col md:flex-row items-center justify-between w-full max-w-xl my-8 z-10 ${
            index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
          }`}
        >
          {/* Circle and title */}
          <div className="flex flex-col items-center justify-start w-full md:w-1/2 mb-4 md:mb-0">
            <div
              className="bg-pink-300 text-gray-900 font-bold w-12 h-12 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform"
              onClick={() => toggleSection(index)}
            >
              {section.number}
            </div>
            <div
              className="mt-3 text-lg font-semibold text-center cursor-pointer hover:text-pink-400 transition-colors"
              onClick={() => toggleSection(index)}
            >
              {section.title}
            </div>
          </div>

          {/* Details */}
          <div className="w-full md:w-1/2 px-4">
            {openIndex === index && (
              <div className="bg-pink-500/20 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-400">
                <ul className="list-disc list-inside space-y-2 text-sm md:text-base">
                  {section.details.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Education;
