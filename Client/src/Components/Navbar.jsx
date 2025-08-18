import React from "react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { assets } from "../assets/assests";
import "@fontsource/quicksand/300.css";
import "@fontsource/delius/400.css";


const NavMenu =
[
  'About us',
  'Ads',
  'Saftey',
  'Blogs',
  'Contact Us',
]

const Navbar = () => {

  // this will be used for mobile menu and desktop menu section
  const [isOpen, setIsOpen] = useState(false);
  // const [theme , setTheme] = useState('light');



  return (
    <nav className="bg-gradient-to-r from-black to-transparent w-[90%] mx-auto rounded-b-4xl rounded-t-md">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer">
            <img
              src={assets.NavLogo}
              alt="Cab Logo"
              className="h-10 w-10 mr-2"
            />
            <span className="text-white font-bold text-xl tracking-wide  ">
              CabRush
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex ">
            <ul className="flex lg:space-x-8 space-x-4 text-shadow-lg text-shadow-black">
                {NavMenu.map((item , idx)=>(
                      <li key={idx} className="text-white font-medium hover:text-black transition">{item}</li>
                  ))
                }
            </ul>
          </div>

          {/* Sign In Button */}
          <div className="hidden md:flex">
            
            {/* Theme button for switching to light mode and dark mode */}
            <button  className="block text-white font-medium hover:text-black lg:px-12 px-6">
              Theme
          </button>

            <button className="bg-black w-[100%] text-white px-4 py-2 rounded-xl font-semibold hover:bg-white hover:text-black transition">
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
        <div className="md:hidden  px-6 py-4 space-y-3  text-shadow-white">
          <ul>
            {NavMenu.map((items, idx)=>(
              <li key={idx} className="block text-white font-medium backdrop-blur-2xl
                                       border-1 border-b-2 border-t-1 border-r-2 border-r-black border-b-black  border-t-yellow-500 
                                       p-1 px-5 my-2 rounded-3xl
                                       ">{items} </li>
            ))};
          </ul>

          <button  className="block text-white font-medium border-1 p-2 px-5 my-2 rounded-3xl ">
              Theme
          </button>

          <button className="w-full bg-black text-white px-4 py-2 rounded-xl font-semibold hover:bg-white hover:text-black transition mt-3">
            Sign In
          </button>

        </div>
      )}
    </nav>
  );
};

export default Navbar;
