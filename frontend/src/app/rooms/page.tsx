// /* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import Taj from "../../../public/Images/s1.png";
// import RoomsData from "../../../public/data/Rooms.json";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination } from "swiper/modules";
// import { BookmarkIcon } from "@heroicons/react/24/solid";
// import LoginPage from "@/components/Pages/Login";

// import "swiper/css";
// import "swiper/css/pagination";

// const Page = () => {
//   const [activeTab, setActiveTab] = useState("All");
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showLoginPopup, setShowLoginPopup] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);
//   const [targetRoomId, setTargetRoomId] = useState<string | null>(null);

//   const tabs = ["All", "Dorm", "Suite", "Private"];

//   const filteredRooms =
//     activeTab === "All"
//       ? RoomsData
//       : RoomsData.filter((room) => room.type === activeTab);

//   // ✅ Check user login on mount
//   useEffect(() => {
//     const token = localStorage.getItem("userToken");
//     if (token && token !== "undefined" && token !== "") {
//       setIsLoggedIn(true);
//     } else {
//       setIsLoggedIn(false);
//     }
//   }, []);

//   // ✅ Click handler for rooms
//   const handleRoomClick = (roomId: string) => {
//     const token = localStorage.getItem("userToken");

//     if (token && token !== "undefined" && token !== "") {
//       // User is logged in
//       window.location.href = `/rooms/${roomId}`;
//     } else {
//       // Not logged in
//       setTargetRoomId(roomId);
//       setShowLoginPopup(true);
//     }
//   };

//   // ✅ Handle successful login
//   const handleLoginSuccess = () => {
//     localStorage.setItem("userToken", "sample_token"); // Save dummy token
//     setIsLoggedIn(true);
//     setShowLogin(false);
//     setShowLoginPopup(false);

//     // Redirect after login
//     if (targetRoomId) {
//       window.location.href = `/rooms/${targetRoomId}`;
//       setTargetRoomId(null);
//     }
//   };

//   return (
//     <>
//       {/* Banner Section */}
//       <div
//         className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
//         style={{
//           backgroundImage: `url(${Taj.src})`,
//         }}
//       >
//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/25"></div>

//         {/* Content */}
//         {/* <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-10 pb-6">
         
//           <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 w-full">
           
//             <h1 className="text-lg sm:text-1xl md:text-2xl lg:text-3xl cinzel-text text-white leading-snug">
//               🛋️ Stay. Relax. Connect<br /> “Pick your room and dive into a lively, friendly, and safe community at Ghotul.”
//             </h1>


//             <div className="mt-4 sm:mt-0 ml-auto w-fit px-3 sm:px-4 py-2 light-brown-bg text-gray-800 rounded shadow text-sm sm:text-lg">
//               <Link href="/" className="text-gray-700 hover:text-black">
//                 Home
//               </Link>{" "}
//               &nbsp;/&nbsp;
//               <span className="brown-text">Rooms</span>
//             </div>
//           </div>
//         </div> */}
//       </div>


//       {/* Tabs */}
//       <div className="w-full lg:px-[12%] px-[5%] py-12 md:py-20 flex flex-col md:flex-row justify-between items-center gap-6">
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold brown-text">
//           Rooms Section
//         </h2>
//         <div className="flex flex-wrap justify-center gap-3">
//           {tabs.map((tab) => (
//             <button
//             aria-label="Rooms"
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded-md transition duration-200 text-sm sm:text-base ${activeTab === tab
//                   ? "brown-bg text-white"
//                   : "border border-[#A34717] brown-text hover:bg-[#ffa472] hover:text-white"
//                 }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Rooms Grid */}
//       <div className="w-full lg:px-[12%] px-[5%] pb-16">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredRooms.map((room) => (
//             <div
//               key={room.id}
//               className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col cursor-pointer"
//               onClick={() => handleRoomClick(room.id)}
//             >
//               <div className="relative">
//                 <Swiper
//                   modules={[Pagination]}
//                   pagination={{ clickable: true }}
//                   className="w-full h-[220px] sm:h-[250px] md:h-[280px]"
//                 >
//                   {room.photos.map((photo, index) => (
//                     <SwiperSlide key={index}>
//                       <img
//                         src={photo}
//                         alt={`${room.title} ${index + 1}`}
//                         className="w-full h-full object-cover"
//                       />
//                     </SwiperSlide>
//                   ))}
//                 </Swiper>
//               </div>

//               <div className="bg-[#A34717] flex justify-between px-4 py-3 text-sm text-white">
//                 <span>👤 Adults: {room.adults}</span>
//                 <span>📏 Size: {room.size}</span>
//               </div>

//               <div className="px-6 pt-4 pb-6 flex flex-col justify-between">
//                 <div>
//                   <h3 className="text-xl sm:text-2xl font-semibold mb-2">
//                     {room.title}
//                   </h3>
//                   <p className="text-sm text-gray-500 line-clamp-3">
//                     {room.description}
//                   </p>
//                 </div>
//                 <div className="border-t mt-4 pt-4 flex justify-between items-center">
//                   <p className="text-lg font-bold text-[#000]">₹{room.price}</p>
//                   <button
//                   aria-label="Book now"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       alert("❤️ Added to wishlist!");
//                     }}
//                     className="w-10 h-10 bg-[#A34717] rounded-full flex items-center justify-center text-white"
//                   >
//                     <BookmarkIcon className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* 🔐 Login Prompt Popup */}
//       {showLoginPopup && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white rounded-lg p-8 max-w-md w-full relative shadow-xl text-center">
//             <button
//             aria-label="close login popup"
//               onClick={() => setShowLoginPopup(false)}
//               className="absolute top-3 right-3 text-gray-600 hover:text-black"
//             >
//               ✕
//             </button>
//             <h2 className="text-2xl font-bold mb-3">Please Log In</h2>
//             <p className="text-gray-600 mb-6">
//               You must be logged in to view room details.
//             </p>
//             <button
//             aria-label="go to login"
//               onClick={() => {
//                 setShowLogin(true);
//                 setShowLoginPopup(false);
//               }}
//               className="brown-bg text-white px-6 py-2 rounded-full hover:bg-[#a97648]"
//             >
//               Go to Login
//             </button>
//           </div>
//         </div>
//       )}

//       {/* 🔐 Actual Login Page */}
//       {showLogin && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
//             <button
//             aria-label="close login popup"
//               onClick={() => setShowLogin(false)}
//               className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl"
//             >
//               ✕
//             </button>
//             <LoginPage onLoginSuccess={handleLoginSuccess} />
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Page;







/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Taj from "../../../public/Images/s1.png";
import RoomsData from "../../../public/data/Rooms.json";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { BookmarkIcon } from "@heroicons/react/24/solid";

import "swiper/css";
import "swiper/css/pagination";

const Page = () => {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Dorm", "Suite", "Private"];

  const filteredRooms =
    activeTab === "All"
      ? RoomsData
      : RoomsData.filter((room) => room.type === activeTab);

  // Click handler for rooms - direct redirect
  const handleRoomClick = (roomId: string) => {
    window.location.href = `/rooms/${roomId}`;
  };

  return (
    <>
      {/* Banner Section */}
      <div
        className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${Taj.src})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/25"></div>
      </div>

      {/* Tabs */}
      <div className="w-full lg:px-[12%] px-[5%] py-12 md:py-20 flex flex-col md:flex-row justify-between items-center gap-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold brown-text">
          Rooms Section
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md transition duration-200 text-sm sm:text-base ${
                activeTab === tab
                  ? "brown-bg text-white"
                  : "border border-[#A34717] brown-text hover:bg-[#ffa472] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="w-full lg:px-[12%] px-[5%] pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col cursor-pointer"
              onClick={() => handleRoomClick(room.id)}
            >
              <div className="relative">
                <Swiper
                  modules={[Pagination]}
                  pagination={{ clickable: true }}
                  className="w-full h-[220px] sm:h-[250px] md:h-[280px]"
                >
                  {room.photos.map((photo, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={photo}
                        alt={`${room.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              <div className="bg-[#A34717] flex justify-between px-4 py-3 text-sm text-white">
                <span>👤 Adults: {room.adults}</span>
                <span>📏 Size: {room.size}</span>
              </div>

              <div className="px-6 pt-4 pb-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-2">
                    {room.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-3">
                    {room.description}
                  </p>
                </div>
                <div className="border-t mt-4 pt-4 flex justify-between items-center">
                  <p className="text-lg font-bold text-[#000]">₹{room.price}</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert("❤️ Added to wishlist!");
                    }}
                    className="w-10 h-10 bg-[#A34717] rounded-full flex items-center justify-center text-white"
                  >
                    <BookmarkIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Page;
