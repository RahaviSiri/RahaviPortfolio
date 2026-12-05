
import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
  ];

  // Close mobile menu when screen becomes desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavigation = (href) => {
    setMenuOpen(false);

    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.querySelector(href);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="w-full relative z-50 bg-black">
      <div className="flex items-center justify-between px-6 md:px-10 lg:px-16 py-4">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => handleNavigation("#home")}
          className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide"
        >
          rahavi.one
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-8 text-pink-400 text-base xl:text-lg font-medium">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.href)}
              className="hover:text-pink-200 transition-colors duration-300 whitespace-nowrap"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Mobile / Tablet Menu Button */}
        <button
          className="lg:hidden text-pink-400 text-2xl p-2 hover:text-pink-200 transition"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-t border-pink-400/30 shadow-xl overflow-hidden transition-all duration-300 ${
          menuOpen
            ? "max-h-[500px] opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <nav className="flex flex-col items-center py-4 px-6 gap-1">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.href)}
              className="w-full text-center py-3 text-pink-400 text-lg font-medium hover:text-white hover:bg-pink-400/10 rounded-lg transition-all duration-200"
            >
              {link.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
