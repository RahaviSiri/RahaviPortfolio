import React from "react";
// import assets from "../assets/assets";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import About from "./About";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import Volunteering from "./Volunteering";
import Certifications from "./Certifications";
import Experience from "./Experience";

const Home = () => {
  const socialLinks = [
    { icon: "/LinkedIn.png", url: "https://www.linkedin.com/in/rahavi-sirithar-a2a507292/" },
    { icon: "/Facebook.png", url: "https://www.facebook.com/profile.php?id=100083403225114" },
    { icon: "/GitHub.png", url: "https://github.com/RahaviSiri" },
    { icon: "/Medium.png", url: "https://medium.com/@rahavi24siri",
  }
  ];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden min-h-screen"
    >
      <div className="w-80 h-64 bg-pink-400 rounded-full blur-[150px] absolute top-[80%] left-[5%] md:block sm:w-64 sm:h-48 sm:top-[70%] sm:left-[3%]" />

      {/* Main Content */}
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between px-6 md:px-20 mt-25">
        {/* Text Section */}
        <div className="max-w-2xl text-center lg:text-left">
          <p className="text-white text-2xl md:text-3xl">Hey! This is</p>
          <h1 className="text-5xl md:text-7xl mt-2 font-semibold">
            <span className="text-pink-400">
              <Typewriter
                words={["Rahavi Sirithar"]}
                loop={0}
                cursor
                typeSpeed={90}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span>
          </h1>
          <p className="text-white text-xl md:text-3xl mt-6">
            Crafting Digital Experiences <br className="hidden md:block" /> with
            Purpose
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6 justify-center lg:justify-start">
            {socialLinks.map(
              (sociallink, i) => (
                <div
                  key={i}
                  onClick={() => window.open(sociallink.url, "_blank")}
                  className={`w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center`}
                >
                  <img src={sociallink.icon} alt="icon" className="w-6 h-8" />
                </div>
              )
            )}
          </div>

          <button className="mt-6 bg-pink-400 text-white text-xl px-6 py-2 rounded-lg shadow-lg" onClick={() => window.open('/220614H_SiritharR.pdf', '_blank')}>
            Download CV
          </button>
        </div>

        {/* Image Section */}
        <div className="relative w-72 h-72 md:w-96 md:h-96 mb-12 lg:mb-0 mt-20">
          <div className="absolute inset-0 bg-pink-200/80 rounded-full shadow-2xl" />
          <img
            src='/Image of Rahavi.png'
            alt="profile"
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-60 md:w-72 object-contain z-10"
          />
        </div>
      </div>
      <About/>
      <Education/>
      <Skills/>
      <Experience/>
      <Projects/>
      <Volunteering/>
      <Certifications/>
    </motion.div>
  );
};

export default Home;
