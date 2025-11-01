"use client";

import React from "react";
import { FaUsers, FaCalendarWeek, FaCalendarAlt, FaGlassCheers } from "react-icons/fa";

const SpecialOffers: React.FC = () => {
  // You can later replace this with dynamic data or API call
  const offers = [
    {
      icon: <FaCalendarWeek />,
      title: "Stay 1 Week",
      off: "Get 10% Off",
      description: "Perfect for a peaceful getaway and full cultural immersion.",
    },
    {
      icon: <FaCalendarAlt />,
      title: "Stay 1 Month",
      off: "Get 20% Off",
      description: "Experience slow living with deep local connection.",
    },
    {
      icon: <FaUsers />,
      title: "Group of 7–10 People",
      off: "Get 10% Off",
      description: "Bring your tribe and enjoy together!",
    },
    {
      icon: <FaGlassCheers />,
      title: "Group of 11–15 Guests",
      off: "Get 15% Off",
      description: "Bigger groups, bigger joy!",
    },
    {
      icon: <FaUsers />,
      title: "Group of 16+ Guests",
      off: "Get 20% Off",
      description: "Celebrate together with maximum perks!",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden flex flex-col items-center px-4 sm:px-6 py-12 sm:py-16 bg-[#f9f4e8]">
      {/* Background Pattern Placeholder */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#fff8e1] to-[#fdf6d9] opacity-80"></div>

      {/* Header */}
      <div className="relative z-10 w-full max-w-6xl text-center md:text-left mb-8 px-2 sm:px-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold cinzel-text flex flex-col md:flex-row items-center md:justify-start gap-4 text-gray-900">
          <span className="block w-12 sm:w-20 h-[2px] bg-yellow-600"></span>
          <span className="flex items-center gap-3 text-yellow-800">
            🌟 Special Offers at Ghotul Homestays
          </span>
        </h1>
        <p className="mt-4 text-gray-800 text-base sm:text-lg md:text-xl max-w-5xl mx-auto md:mx-0 leading-relaxed">
          Enjoy exclusive deals designed to make your stay unforgettable! Perfect for individuals,
          couples, or groups.
        </p>
        {/* <p className="text-gray-700 text-base sm:text-lg md:text-xl max-w-3xl mx-auto md:mx-0  leading-relaxed">
          Every offer is crafted for maximum joy and comfort.
        </p> */}
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 w-full max-w-6xl">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white via-yellow-50 to-white border border-yellow-100 hover:border-yellow-300 transform hover:-translate-y-2 hover:scale-105"
          >
            {/* Icon */}
            <div className="text-5xl mb-4 p-4 w-max rounded-full bg-yellow-100 text-yellow-600 shadow-inner transition-all duration-500 hover:bg-yellow-200 hover:text-yellow-700">
              {offer.icon}
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 transition-all duration-500 hover:text-yellow-600 text-center">
              {offer.title}
            </h3>
            <h3 className="text-lg sm:text-lg md:text-xl font-bold brown-text mb-2 transition-all duration-500 hover:text-yellow-600 text-center">
              {offer.off}
            </h3>

            {/* Description */}
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed text-center transition-all duration-500 hover:scale-105">
              {offer.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecialOffers;
