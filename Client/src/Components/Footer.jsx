import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400">cabRush</h2>
          <p className="mt-3 text-gray-400 text-sm leading-relaxed">
            Reliable, affordable, and safe rides at your fingertips.  
            Join thousands of customers and captains moving with cabRush.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-400">Home</a></li>
            <li><a href="#" className="hover:text-yellow-400">About Us</a></li>
            <li><a href="#" className="hover:text-yellow-400">Careers</a></li>
            <li><a href="#" className="hover:text-yellow-400">Safety</a></li>
            <li><a href="#" className="hover:text-yellow-400">Blog</a></li>
            <li><a href="#" className="hover:text-yellow-400">Press</a></li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-yellow-400">Customer Terms - Bike Taxi</a></li>
            <li><a href="#" className="hover:text-yellow-400">Customer Terms - Cabs and Auto</a></li>
            <li><a href="#" className="hover:text-yellow-400">Corporate Affairs</a></li>
            <li><a href="#" className="hover:text-yellow-400">Captain Terms - Bike Taxi</a></li>
            <li><a href="#" className="hover:text-yellow-400">Captain Terms - Cabs and Auto</a></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © 2025 <span className="text-yellow-400">cabRush Transportation</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
