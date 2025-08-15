import React from "react";
import { motion } from "framer-motion";

const contactItems = [
  { icon: "📞", text: "+94 74 0902 539" },
  { icon: "✉️", text: "rahavi24siri@gmail.com" },
  { icon: "📍", text: "359/35A, Koyil Road, Nallur, Jaffna" },
];

const Footer = () => {
  return (
    <footer className="text-gray-400 text-center pb-2">
        {/* Copyright */}
          &copy; {new Date().getFullYear()} Rahavi Sirithar. All rights reserved.
    </footer>
  );
};

export default Footer;
