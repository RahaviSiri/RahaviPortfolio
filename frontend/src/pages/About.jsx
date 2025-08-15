import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="py-6"
      id="about"
    >
      <div className="">
        <div className="px-6 md:px-20">
          <h1 className="text-2xl md:text-4xl font-bold mt-6 text-pink-300">
            About Me
          </h1>
          <p className="text-md md:text-lg text-white leading-relaxed mb-4 mt-4">
            My name is{" "}
            <span className="text-pink-300 font-semibold">Rahavi</span>, and I'm
            from
            <span className="text-pink-300 font-semibold"> Jaffna</span>. My
            father's name is
            <span className="text-pink-300 font-semibold"> Sirithar</span> and
            my mother's name is
            <span className="text-pink-300 font-semibold"> Sivagini</span>. I
            completed my primary education at
            <span className="text-pink-300 font-semibold">
              {" "}
              Jaffna Hindu Primary School
            </span>{" "}
            and my secondary education at
            <span className="text-pink-300 font-semibold">
              {" "}
              Vembadi Girls' High School
            </span>{" "}
            in Jaffna. Currently, I am pursuing a degree in
            <span className="text-pink-300 font-semibold">
              {" "}
              Computer Science and Engineering
            </span>{" "}
            at the
            <span className="text-pink-300 font-semibold">
              {" "}
              University of Moratuwa
            </span>
            . I am passionate about building impactful and efficient digital
            experiences through code and continuous learning.
          </p>

          <p className="text-md md:text-lg text-white leading-relaxed mb-4">
            Outside of academics and coding, I have a deep love for storytelling
            and culture. I enjoy watching{" "}
            <span className="text-pink-300 font-semibold">Chinese dramas</span>,
            which not only entertain me but also give me insights into different
            cultures, values, and perspectives.
          </p>

          <p className="text-md md:text-lg text-white leading-relaxed">
            I also have a strong curiosity for the world around me. I love to{" "}
            <span className="text-pink-300 font-semibold">
              explore new places
            </span>
            , whether it's a hidden gem in the city or a peaceful natural
            retreat. These experiences inspire me and remind me of the
            importance of balance between work and personal growth.
          </p>
        </div>

        {/* Images Section */}
        <div className="flex justify-center items-center gap-6 mt-8">
          <div className="w-24 h-24 md:w-32 md:h-32">
            <img
              src='/HinduPrimary.jpeg'
              alt="Jaffna Hindu Primary School"
              className="rounded-full object-cover w-full h-full shadow-lg"
            />
          </div>

          <div className="w-24 h-24 md:w-32 md:h-32">
            <img
              src='/Vembadi.png'
              alt="Vembadi Girls' High School"
              className="rounded-full object-cover w-full h-full shadow-lg"
            />
          </div>

          <div className="w-24 h-24 md:w-32 md:h-32">
            <img
              src='/moratuwa.png'
              alt="University of Moratuwa"
              className="rounded-full object-cover w-full h-full shadow-lg"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
