import React from "react";
import { assets } from "../assets/assests";


const services = [
  { name: "Bike", Image: assets.Bike },
  { name: "Auto", Image: assets.RickShaw },
  { name: "Auto Share", Image: assets.Sharing },
  { name: "Parcel", Image: assets.Parcel },
  { name: "Economic Cab", Image: assets.Cab },
  { name: "Cab Premium", Image: assets.CabPremium },
];

const OurServices = () => {
  return (
    <div className="w-[90%] py-10 bg-gradient-to-r from-black to-black/40 mt-5 mx-auto rounded-t-4xl">
      <h2 className="text-3xl text-white font-bold text-center mb-2">
        Our Services
      </h2>
      <div className="flex justify-center mb-8">
        <hr className="border-t-4 border-yellow-400 w-36 rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 px-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-lg p-4 flex flex-col items-center justify-center hover:scale-105 transform transition duration-300 cursor-pointer gap-5"
          >
            {/* Image Wrapper for responsiveness */}
            <div className="w-full flex justify-center">
              {service.Image && (
                <img
                  src={service.Image}
                  alt={service.name}
                  className="w-full max-w-[80px] sm:max-w-[100px] md:max-w-[120px] lg:max-w-[140px] h-auto object-contain"
                />
              )}
            </div>

            {/* Service Name */}
            <span className="text-white text-shadow-2xs text-shadow-black text-md  font-bold text-center">
              {service.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
