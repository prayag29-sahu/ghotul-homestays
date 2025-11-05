import React from 'react'
import Nav from "@/components/Navbar/LandingNavbar"
import Foot from "@/components/Footer/LandingNavFoot"
import Slider from "@/components/Pages/HeroCarousal"
import Ratings from "@/components/Pages/StateSection"
import { Link } from 'lucide-react'


const landingpage = () => {
  return (
    <div>
      <Nav user={null} />
      <Slider />
      {/* logo */}
      <div className="flex flex-col items-center justify-center text-center  py-5 sm:py-16 select-none">
        {/* 🏠 Logo Inline */}
        <div
          className="
      flex items-center justify-center 
      text-4xl sm:text-6xl font-extrabold tracking-wide 
      text-[#8B3B0F] drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]
    "
        >
          {/* G */}
          <span className="leading-none text-[#8B3B0F] mr-[2px]">G</span>

          {/* Symbol (center mark) */}
          <div className="relative w-[40px] h-[50px] flex items-start contrast-125">
            <div className="w-[8px] ml-2 h-[80%] bg-[#8B3B0F] rounded-[4px]" />
            <div className="absolute ml-4 top-[45%] left-0 w-[30px] h-[8px] bg-[#8B3B0F]" />
            <div className="absolute top-[33%] left-[17px] w-[8px] h-[5px] bg-[#8B3B0F] rounded-t-full z-10" />
          </div>
          <div className="w-[8px] mr-1 left-[19px] h-[30px] bg-[#8B3B0F] rounded-[4px]" />

          {/* HOTUL */}
          <span className="leading-none mr-1">O</span>
          <span className="leading-none mr-1">T</span>
          <span className="leading-none mr-1">U</span>
          <span className="leading-none">L</span>
        </div>

        {/* 🧭 Subtitle */}
        <p className="text-[#8B3B0F]/80 text-xl sm:text-2xl font-semibold mt-2 tracking-wide">
          Premium Stays @ Affordable Prices
        </p>

      </div>

      <Ratings />
      <Foot />
    </div>
  )
}

export default landingpage