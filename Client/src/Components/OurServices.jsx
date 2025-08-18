import React from "react";
// import { FaMotorcycle, FaCar, FaTruck, FaTaxi } from "react-icons/fa";
// // import { GiAutoRickshaw } from "react-icons/gi";
// import { MdOutlineDeliveryDining } from "react-icons/md";

const services = [
  { name: "Bike"},
  { name: "Auto"},
  { name: "Auto Share" },
  { name: "Parcel"  },
  { name: "Cab"  },
  { name: "Cab Economy"   },
  { name: "Cab Premium"},
];

const OurServices = () => {
  return (
    <div className="w-[90%] py-10 bg-gradient-to-r from-black to-black/40 mt-5 mx-auto rounded-t-4xl">
      <h2 className="text-3xl text-white font-bold text-center mb-8">
        Our Services
      </h2>
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 px-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-lg p-4 flex flex-col items-center justify-center hover:scale-105 transform transition duration-300 cursor-pointer"
          >
            <div className="text-green-400 mb-2">{service.icon}</div>
            <span className="text-white text-sm font-medium text-center">
              {service.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
