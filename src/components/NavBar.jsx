import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-transparent z-50">
      <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3">
        
      
        <div className="flex items-center gap-32">
          <img
            src="./DC-logo.png"
            alt="Data Construct"
            className="h-8 md:h-12"
          />

          
          <ul className="hidden md:flex gap-10 lg:gap-12 font-inter font-bold text-sm text-gray-600 absolute left-1/2 transform -translate-x-1/2">
            <li><Link to="/">HOME</Link></li>
            <li><Link to="/services">SERVICES</Link></li>
            <li><Link to="/work">WORK</Link></li>
            <li><Link to="/about">ABOUT</Link></li>
          </ul>
        </div>

      
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="px-4 py-2 font-medium bg-gray-800 text-white rounded-lg text-sm md:text-lg hover:bg-gray-700">
              Contact Us
            </button>
          </Link>
        </div>

     
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-transparent px-6 pb-4 shadow">
          <ul className="flex flex-col gap-4 font-bold text-gray-600">
            <li><Link to="/" onClick={() => setIsOpen(false)}>HOME</Link></li>
            <li><Link to="/services" onClick={() => setIsOpen(false)}>SERVICES</Link></li>
            <li><Link to="/work" onClick={() => setIsOpen(false)}>WORK</Link></li>
            <li><Link to="/about" onClick={() => setIsOpen(false)}>ABOUT</Link></li>
          </ul>
          <Link to="/contact" onClick={() => setIsOpen(false)}>
            <button className="mt-4 w-full px-4 py-2 font-medium font-inter bg-gray-800 text-white rounded-lg hover:bg-gray-700">
              Contact Us
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navbar;
