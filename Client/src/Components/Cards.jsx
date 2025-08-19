
import React from 'react';

const Cards = ({ idx, title, details, buttonText, link, img }) => {
  const isEven = idx % 2 === 0;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 mb-6">
      <div
        className={`flex flex-col lg:flex-row ${
          isEven ? 'lg:flex-row-reverse' : ''
        } items-center bg-[linear-gradient(65deg,black,transparent)] text-white p-6 sm:p-8 lg:p-10 rounded-2xl shadow-lg gap-6 lg:gap-8`}
      >
        {/* Text Section */}
        <div className="flex flex-col flex-1 space-y-4 sm:space-y-6 w-full lg:max-w-xl text-center lg:text-left">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-3">
              {title}
            </h1>
            <hr className="border-t-4 border-yellow-400 w-16 sm:w-20 md:w-24 lg:w-32 rounded-full mx-auto lg:mx-0" />
          </div>
          
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-light leading-relaxed text-gray-200">
            {details}
          </h2>
          
          <div className="pt-2">
            <a href={link}>
              <button className="bg-yellow-400 text-black px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold hover:bg-yellow-300 transition-all duration-300 text-sm sm:text-base transform hover:scale-105 shadow-lg">
                {buttonText}
              </button>
            </a>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex-1 w-full flex justify-center items-center p-2 sm:p-4">
          <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg">
            <img
              src={img}
              alt={title}
              className="w-full h-48 sm:h-56 md:h-64 lg:h-72 xl:h-80 object-contain rounded-xl shadow-md"            
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cards;
