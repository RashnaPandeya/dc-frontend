import React from "react";
import { FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white">
      <div className=" px-6 md:px-16 lg:px-32 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-200 py-4 px-4 gap-6">
          
   
          <div className="flex items-center gap-2">
            <img src="./DC-logo.png" alt="Logo" className="h-12 w-18" />
          </div>

     
          <ul className="flex flex-wrap justify-center gap-8 text-sm text-gray-700 font-medium font-inter">
            <li><a href="#">About</a></li>
            <li><a href="#">Features</a></li>
            <li><a href="#">Works</a></li>
            <li><a href="#">Support</a></li>
          </ul>

          <div className="flex gap-4 text-gray-700 text-lg">
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>

        <div className="mt-6 flex flex-col md:flex-row justify-center font-medium font-inter md:justify-between items-center gap-4 text-sm text-gray-700">
          <span>© Copyright 2024, All Rights Reserved</span>
          <div className="flex gap-4">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
