import React from "react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { assets } from "../assets/assests";
// import "@fontsource/quicksand/300.css";
// import "@fontsource/delius/400.css";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-green-500 to-yellow-400 shadow-lg fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer">
            <img
              src={assets.NavLogo}
              alt="Cab Logo"
              className="h-10 w-10 mr-2"
            />
            <span className="text-white font-bold text-xl tracking-wide ">
              CabRush
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-white font-medium hover:text-black transition">
              Home
            </a>
            <a href="#services" className="text-white font-medium hover:text-black transition">
              Services
            </a>
            <a href="#pricing" className="text-white font-medium hover:text-black transition">
              Pricing
            </a>
            <a href="#about" className="text-white font-medium hover:text-black transition">
              About
            </a>
            <a href="#contact" className="text-white font-medium hover:text-black transition">
              Contact
            </a>
          </div>

          {/* Sign In Button */}
          <div className="hidden md:flex">
            <button className="bg-black text-white px-4 py-2 rounded-xl font-semibold hover:bg-white hover:text-black transition">
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-500/95 px-6 py-4 space-y-3">
          <a href="#home" className="block text-white font-medium hover:text-black">
            Home
          </a>
          <a href="#services" className="block text-white font-medium hover:text-black">
            Services
          </a>
          <a href="#pricing" className="block text-white font-medium hover:text-black">
            Pricing
          </a>
          <a href="#about" className="block text-white font-medium hover:text-black">
            About
          </a>
          <a href="#contact" className="block text-white font-medium hover:text-black">
            Contact
          </a>
          <button className="w-full bg-black text-white px-4 py-2 rounded-xl font-semibold hover:bg-white hover:text-black transition">
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
