import React from 'react';
import { FaInstagram, FaYoutube, FaXTwitter } from 'react-icons/fa';

const Connect = () => {
  return (
    <div className="bg-gray-900 py-16">
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl text-white font-bold text-center mb-4">
        Follow us on social media for latest updates and offers!
      </h2>
      
      {/* Social Icons */}
      <div className="flex justify-center items-center gap-12">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:text-pink-400 transition-transform transform hover:scale-125">
          <FaInstagram className="text-6xl md:text-7xl" />
        </a>

        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:text-red-500 transition-transform transform hover:scale-125">
          <FaYoutube className="text-6xl md:text-7xl" />
        </a>

        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-400 transition-transform transform hover:scale-125">
          <FaXTwitter className="text-6xl md:text-7xl" />
        </a>
      </div>
    </div>
  );
};

export default Connect;
