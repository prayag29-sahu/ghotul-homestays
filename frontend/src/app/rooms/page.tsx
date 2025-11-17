/* eslint-disable @typescript-eslint/no-explicit-any */

// /* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import Taj from "../../../public/Images/s1.png";
// import RoomsData from "../../../public/data/Room.json";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination } from "swiper/modules";
// import { BookmarkIcon } from "@heroicons/react/24/solid";

// import "swiper/css";
// import "swiper/css/pagination";

// const Page = () => {
//   const [activeTab, setActiveTab] = useState("All");
//   const tabs = ["All", "Dorm", "Suite", "Private"];

//   const filteredRooms =
//     activeTab === "All"
//       ? RoomsData
//       : RoomsData.filter((room) => room.type === activeTab);

//   // Click handler for rooms - direct redirect
//   const handleRoomClick = (roomId: string) => {
//     window.location.href = `/rooms/${roomId}`;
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
//       </div>

//       {/* Tabs */}
//       <div className="w-full lg:px-[12%] px-[5%] py-12 md:py-20 flex flex-col md:flex-row justify-between items-center gap-6">
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold brown-text">
//           Rooms Section
//         </h2>
//         <div className="flex flex-wrap justify-center gap-3">
//           {tabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded-md transition duration-200 text-sm sm:text-base ${
//                 activeTab === tab
//                   ? "brown-bg text-white"
//                   : "border border-[#A34717] brown-text hover:bg-[#ffa472] hover:text-white"
//               }`}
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
//     </>
//   );
// };

// export default Page;




/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import Taj from "../../../public/Images/s1.png";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination } from "swiper/modules";
// import { BookmarkIcon } from "@heroicons/react/24/solid";

// import "swiper/css";
// import "swiper/css/pagination";
// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// /* 🔥 FIX BROKEN IMAGE PATHS */
// const fixUrl = (url: string) => {
//   if (!url) return "/placeholder.png";
//   if (url.startsWith("http")) return url;
//   if (url.startsWith("/")) return url;
//   return "/" + url;
// };

// export default function Page() {
//   const [activeTab, setActiveTab] = useState("All");
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   const tabs = ["All", "Dorm", "Suite", "Private"];

//   // 🔥 Fetch rooms from backend
//   useEffect(() => {
//     const fetchRooms = async () => {
//       try {
//         setLoading(true);
//         const res = await fetch(`${baseUrl}/api/rooms`);
//         const data = await res.json();
//         setRooms(data);
//       } catch (err) {
//         console.error("Error fetching rooms:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRooms();
//   }, []);

//   // 🔥 Loading Spinner
//   if (loading)
//     return (
//       <div className="flex justify-center items-center py-20">
//         <div className="w-12 h-12 border-4 border-[#8B3B0F]/30 border-t-[#8B3B0F] rounded-full animate-spin"></div>
//       </div>
//     );

//   // 🔥 Apply filtering
//   const filteredRooms =
//     activeTab === "All"
//       ? rooms
//       : rooms.filter((room) => room.type === activeTab);

//   // 🔥 On click navigate to room details page
//   const handleRoomClick = (roomId: string) => {
//     window.location.href = `/rooms/${roomId}`;
//   };

//   return (
//     <>
//       {/* Banner Section */}
//       <div
//         className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
//         style={{ backgroundImage: `url(${Taj.src})` }}
//       >
//         <div className="absolute inset-0 bg-black/25"></div>
//       </div>

//       {/* Tabs */}
//       <div className="w-full lg:px-[12%] px-[5%] py-12 md:py-20 flex flex-col md:flex-row justify-between items-center gap-6">
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold brown-text">
//           Rooms Section
//         </h2>

//         <div className="flex flex-wrap justify-center gap-3">
//           {tabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded-md transition duration-200 text-sm sm:text-base ${
//                 activeTab === tab
//                   ? "brown-bg text-white"
//                   : "border border-[#A34717] brown-text hover:bg-[#ffa472] hover:text-white"
//               }`}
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
//               {/* Swiper Images */}
//               <div className="relative">
//                 <Swiper
//                   modules={[Pagination]}
//                   pagination={{ clickable: true }}
//                   className="w-full h-[220px] sm:h-[250px] md:h-[280px]"
//                 >
//                   {room.photos.map((photo: string, index: number) => (
//                     <SwiperSlide key={index}>
//                       <img
//                         src={fixUrl(photo)}
//                         alt={`${room.title} ${index + 1}`}
//                         className="w-full h-full object-cover"
//                       />
//                     </SwiperSlide>
//                   ))}
//                 </Swiper>
//               </div>

//               {/* Room Info bar */}
//               <div className="bg-[#A34717] flex justify-between px-4 py-3 text-sm text-white">
//                 <span>👤 Adults: {room.adults}</span>
//                 <span>📏 Size: {room.size}</span>
//               </div>

//               {/* Content */}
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
//                   <p className="text-lg font-bold text-[#000]">
//                     ₹{room.price}
//                   </p>

//                   <button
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
//     </>
//   );
// }


/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Taj from "../../../public/Images/s1.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { BookmarkIcon } from "@heroicons/react/24/solid";

import "swiper/css";
import "swiper/css/pagination";
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";
/* 🔥 FIX BROKEN IMAGE PATHS */
const fixUrl = (url: string) => {
  if (!url) return "/placeholder.jpg";
  if (url.startsWith("http")) return url;
  if (url.startsWith("/")) return url;
  return "/" + url;
};

export default function RoomsPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const tabs = ["All", "Dorm", "Suite", "Private"];

  /* 🔥 FETCH ROOMS FROM NODE BACKEND */
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${baseUrl}/api/rooms`);
        const json = await res.json();

        console.log("ROOM DATA → ", json);

        // backend returns { success: true, data: [...] }
        setRooms(Array.isArray(json.data) ? json.data : []);
      } catch (err) {
        console.error("ERROR FETCHING ROOMS:", err);
        setRooms([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  /* 🔥 LOADING SPINNER */
  if (loading)
    return (
      <div className="flex justify-center items-center py-20">
        <div className="w-12 h-12 border-4 border-[#8B3B0F]/30 border-t-[#8B3B0F] rounded-full animate-spin"></div>
      </div>
    );

  /* 🔥 FILTER */
  const filteredRooms =
    activeTab === "All"
      ? rooms
      : rooms.filter((room) => room.type === activeTab);

  /* 🔥 ROOM CLICK NAVIGATION */
  const handleRoomClick = (roomId: string) => {
    window.location.href = `/rooms/${roomId}`;
  };

  return (
    <>
      {/* Banner Section */}
      <div
        className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
        style={{ backgroundImage: `url(${Taj.src})` }}
      >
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
          {filteredRooms.map((room) => {
            /* 🔥 SAFE PHOTOS HANDLING (string → array) */
            const photos = Array.isArray(room.photos)
              ? room.photos
              : [room.photos];

            return (
              <div
                key={room.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col cursor-pointer hover:shadow-xl transition"
                onClick={() => handleRoomClick(room.id)}
              >
                {/* Swiper for Photos */}
                <div className="relative">
                  <Swiper
                    modules={[Pagination]}
                    pagination={{ clickable: true }}
                    className="w-full h-[220px] sm:h-[250px] md:h-[280px]"
                  >
                    {photos.map((photo: string, index: number) => (
                      <SwiperSlide key={index}>
                        <img
                          src={fixUrl(photo)}
                          alt={`${room.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                {/* Room detail bar */}
                <div className="bg-[#A34717] flex justify-between px-4 py-3 text-sm text-white">
                  <span>👤 Adults: {room.adults}</span>
                  <span>📏 Size: {room.size}</span>
                </div>

                {/* Details */}
                <div className="px-6 pt-4 pb-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold mb-2">
                      {room.title}
                    </h3>
                    <p className="text-sm text-gray-500 line-clamp-3">
                      {room.description}
                    </p>
                  </div>

                  {/* Price + Wishlist */}
                  <div className="border-t mt-4 pt-4 flex justify-between items-center">
                    <p className="text-lg font-bold text-[#000]">
                      ₹{room.price}
                    </p>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        alert("❤️ Added to wishlist!");
                      }}
                      className="w-10 h-10 bg-[#A34717] rounded-full flex items-center justify-center text-white hover:scale-110 transition"
                    >
                      <BookmarkIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}





// /* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import Taj from "../../../public/Images/s1.png";
// import RoomsData from "../../../public/data/Rooms.json";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination } from "swiper/modules";
// import { BookmarkIcon } from "@heroicons/react/24/solid";

// import "swiper/css";
// import "swiper/css/pagination";
// import LoginPage from "@/components/Pages/Login";
// import router from "next/router";
// type AvailabilityCalendarProps = {
//   onBookingComplete?: () => void;
// };
// const Page = () => {
//   const onBookingComplete = () => { };
//   const [activeTab, setActiveTab] = useState("All");
//   const tabs = ["All", "Dorm", "Suite", "Private"];
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showLoginPopup, setShowLoginPopup] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);
//   const [showBookingPopup, setShowBookingPopup] = useState(false);
//   useEffect(() => {
//     const token = localStorage.getItem("userToken");
//     setIsLoggedIn(!!token);
//   }, [showLogin]);


//   const filteredRooms =
//     activeTab === "All"
//       ? RoomsData
//       : RoomsData.filter((room) => room.type === activeTab);

//   // Click handler for rooms - direct redirect
//   const handleRoomClick = (roomId: string) => {
//     const token = localStorage.getItem("userToken"); // check here also

//     if (!token) {
//       setShowLoginPopup(true);
//     } else {
//       setShowBookingPopup(true);
//       setTimeout(() => {
//         setShowBookingPopup(false);
//         router.push("/rooms");
//       }, 1500);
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
//       </div>

//       {/* Tabs */}
//       <div className="w-full lg:px-[12%] px-[5%] py-12 md:py-20 flex flex-col md:flex-row justify-between items-center gap-6">
//         <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold brown-text">
//           Rooms Section
//         </h2>
//         <div className="flex flex-wrap justify-center gap-3">
//           {tabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded-md transition duration-200 text-sm sm:text-base ${activeTab === tab
//                 ? "brown-bg text-white"
//                 : "border border-[#A34717] brown-text hover:bg-[#ffa472] hover:text-white"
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
//         {/* Login Popup */}
//         {showLoginPopup && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//             <div className="bg-white rounded-xl p-8 max-w-md w-full text-center relative">
//               <h2 className="text-2xl font-bold mb-4">Please Login First</h2>
//               <p className="mb-6">You need to login before booking a room.</p>
//               <button
//                 onClick={() => {
//                   setShowLogin(true);
//                   setShowLoginPopup(false);
//                 }}
//                 className="brown-bg text-white px-6 py-2 rounded-full hover:bg-[#a97648]"
//               >
//                 Go to Login
//               </button>
//               <button
//                 className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
//                 onClick={() => setShowLoginPopup(false)}
//               >
//                 ✕
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Login Form Modal */}
//         {showLogin && (
//           <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//             <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
//               <button
//                 onClick={() => setShowLogin(false)}
//                 className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl"
//               >
//                 ✕
//               </button>
//               <LoginPage />
//             </div>
//           </div>
//         )}

//         {/* Booking Success Popup */}
//         {showBookingPopup && (
//           <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//             <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl text-center">
//               <h2 className="text-2xl font-bold brown-text">✅ Booking process will continue...</h2>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default Page;
