import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="flex items-center justify-between px-6 py-4 md:px-16 relative z-20">
      <div className="text-2xl md:text-4xl text-white md:mt-3">rahavi.one</div>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex gap-10 text-pink-400 text-lg">
        <Link to="/" className="cursor-pointer hover:text-pink-200">
          Home
        </Link>
        <a href="#about" className="cursor-pointer hover:text-pink-200">
          About
        </a>
        <a href="#education" className="cursor-pointer hover:text-pink-200">
          Education
        </a>
        <a href="#skills" className="cursor-pointer hover:text-pink-200">
          Skills
        </a>
        <a href="#projects" className="cursor-pointer hover:text-pink-200">
          Projects
        </a>
        <a href="#certifications" className="cursor-pointer hover:text-pink-200">
          Certifications
        </a>
      </nav>

      {/* Mobile Toggle Button */}
      <div
        className="lg:hidden text-pink-400 text-2xl cursor-pointer"
        onClick={toggleMenu}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-black flex flex-col items-center py-4 gap-4 text-pink-400 text-lg z-10 lg:hidden shadow-lg border-t border-pink-400">
          <Link
            to="/"
            className="cursor-pointer hover:text-pink-200"
            onClick={toggleMenu}
          >
            Home
          </Link>
          <a
            href="#about"
            className="cursor-pointer hover:text-pink-200"
            onClick={toggleMenu}
          >
            About
          </a>
          <a
            href="#education"
            className="cursor-pointer hover:text-pink-200"
            onClick={toggleMenu}
          >
            Education
          </a>
          <a
            href="#skills"
            className="cursor-pointer hover:text-pink-200"
            onClick={toggleMenu}
          >
            Skills
          </a>
          <a
            href="#projects"
            className="cursor-pointer hover:text-pink-200"
            onClick={toggleMenu}
          >
            Projects
          </a>
          <a
            href="#certifications"
            className="cursor-pointer hover:text-pink-200"
            onClick={toggleMenu}
          >
            Certifications
          </a>
        </div>
      )}
    </div>
  );
};

export default NavBar;
