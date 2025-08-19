import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { assets } from "../assets/assests";

const slides = [
  { image: assets.Taxi1, title: "Book Your Ride Instantly" },
  { image: assets.Taxi2, title: "Safe & Reliable Cabs" },
  { image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf", title: "Travel Anywhere, Anytime" },
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000); // slide every 4 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-[90%] h-[500px] overflow-hidden shadow-lg mt-4 mx-auto rounded-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute w-full h-full"
        >
          {/* Background Image */}
          <img
            src={slides[current].image}
            alt="slide"
            className="w-full h-full object-cover"
          />

          {/* Black Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Title */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-white text-3xl md:text-5xl font-bold text-center drop-shadow-lg">
              {slides[current].title}
            </h2>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-5 -translate-y-1/2 bg-black/40 text-white p-3 rounded-full hover:bg-black/70 transition"
      >
        ❮
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-5 -translate-y-1/2 bg-black/40 text-white p-3 rounded-full hover:bg-black/70 transition"
      >
        ❯
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 flex justify-center w-full space-x-3">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
              index === current ? "bg-white" : "bg-white/40"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
