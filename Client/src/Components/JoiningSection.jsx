import React from "react";
import { assets } from "../assets/assests";
import { FaApple } from "react-icons/fa";
import { SiAndroid } from "react-icons/si";   // Full Android robot

const JoiningSection = () => {
  return (
    <div className="bg-gradient-to-b from-yellow-400 to-yellow-800 py-16 px-6 text-center w-[97%] mx-auto rounded-sm">
      {/* Header */}
      <h2 className="text-5xl font-extrabold text-white">Download Now</h2>
      <div className="w-20 h-1 bg-yellow-400 mx-auto my-4 rounded-full"></div>
      <p className="text-gray-200 text-shadow-2xs text-base max-w-2xl mx-auto">
        Choose the right app for your journey or earnings. Cabrush brings convenience 
        for both riders and users.
      </p>

      {/* Two Sections */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 mt-12">
        {/* User App Section */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 w-64">
          <img
            src={assets.UserApp}
            alt="User App"
            className="w-24 h-24 mx-auto object-contain"
          />
          <h3 className="text-lg font-semibold text-white mt-4">Cabrush User</h3>
          <p className="text-gray-200 mt-2 text-sm text-shadow-sm">
            Book your ride instantly — Bike, Taxi, Auto, or Cab.
          </p>
        </div>

        {/* Rider App Section */}
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 w-64">
          <img
            src={assets.Riders}
            alt="Rider App"
            className="w-24 h-24 mx-auto object-contain"
          />
          <h3 className="text-lg font-semibold text-white mt-4">Cabrush Rider</h3>
          <p className="text-gray-200 mt-2 text-sm">
            Become a Captain or Driver and start earning with Cabrush.
          </p>
        </div>
      </div>

      {/* Platforms Section */}
      <div className="flex items-center justify-center gap-4 mt-10 text-white text-lg font-semibold">
        <span>Available for both</span>
        <SiAndroid className="text-green-400 text-4xl" /> {/* Full Android robot */}
        <FaApple className="text-gray-100 text-4xl" />
      </div>
    </div>
  );
};

export default JoiningSection;
