// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React, { useState } from "react";
// import { IoMdClose } from "react-icons/io";
// import AvailabilityCalendar from "../Pages/AvailabilityCalander";

// const TextPage = () => {
//   const [openPopup, setOpenPopup] = useState(false);
//   const [popupStep, setPopupStep] = useState("info"); // "info" or "calendar"

//   return (
//     <div>
//       {/* 🌿 Main Section */}
//       <section className="bg-white pb-20 px-[5%]">
//         {/* Header */}
//         <div className="text-center mb-5">
//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide text-gray-900 relative inline-block font-serif">
//             <span className="relative z-10 brown-text">WHY GHOTUL</span>
//             <span className="absolute left-[-110px] top-1/2 w-20 h-[2px] brown-bg hidden sm:block"></span>
//             <span className="absolute right-[-110px] top-1/2 w-20 h-[2px] brown-bg hidden sm:block"></span>
//           </h2>
//         </div>

//         {/* Content Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
//           {/* Image with animation */}
//           <div className="w-full flex justify-center">
//             <div className="relative group w-full max-w-5xl mr-10 rounded-xl overflow-hidden shadow-xl">
//               {/* Image */}
//               <img
//                 src="/Images/Traditions/Traditions.png"
//                 alt="Travel Inspiration"
//                 className="w-full h-[500px] sm:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out rounded-xl border-4  border-[#e6c15a] group-hover:border-[#f5e29b]"
//               />

//               {/* Dark Overlay */}
//               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-700"></div>

//               {/* ✨ Golden Title on Hover */}
//                <div
//                 className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full text-center text-white text-2xl sm:text-3xl font-bold opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-in-out drop-shadow-[0_3px_6px_rgba(0,0,0,0.8)]"
//               >
//                 Timeless Traditions of Ghotul 🌟
//               </div>
//             </div>
//           </div>



//           {/* Text Content */}
//           <div className="text-left space-y-6 mt-10">
//             <h3 className="text-3xl sm:text-4xl font-semibold text-gray-900 leading-snug">
//               ★ Experience the Best of{" "}
//               <span className="text-[#A34717] font-bold">Ghotul!</span>
//             </h3>

//             {/* 🧳 Backpacker-smart comforts */}
//             <div className="flex items-start space-x-4 group">
//               <span className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">
//                 🎒
//               </span>
//               <p className="text-gray-800 text-base sm:text-lg leading-relaxed group-hover:text-[#A34717] transition-colors duration-300">
//                 <span className="font-bold">Backpacker-smart comforts:</span> Air-conditioned
//                 rooms, high-speed Wi-Fi, secure lockers, convenient laundry facilities, and
//                 long-stay offers designed for smart travellers.
//               </p>
//             </div>

//             {/* 🎶 Chill community vibes */}
//             <div className="flex items-start space-x-4 group">
//               <span className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">
//                 🎶
//               </span>
//               <p className="text-gray-800 text-base sm:text-lg leading-relaxed group-hover:text-[#A34717] transition-colors duration-300">
//                 <span className="font-bold">Chill community vibes:</span> Share stories, play
//                 games, vibe to live music, and enjoy quiet hours when it’s time to rest — a
//                 perfect blend of fun and peace.
//               </p>
//             </div>

//             {/* 📍 Prime location */}
//             <div className="flex items-start space-x-4 group">
//               <span className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">
//                 📍
//               </span>
//               <p className="text-gray-800 text-base sm:text-lg leading-relaxed group-hover:text-[#A34717] transition-colors duration-300">
//                 <span className="font-bold">Prime location (Guwahati–Shillong route):</span> Be
//                 at the center of adventure — cafés, transport, and shopping just steps away.
//               </p>
//             </div>

//             {/* ☕ In-house cafe */}
//             <div className="flex items-start space-x-4 group">
//               <span className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform duration-300">
//                 ☕
//               </span>
//               <p className="text-gray-800 text-base sm:text-lg leading-relaxed group-hover:text-[#A34717] transition-colors duration-300">
//                 <span className="font-bold">In-house cafe (Tea Time):</span> Savor aromatic
//                 South Indian Dum Tea, refreshing icy coolers, and shakes — perfect for cozy
//                 mornings or evening chats.
//               </p>
//             </div>

//             {/* CTA Button */}
//             {/* <button
//               onClick={() => setOpenPopup(true)}
//               className="mt-6 px-8 py-3 bg-[#A34717] hover:bg-[#863913] text-white rounded-lg font-semibold text-base sm:text-lg shadow-md transition-transform duration-300 hover:scale-105"
//             >
//               Learn More / Book Now
//             </button> */}
//           </div>
//         </div>
//       </section>

//       {/* 🌟 Popup Overlay */}
//       {openPopup && (
//         <div className="fixed inset-0 z-50 bg-black/70 flex justify-center items-center px-4 sm:px-0">
//           <div className="bg-white rounded-xl max-w-6xl w-full p-6 sm:p-10 relative shadow-2xl overflow-y-auto max-h-[90vh] transition-all duration-300 scale-100">

//             {/* Close Button */}
//             <button
//               onClick={() => setOpenPopup(false)}
//               className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 font-bold text-2xl transition-transform hover:scale-110"
//             >
//               <IoMdClose />
//             </button>

//             {/* STEP 1: Info */}
//             {popupStep === "info" && (
//               <>
//                 <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-900 text-center">
//                   Why Ghotul?
//                 </h2>
//                 <ul className="list-disc list-inside space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed">
//                   <li>
//                     <span className="font-semibold">Backpacker-smart comforts:</span> AC rooms, Wi-Fi,
//                     lockers, laundry, and long-stay deals.
//                   </li>
//                   <li>
//                     <span className="font-semibold">Chill community vibes:</span> Music, games, stories,
//                     and peaceful nights.
//                   </li>
//                   <li>
//                     <span className="font-semibold">Prime location:</span> Guwahati–Shillong route near
//                     cafés, transport & shops.
//                   </li>
//                   <li>
//                     <span className="font-semibold">In-house cafe (Tea Time):</span> Dum Tea, coolers, and shakes await!
//                   </li>
//                 </ul>

//                 <p className="mt-6 text-gray-800 text-center text-base sm:text-lg">
//                   Ready to stay at Ghotul? Check available rooms now!
//                 </p>

//                 <div className="flex justify-center">
//                   <button
//                     onClick={() => setPopupStep("calendar")}
//                     className="mt-4 bg-[#A34717] hover:bg-[#863913] text-white px-8 py-3 rounded-md text-base sm:text-lg font-semibold shadow-md transition-transform hover:scale-105"
//                   >
//                     View Availability
//                   </button>
//                 </div>
//               </>
//             )}

//             {/* STEP 2: Calendar */}
//             {popupStep === "calendar" && (
//               <div className="rounded-2xl p-6 w-full">
//                 <h2 className="text-3xl font-bold text-[#A34717] mb-6 text-center">
//                   Room Availability Calendar
//                 </h2>
//                 <div className="max-h-[70vh] overflow-y-auto">
//                   <AvailabilityCalendar />
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TextPage;





/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import AvailabilityCalendar from "../Pages/AvailabilityCalander";

const TextPage = () => {
  const [openPopup, setOpenPopup] = useState(false);
  const [popupStep, setPopupStep] = useState("info");

  return (
    <div className="w-full overflow-x-hidden">
      {/* 🌿 Main Section */}
      <section className="bg-white pb-16 sm:pb-20 px-[5%] pt-8 sm:pt-14">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-wide text-gray-900 relative inline-block font-serif">
            <span className="relative z-10 brown-text">WHY GHOTUL</span>
            <span className="absolute left-[-70px] md:left-[-110px] top-1/2 w-12 md:w-20 h-[2px] brown-bg hidden sm:block"></span>
            <span className="absolute right-[-70px] md:right-[-110px] top-1/2 w-12 md:w-20 h-[2px] brown-bg hidden sm:block"></span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-7xl mx-auto">
          {/* 🖼️ Image with animation */}
          <div className="flex justify-center w-full order-1 md:order-none">
            <div className="relative group w-full max-w-[650px] rounded-xl overflow-hidden shadow-xl">
              <img
                src="/Images/Traditions/Traditions.png"
                alt="Travel Inspiration"
                className="w-full h-[280px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px] object-fit transform group-hover:scale-105 transition-transform duration-700 ease-in-out rounded-xl border-4 border-[#e6c15a] group-hover:border-[#f5e29b]"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-700"></div>

              {/* ✨ Golden Title on Hover */}
              <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-full text-center text-white text-xl sm:text-2xl md:text-3xl font-bold opacity-0 translate-y-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-in-out drop-shadow-[0_3px_6px_rgba(0,0,0,0.8)]">
                Timeless Traditions of Ghotul 🌟
              </div>
            </div>
          </div>

          {/* 📝 Text Content */}
          <div className="text-left space-y-6 mt-4 md:mt-0">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 leading-snug">
              ★ Experience the Best of{" "}
              <span className="text-[#A34717] font-bold">Ghotul!</span>
            </h3>

            {/* 🧳 Comforts */}
            <div className="flex items-start gap-3 sm:gap-4 group">
              <span className="text-2xl sm:text-3xl group-hover:scale-125 transition-transform duration-300">
                🎒
              </span>
              <p className="text-gray-800 text-sm sm:text-base md:text-lg leading-relaxed group-hover:text-[#A34717] transition-colors duration-300">
                <span className="font-bold">Backpacker-smart comforts:</span> Air-conditioned
                rooms, high-speed Wi-Fi, secure lockers, convenient laundry facilities, and
                long-stay offers designed for smart travellers.
              </p>
            </div>

            {/* 🎶 Vibes */}
            <div className="flex items-start gap-3 sm:gap-4 group">
              <span className="text-2xl sm:text-3xl group-hover:scale-125 transition-transform duration-300">
                🎶
              </span>
              <p className="text-gray-800 text-sm sm:text-base md:text-lg leading-relaxed group-hover:text-[#A34717] transition-colors duration-300">
                <span className="font-bold">Chill community vibes:</span> Share stories, play
                games, vibe to live music, and enjoy quiet hours when it’s time to rest — a
                perfect blend of fun and peace.
              </p>
            </div>

            {/* 📍 Location */}
            <div className="flex items-start gap-3 sm:gap-4 group">
              <span className="text-2xl sm:text-3xl group-hover:scale-125 transition-transform duration-300">
                📍
              </span>
              <p className="text-gray-800 text-sm sm:text-base md:text-lg leading-relaxed group-hover:text-[#A34717] transition-colors duration-300">
                <span className="font-bold">Prime location (Guwahati–Shillong route):</span> Be
                at the center of adventure — cafés, transport, and shopping just steps away.
              </p>
            </div>

            {/* ☕ Cafe */}
            <div className="flex items-start gap-3 sm:gap-4 group">
              <span className="text-2xl sm:text-3xl group-hover:scale-125 transition-transform duration-300">
                ☕
              </span>
              <p className="text-gray-800 text-sm sm:text-base md:text-lg leading-relaxed group-hover:text-[#A34717] transition-colors duration-300">
                <span className="font-bold">In-house cafe (Tea Time):</span> Savor aromatic
                South Indian Dum Tea, refreshing icy coolers, and shakes — perfect for cozy
                mornings or evening chats.
              </p>
            </div>

            {/* CTA Button */}
            {/* Uncomment if you want button */}
            {/* <button
              onClick={() => setOpenPopup(true)}
              className="mt-6 px-6 sm:px-8 py-3 bg-[#A34717] hover:bg-[#863913] text-white rounded-lg font-semibold text-sm sm:text-base md:text-lg shadow-md transition-transform duration-300 hover:scale-105"
            >
              Learn More / Book Now
            </button> */}
          </div>
        </div>
      </section>

      {/* 🌟 Popup Overlay */}
      {openPopup && (
        <div className="fixed inset-0 z-50 bg-black/70 flex justify-center items-center px-2 sm:px-4">
          <div className="bg-white rounded-xl w-full max-w-5xl p-4 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh] animate-fadeIn">
            {/* ❌ Close Button */}
            <button
              onClick={() => setOpenPopup(false)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-600 hover:text-gray-800 font-bold text-2xl transition-transform hover:scale-110"
            >
              <IoMdClose />
            </button>

            {/* STEP 1: Info */}
            {popupStep === "info" && (
              <>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 text-center">
                  Why Ghotul?
                </h2>
                <ul className="list-disc list-inside space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                  <li>
                    <span className="font-semibold">Backpacker-smart comforts:</span> AC rooms, Wi-Fi,
                    lockers, laundry, and long-stay deals.
                  </li>
                  <li>
                    <span className="font-semibold">Chill community vibes:</span> Music, games, stories,
                    and peaceful nights.
                  </li>
                  <li>
                    <span className="font-semibold">Prime location:</span> Guwahati–Shillong route near
                    cafés, transport & shops.
                  </li>
                  <li>
                    <span className="font-semibold">In-house cafe (Tea Time):</span> Dum Tea, coolers, and shakes await!
                  </li>
                </ul>

                <p className="mt-5 sm:mt-6 text-gray-800 text-center text-sm sm:text-base md:text-lg">
                  Ready to stay at Ghotul? Check available rooms now!
                </p>

                <div className="flex justify-center">
                  <button
                    onClick={() => setPopupStep("calendar")}
                    className="mt-4 bg-[#A34717] hover:bg-[#863913] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-md text-sm sm:text-base md:text-lg font-semibold shadow-md transition-transform hover:scale-105"
                  >
                    View Availability
                  </button>
                </div>
              </>
            )}

            {/* STEP 2: Calendar */}
            {popupStep === "calendar" && (
              <div className="rounded-2xl p-4 sm:p-6 w-full">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#A34717] mb-4 sm:mb-6 text-center">
                  Room Availability Calendar
                </h2>
                <div className="max-h-[70vh] overflow-y-auto">
                  <AvailabilityCalendar user={null} />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TextPage;
