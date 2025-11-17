/* eslint-disable @typescript-eslint/no-explicit-any */
// // /* eslint-disable @typescript-eslint/no-explicit-any */
// // /* eslint-disable @next/next/no-img-element */
// // import { motion } from "framer-motion";
// // import { JSX } from "react";
// // import { FaWifi, FaTv, FaUtensils, FaSnowflake } from "react-icons/fa";

// // export default function RoomCard({ room }: any) {
// //   const icons: Record<string, JSX.Element> = {
// //     WiFi: <FaWifi />,
// //     TV: <FaTv />,
// //     Breakfast: <FaUtensils />,
// //     AC: <FaSnowflake />,
// //   };

// //   return (
// //     <motion.div
// //       whileHover={{ scale: 1.03 }}
// //       className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden"
// //     >
// //       <img
// //         src={room.image}
// //         alt={room.name}
// //         className="w-full h-40 object-cover"
// //       />
// //       <div className="p-4">
// //         <h3 className="text-lg font-semibold text-[#8B3B0F]">{room.name}</h3>
// //         <p className="text-gray-600 text-sm">{room.type}</p>
// //         <p className="text-gray-500 text-sm mt-1">{room.capacity}</p>
// //         <p className="text-[#8B3B0F] font-bold mt-2">₹{room.price}/night</p>

// //         <div className="flex gap-3 mt-2 text-[#8B3B0F] text-lg">
// //           {room.facilities.map((f: string, i: number) => (
// //             <span key={i}>{icons[f]}</span>
// //           ))}
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // }







// /* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// // import Taj from "../../../public/Images/s1.png";
// import RoomsData from "../../../../public/data/Room.json";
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
//       <div id="rooms" className="pt-5 pb-5">
//         <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold brown-text text-center mb-5">
//           Rooms Section
//         </h2>

//         <div className="w-full lg:px-[10%] px-[5%]">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

//             {filteredRooms.map((room) => (
//               <div
//                 key={room.id}
//                 className="
//             bg-white rounded-2xl shadow-xl 
//             overflow-hidden cursor-pointer 
//             hover:shadow-2xl transition-all duration-300
//             flex flex-col 
//           ">
//                 {/* ====== ROOM IMAGE SWIPER ====== */}
//                 <div className="relative">
//                   <Swiper
//                     modules={[Pagination]}
//                     pagination={{
//                       clickable: true,
//                       dynamicBullets: true,
//                     }}
//                     className="w-full h-[150px] sm:h-[180px] md:h-[200px] rounded-t-2xl"
//                   >
//                     {room.photos.map((photo, index) => (
//                       <SwiperSlide key={index}>
//                         <img
//                           src={photo}
//                           alt={`${room.title} ${index + 1}`}
//                           loading="lazy"
//                           className="w-full h-full object-cover"
//                         />
//                       </SwiperSlide>
//                     ))}
//                   </Swiper>
//                 </div>

//                 {/* ====== ROOM DETAILS BAR ====== */}
//                 <div className="bg-[#A34717] flex justify-between px-4 py-3 text-sm text-white font-medium">
//                   <span>👤 Adults: {room.adults}</span>
//                   <span>📏 Size: {room.size}</span>
//                 </div>

//                 {/* ====== CONTENT & PRICE SECTION ====== */}
//                 <div className="px-6 flex flex-col justify-between flex-grow">
//                   {/* PRICE + WISHLIST */}
//                   <div className="border-t py-3 flex justify-between items-center">
//                     <p className="text-2xl font-bold text-[#000]">₹{room.price}</p>

//                     <button

//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleRoomClick(room.id)
//                       }}
//                       className="w-11 h-11 bg-[#A34717] rounded-full shadow-md hover:scale-110 transition text-white flex items-center justify-center"
//                     >
//                       <BookmarkIcon className="w-5 h-5" />
//                     </button>
//                   </div>

//                 </div>
//               </div>
//             ))}

//           </div>
//         </div>
//       </div>

//     </>
//   );
// };

// export default Page;





"use client";

import React, { useState } from "react";
import useSWR from "swr";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { BookmarkIcon } from "@heroicons/react/24/solid";

import "swiper/css";
import "swiper/css/pagination";


const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";
const fetcher = (url: string) => fetch(url).then(res => res.json());

const Page = () => {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Dorm", "Suite", "Private"];

  const { data, error, isLoading } = useSWR(
    `${baseUrl}/api/rooms`,
    fetcher
  );

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error loading rooms</p>;

  const RoomsData = data?.data || [];

  const filteredRooms =
    activeTab === "All"
      ? RoomsData
      : RoomsData.filter((room: any) => room.type === activeTab);

  const handleRoomClick = (roomId: string) => {
    window.location.href = `/rooms/${roomId}`;
  };

  return (
    <div id="rooms" className="pt-5 pb-5">
      <h2 className="text-3xl font-bold brown-text text-center mb-5">Rooms</h2>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border 
              ${activeTab === tab
                ? "bg-[#A34717] text-white border-[#A34717]"
                : "text-[#A34717] border-[#A34717]"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Rooms Grid */}
      <div className="w-full lg:px-[10%] px-[5%]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room: any) => (
            <div
              key={room.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer"
            >
              {/* Image Slider */}
              <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true, dynamicBullets: true }}
                className="w-full h-[200px]"
              >
                {room.photos?.map((photo: string, index: number) => (
                  <SwiperSlide key={index}>
                    <img src={photo} className="w-full h-full object-cover" />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Info */}
              <div className="bg-[#A34717] text-white p-3 flex justify-between">
                <span>👤 Adults: {room.adults}</span>
                <span>📏 Size: {room.size}</span>
              </div>

              <div className="p-5 border-t">
                <div className="flex justify-between items-center">
                  <p className="text-2xl font-bold">₹{room.price}</p>

                  <button
                    onClick={() => handleRoomClick(room.id)}
                    className="w-10 h-10 bg-[#A34717] rounded-full text-white flex items-center justify-center"
                  >
                    <BookmarkIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Page;
