// "use client";
// import React, { useState } from "react";
// import Image from "next/image";
// import { IoMdClose } from "react-icons/io"; // Close icon
// import AvailabilityCalendar from "../Pages/AvailabilityCalander";
// import { UsersIcon, GlobeAltIcon, FaceSmileIcon } from "@heroicons/react/24/solid";
// import { GiPartyPopper } from "react-icons/gi";
// import CountUp from "react-countup";
// import {
//   UserGroupIcon,
//   ArrowPathIcon,
//   StarIcon,
//   HomeIcon,
//   SparklesIcon,
// } from "@heroicons/react/24/solid";
// import { FaHome, FaSmileBeam, FaBed } from "react-icons/fa";

// const Page2 = () => {
//   const stats = [
//     {
//       icon: <UsersIcon className="w-10 h-10 brown-text" />,
//       value: 3000,
//       suffix: "+",
//       label: "Travellers Welcomed with Warmth & Stories",
//     },
//     {
//       icon: <GlobeAltIcon className="w-10 h-10 brown-text" />,
//       value: 50,
//       suffix: "+",
//       label: "International Guests Experienced Ghotul Spirit",
//     },
//     {
//       icon: <FaHome className="w-10 h-10 brown-text" />,
//       value: 2000,
//       suffix: "+",
//       label: "Solo Explorers Found Companionship & Comfort",
//     },
//     {
//       icon: <FaSmileBeam className="w-10 h-10 brown-text" />,
//       value: 71,
//       suffix: "%",
//       label: "Guests Return — One Stay is Never Enough",
//     },
//     {
//       icon: <StarIcon className="w-10 h-10 brown-text" />,
//       value: 4.9,
//       suffix: "★",
//       label: "Average Rating Across Platforms",
//     },
//     {
//       icon: <FaBed className="w-10 h-10 brown-text" />,
//       value: 90,
//       suffix: "%",
//       label: "Guests Call Ghotul Their 'Home Away from Home'",
//     },
//     {
//       icon: <GiPartyPopper className="w-10 h-10 brown-text" />,
//       value: 0,
//       suffix: "∞",
//       label: "Countless Memories Created — and Many More to Come",
//     },
//   ];
//   //  Datepicker states
//   const [showDatepicker, setShowDatepicker] = useState(false);
//   return (
//     <div className="w-full min-h-screen flex flex-col items-center justify-center text-center px-6 py-16 bg-white">
//       {/* Brand Name */}
//       <h1 className="text-6xl font-bold cinzel-text tracking-wide brown-text mb-6">
//         GHOTUL
//       </h1>

//       {/* Tagline */}
//       <h2 className="text-4xl md:text-4xl cinzel-text font-semibold text-gray-800 mb-4 flex items-center justify-center gap-4">
//         <span className="block w-16 h-[1px] bg-gray-500"></span>
//         BACKPACKERS HOSTEL & HOMESTAY
//         <span className="block w-16 h-[1px] bg-gray-500"></span>
//       </h2>
//       <h2 className="text-1xl md:text-3xl font-semibold text-gray-800 mb-6 flex items-center justify-center gap-4">
//         Guwahati is your gateway to the North-East, and <span className="brown-text font-semibold">Ghotul</span> is where the journey begins.
//       </h2>


//       {/* Description */}
//       <span>
//         <button
//           onClick={() => setShowDatepicker(true)}
//           className="rounded-lg mt-2 brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md transition-transform duration-200 ease-in-out hover:scale-[1.05]"
//         >
//           Check Availability Calander
//         </button>
//         <p className="text-2xl md:text-xl font-semibold text-gray-600 max-w-3xl mb-6 mt-5">
//           <span className="brown-text font-semibold">*Book</span> directly for the lowest rates and get access to exclusive offers!
//         </p>
//       </span>
//       {/* Availibility calander and Datepicker */}
//       {showDatepicker && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center  items-center z-50 p-4">
//           <div className="light-brown-bg rounded-2xl p-6 w-full max-w-6xl relative shadow-xl">
//             {/* Close Button */}
//             <button
//               onClick={() => setShowDatepicker(false)}
//               className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
//             >
//               <IoMdClose />
//             </button>

//             <h2 className="text-2xl font-bold brown-text mb-6 text-center">Room Availability Calendar</h2>

//             {/* Dynamic Calendar Component */}
//             <div className="max-h-[70vh] overflow-y-auto">
//               <AvailabilityCalendar />
//             </div>
//           </div>
//         </div>

//       )}

//       <div className="bg-[#F9FEFE] w-full mt-5 mb-10">
//         <div className="w-full lg:w-[90%] h-[240px] pt-5 pb-5 mx-auto px-6 bg-white rounded-[20px] shadow-2xl relative z-[10]">
//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-5 text-center">
//             {stats.map((item, i) => (
//               <div
//                 key={i}
//                 className="flex flex-col items-center transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-lg p-2"
//               >
//                 {/* Icon */}
//                 <div className="mb-2 w-16 h-16 rounded-full bg-[#F4E1D2] hover:bg-[#E6C9A8] transition-all duration-300 flex items-center justify-center">
//                   {item.icon}
//                 </div>



//                 {/* Number */}
//                 <h3 className="text-2xl sm:text-3xl font-bold text-[#A34717]">
//                   {item.suffix === "∞" ? (
//                     "∞"
//                   ) : (
//                     <CountUp
//                       end={item.value}
//                       duration={2.5}
//                       separator=","
//                       decimals={item.value % 1 !== 0 ? 1 : 0}
//                     />
//                   )}
//                   {item.suffix !== "∞" && item.suffix}
//                 </h3>

//                 {/* Label */}
//                 <p className="text-xs sm:text-sm text-gray-600 font-medium">
//                   {item.label}
//                 </p>

//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <p className="text-xl mt-4 md:text-xl text-gray-600 max-w-7xl mb-14">
//         More comfort, less spend — a budget-friendly hostel in <span className="brown-text font-semibold">Manik Nagar</span>  (Opp City Center Mall & next to Ganeshguri). Built for backpackers and explorers, <span className="brown-text font-semibold">Ghotul</span> offers safety, hygiene, and comfort — wrapped in a blend of tradition and modern vibes that feels both rooted and welcoming.
//       </p>
//       {/* Image */}
//       <div className="w-full flex justify-center">
//         <div className="relative group w-full max-w-6xl overflow-hidden  rounded-2xl border-2 border-black dark:border-black shadow-xl dark:shadow-black transition-all duration-500 ease-in-out hover:scale-105">
//           <Image
//             src="/Images/Home/Main.png"
//             alt="Ghotul Hostel"
//             width={1200}
//             height={700}
//             className="object-cover w-full h-[60vh] sm:h-[70vh] lg:h-[80vh] transition-all duration-500 ease-in-out group-hover:brightness-110 group-hover:contrast-110"
//             priority
//           />
//           {/* Optional overlay for night mode look */}
//           <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 dark:from-black/60 dark:to-black/40 transition-opacity duration-500"></div>
//         </div>
//       </div>
//       <p className="text-xl md:text-xl text-gray-600 max-w-7xl mt-14">
//         In just 3 months, travellers rated Ghotul <span className="brown-text font-semibold">4.9★ </span> and 71% of guests are repeat customers. <span className="brown-text font-semibold">Ghotul</span> has become more than just a hostel — it’s a movement of young people finding connection, comfort, and purpose in their travels. No wonder 90% of reviews from guests call<span className="brown-text font-semibold">Ghotul</span> their <span className="brown-text uppercase text-2xl font-semibold">“home away from home”</span> .
//       </p>
//     </div>
//   );
// };

// export default Page2;




"use client";
import React, { useState } from "react";
import Image from "next/image";
import { IoMdClose } from "react-icons/io";
import AvailabilityCalendar from "../Pages/AvailabilityCalander";
import { UsersIcon, GlobeAltIcon, StarIcon } from "@heroicons/react/24/solid";
import { GiPartyPopper } from "react-icons/gi";
import CountUp from "react-countup";
import { FaHome, FaSmileBeam, FaBed } from "react-icons/fa";

const Page2: React.FC = () => {
  const [showDatepicker, setShowDatepicker] = useState(false);

  const stats = [
    {
      icon: <UsersIcon className="w-10 h-10 brown-text" />,
      value: 3000,
      suffix: "+",
      label: "Travellers Welcomed with Warmth & Stories",
    },
    {
      icon: <GlobeAltIcon className="w-10 h-10 brown-text" />,
      value: 50,
      suffix: "+",
      label: "International Guests Experienced Ghotul Spirit",
    },
    {
      icon: <FaHome className="w-10 h-10 brown-text" />,
      value: 2000,
      suffix: "+",
      label: "Solo Explorers Found Companionship & Comfort",
    },
    {
      icon: <FaSmileBeam className="w-10 h-10 brown-text" />,
      value: 71,
      suffix: "%",
      label: "Guests Return — One Stay is Never Enough",
    },
    {
      icon: <StarIcon className="w-10 h-10 brown-text" />,
      value: 4.9,
      suffix: "★",
      label: "Average Rating Across Platforms",
    },
    {
      icon: <FaBed className="w-10 h-10 brown-text" />,
      value: 90,
      suffix: "%",
      label: "Guests Call Ghotul Their 'Home Away from Home'",
    },
    {
      icon: <GiPartyPopper className="w-10 h-10 brown-text" />,
      value: 0,
      suffix: "∞",
      label: "Countless Memories Created — and Many More to Come",
    },
  ];

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 py-10 md:py-16 bg-white">
      {/* ===== Brand Name ===== */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold cinzel-text tracking-wide brown-text mb-4 md:mb-6">
        GHOTUL
      </h1>

      {/* ===== Taglines ===== */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl cinzel-text font-semibold text-gray-800 mb-3 flex flex-wrap items-center justify-center gap-3">
        <span className="block w-10 sm:w-16 h-[1px] bg-gray-500"></span>
        BACKPACKERS HOSTEL & HOMESTAY
        <span className="block w-10 sm:w-16 h-[1px] bg-gray-500"></span>
      </h2>

      <h3 className="text-base sm:text-lg md:text-2xl font-semibold text-gray-800 mb-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
        Guwahati is your gateway to the North-East, and{" "}
        <span className="brown-text font-semibold">Ghotul</span> is where the
        journey begins.
      </h3>

      {/* ===== Booking Section ===== */}
      <div className="flex flex-col items-center">
        <button
          onClick={() => setShowDatepicker(true)}
          className="rounded-lg mt-2 brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md transition-transform duration-200 ease-in-out hover:scale-[1.05]"
        >
          Check Availability Calendar
        </button>
        <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-600 max-w-2xl mb-6 mt-4">
          <span className="brown-text font-semibold">*Book</span> directly for
          the lowest rates and get access to exclusive offers!
        </p>
      </div>

      {/* ===== Datepicker Modal ===== */}
      {showDatepicker && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
          <div className="light-brown-bg rounded-2xl p-6 w-full max-w-6xl relative shadow-xl">
            <button
              onClick={() => setShowDatepicker(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
            >
              <IoMdClose />
            </button>

            <h2 className="text-xl sm:text-2xl font-bold brown-text mb-6 text-center">
              Room Availability Calendar
            </h2>

            <div className="max-h-[80vh] overflow-y-auto">
              <AvailabilityCalendar user={null} />
            </div>
          </div>
        </div>
      )}

      {/* ===== Stats Section ===== */}
      <div className="bg-[#F9FEFE] w-full mt-5 mb-10 px-2">
        <div className="w-full lg:w-[90%] py-6 mx-auto bg-white rounded-[20px] shadow-2xl relative z-[10]">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5 md:gap-8 px-4 sm:px-6 text-center">
            {stats.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-lg p-2"
              >
                <div className="mb-2 w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-[#F4E1D2] hover:bg-[#E6C9A8] flex items-center justify-center transition-all duration-300">
                  {item.icon}
                </div>

                <h3 className="text-lg sm:text-2xl font-bold text-[#A34717]">
                  {item.suffix === "∞" ? (
                    "∞"
                  ) : (
                    <CountUp
                      end={item.value}
                      duration={2.5}
                      separator=","
                      decimals={item.value % 1 !== 0 ? 1 : 0}
                    />
                  )}
                  {item.suffix !== "∞" && item.suffix}
                </h3>

                <p className="text-[10px] sm:text-xs md:text-sm text-gray-600 font-medium leading-tight">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Description Text ===== */}
      <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-6xl mb-10 px-4">
        More comfort, less spend — a budget-friendly hostel in{" "}
        <span className="brown-text font-semibold">Manik Nagar</span> (Opp City
        Center Mall & next to Ganeshguri). Built for backpackers and explorers,{" "}
        <span className="brown-text font-semibold">Ghotul</span> offers safety,
        hygiene, and comfort — wrapped in a blend of tradition and modern vibes
        that feels both rooted and welcoming.
      </p>

      {/* ===== Image Section ===== */}
      <div className="w-full flex justify-center px-4">
        <div className="relative group w-full max-w-6xl overflow-hidden rounded-2xl border border-black shadow-xl transition-all duration-500 ease-in-out hover:scale-105">
          <Image
            src="/Images/Home/Main.png"
            alt="Ghotul Hostel"
            width={1200}
            height={700}
            className="object-cover w-full h-[40vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] transition-all duration-500 ease-in-out group-hover:brightness-110 group-hover:contrast-110"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 transition-opacity duration-500"></div>
        </div>
      </div>

      {/* ===== Final Text ===== */}
      <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-6xl mt-10 px-4">
        In just 3 months, travellers rated{" "}
        <span className="brown-text font-semibold">Ghotul</span>{" "}
        <span className="brown-text font-semibold">4.9★</span> and 71% of guests
        are repeat customers.{" "}
        <span className="brown-text font-semibold">Ghotul</span> has become more
        than just a hostel — it’s a movement of young people finding connection,
        comfort, and purpose in their travels. No wonder 90% of reviews from
        guests call{" "}
        <span className="brown-text font-semibold uppercase text-xl font-semibold">
          “Home Away From Home”
        </span>
        .
      </p>
    </div>
  );
};

export default Page2;
