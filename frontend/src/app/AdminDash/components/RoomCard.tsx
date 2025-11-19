/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable react-hooks/rules-of-hooks */
// /* eslint-disable @next/next/no-img-element */
// /* eslint-disable jsx-a11y/alt-text */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // // /* eslint-disable @next/next/no-img-element */
// // // // import { motion } from "framer-motion";
// // // // import { JSX } from "react";
// // // // import { FaWifi, FaTv, FaUtensils, FaSnowflake } from "react-icons/fa";

// // // // export default function RoomCard({ room }: any) {
// // // //   const icons: Record<string, JSX.Element> = {
// // // //     WiFi: <FaWifi />,
// // // //     TV: <FaTv />,
// // // //     Breakfast: <FaUtensils />,
// // // //     AC: <FaSnowflake />,
// // // //   };

// // // //   return (
// // // //     <motion.div
// // // //       whileHover={{ scale: 1.03 }}
// // // //       className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden"
// // // //     >
// // // //       <img
// // // //         src={room.image}
// // // //         alt={room.name}
// // // //         className="w-full h-40 object-cover"
// // // //       />
// // // //       <div className="p-4">
// // // //         <h3 className="text-lg font-semibold text-[#8B3B0F]">{room.name}</h3>
// // // //         <p className="text-gray-600 text-sm">{room.type}</p>
// // // //         <p className="text-gray-500 text-sm mt-1">{room.capacity}</p>
// // // //         <p className="text-[#8B3B0F] font-bold mt-2">₹{room.price}/night</p>

// // // //         <div className="flex gap-3 mt-2 text-[#8B3B0F] text-lg">
// // // //           {room.facilities.map((f: string, i: number) => (
// // // //             <span key={i}>{icons[f]}</span>
// // // //           ))}
// // // //         </div>
// // // //       </div>
// // // //     </motion.div>
// // // //   );
// // // // }







// // // /* eslint-disable @typescript-eslint/no-unused-vars */
// // // /* eslint-disable @next/next/no-img-element */
// // // "use client";

// // // import React, { useState } from "react";
// // // import Link from "next/link";
// // // // import Taj from "../../../public/Images/s1.png";
// // // import RoomsData from "../../../../public/data/Room.json";
// // // import { Swiper, SwiperSlide } from "swiper/react";
// // // import { Pagination } from "swiper/modules";
// // // import { BookmarkIcon } from "@heroicons/react/24/solid";

// // // import "swiper/css";
// // // import "swiper/css/pagination";

// // // const Page = () => {
// // //   const [activeTab, setActiveTab] = useState("All");
// // //   const tabs = ["All", "Dorm", "Suite", "Private"];

// // //   const filteredRooms =
// // //     activeTab === "All"
// // //       ? RoomsData
// // //       : RoomsData.filter((room) => room.type === activeTab);

// // //   // Click handler for rooms - direct redirect
// // //   const handleRoomClick = (roomId: string) => {
// // //     window.location.href = `/rooms/${roomId}`;
// // //   };

// // //   return (
// // //     <>
// // //       <div id="rooms" className="pt-5 pb-5">
// // //         <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold brown-text text-center mb-5">
// // //           Rooms Section
// // //         </h2>

// // //         <div className="w-full lg:px-[10%] px-[5%]">
// // //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

// // //             {filteredRooms.map((room) => (
// // //               <div
// // //                 key={room.id}
// // //                 className="
// // //             bg-white rounded-2xl shadow-xl 
// // //             overflow-hidden cursor-pointer 
// // //             hover:shadow-2xl transition-all duration-300
// // //             flex flex-col 
// // //           ">
// // //                 {/* ====== ROOM IMAGE SWIPER ====== */}
// // //                 <div className="relative">
// // //                   <Swiper
// // //                     modules={[Pagination]}
// // //                     pagination={{
// // //                       clickable: true,
// // //                       dynamicBullets: true,
// // //                     }}
// // //                     className="w-full h-[150px] sm:h-[180px] md:h-[200px] rounded-t-2xl"
// // //                   >
// // //                     {room.photos.map((photo, index) => (
// // //                       <SwiperSlide key={index}>
// // //                         <img
// // //                           src={photo}
// // //                           alt={`${room.title} ${index + 1}`}
// // //                           loading="lazy"
// // //                           className="w-full h-full object-cover"
// // //                         />
// // //                       </SwiperSlide>
// // //                     ))}
// // //                   </Swiper>
// // //                 </div>

// // //                 {/* ====== ROOM DETAILS BAR ====== */}
// // //                 <div className="bg-[#A34717] flex justify-between px-4 py-3 text-sm text-white font-medium">
// // //                   <span>👤 Adults: {room.adults}</span>
// // //                   <span>📏 Size: {room.size}</span>
// // //                 </div>

// // //                 {/* ====== CONTENT & PRICE SECTION ====== */}
// // //                 <div className="px-6 flex flex-col justify-between flex-grow">
// // //                   {/* PRICE + WISHLIST */}
// // //                   <div className="border-t py-3 flex justify-between items-center">
// // //                     <p className="text-2xl font-bold text-[#000]">₹{room.price}</p>

// // //                     <button

// // //                       onClick={(e) => {
// // //                         e.stopPropagation();
// // //                         handleRoomClick(room.id)
// // //                       }}
// // //                       className="w-11 h-11 bg-[#A34717] rounded-full shadow-md hover:scale-110 transition text-white flex items-center justify-center"
// // //                     >
// // //                       <BookmarkIcon className="w-5 h-5" />
// // //                     </button>
// // //                   </div>

// // //                 </div>
// // //               </div>
// // //             ))}

// // //           </div>
// // //         </div>
// // //       </div>

// // //     </>
// // //   );
// // // };

// // // export default Page;







// // /* eslint-disable @typescript-eslint/no-unused-vars */
// // /* eslint-disable @next/next/no-img-element */
// // "use client";

// // import React, { useEffect, useState } from "react";
// // import { Swiper, SwiperSlide } from "swiper/react";
// // import { Pagination } from "swiper/modules";
// // import { BookmarkIcon } from "@heroicons/react/24/solid";

// // import "swiper/css";
// // import "swiper/css/pagination";

// // const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// // const Page = () => {
// //   const [rooms, setRooms] = useState<any[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(false);

// //   const [activeTab, setActiveTab] = useState("All");
// //   const tabs = ["All", "Dorm", "Suite", "Private"];

// //   // FETCH ROOMS FROM BACKEND API
// //   useEffect(() => {
// //     const fetchRooms = async () => {
// //       try {
// //         const res = await fetch(`${baseUrl}/api/rooms`);
// //         const data = await res.json();

// //         if (data.success) {
// //           setRooms(data.data);
// //         } else {
// //           setError(true);
// //         }
// //       } catch (err) {
// //         console.error("ROOM FETCH ERROR:", err);
// //         setError(true);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchRooms();
// //   }, []);

// //   // FILTER ROOMS
// //   const filteredRooms =
// //     activeTab === "All"
// //       ? rooms
// //       : rooms.filter((room) => room.type === activeTab);

// //   // CLICK HANDLER → go to single room page
// //   const handleRoomClick = (roomId: string) => {
// //     window.location.href = `/rooms/${roomId}`;
// //   };

// //   // LOADING + ERROR UI
// //   if (loading)
// //     return <p className="text-center mt-10 text-lg">Loading rooms...</p>;

// //   if (error)
// //     return (
// //       <p className="text-center text-red-600 mt-10 text-lg">
// //         Failed to load rooms!
// //       </p>
// //     );

// //   return (
// //     <>
// //       <div id="rooms" className="pt-5 pb-5">
// //         <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold brown-text text-center mb-5">
// //           Rooms Section
// //         </h2>

// //         {/* Tabs */}
// //         <div className="flex justify-center gap-4 mb-6">
// //           {tabs.map((tab) => (
// //             <button
// //               key={tab}
// //               onClick={() => setActiveTab(tab)}
// //               className={`px-4 py-2 rounded-full text-sm font-semibold border 
// //                 ${activeTab === tab
// //                   ? "bg-[#A34717] text-white border-[#A34717]"
// //                   : "text-[#A34717] border-[#A34717]"
// //                 }`}
// //             >
// //               {tab}
// //             </button>
// //           ))}
// //         </div>

// //         {/* Rooms Grid */}
// //         <div className="w-full lg:px-[10%] px-[5%]">
// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
// //             {filteredRooms.map((room) => (
// //               <div
// //                 key={room.id}
// //                 className="bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 flex flex-col"
// //               >
// //                 {/* Room Image Slider */}
// //                 <div className="relative">
// //                   <Swiper
// //                     modules={[Pagination]}
// //                     pagination={{ clickable: true, dynamicBullets: true }}
// //                     className="w-full h-[150px] sm:h-[180px] md:h-[200px] rounded-t-2xl"
// //                   >
// //                     {room.photos.map((photo: string, index: number) => (
// //                       <SwiperSlide key={index}>
// //                         <img
// //                           src={photo}
// //                           alt={`${room.title} ${index + 1}`}
// //                           loading="lazy"
// //                           className="w-full h-full object-cover"
// //                         />
// //                       </SwiperSlide>
// //                     ))}
// //                   </Swiper>
// //                 </div>

// //                 {/* Info Bar */}
// //                 <div className="bg-[#A34717] flex justify-between px-4 py-3 text-sm text-white font-medium">
// //                   <span>👤 Adults: {room.adults}</span>
// //                   <span>📏 Size: {room.size}</span>
// //                 </div>

// //                 {/* Card Content */}
// //                 <div className="px-6 flex flex-col justify-between flex-grow">
// //                   {/* Price + bookmark */}
// //                   <div className="border-t py-3 flex justify-between items-center">
// //                     <p className="text-2xl font-bold text-[#000]">₹{room.price}</p>

// //                     <button
// //                       onClick={(e) => {
// //                         e.stopPropagation();
// //                         handleRoomClick(room.id);
// //                       }}
// //                       className="w-11 h-11 bg-[#A34717] rounded-full shadow-md hover:scale-110 transition text-white flex items-center justify-center"
// //                     >
// //                       <BookmarkIcon className="w-5 h-5" />
// //                     </button>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default Page;




// // "use client";

// // import { useEffect, useState } from "react";
// // const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";
// // export default function OwnerRoomsDashboard() {
// //   const [rooms, setRooms] = useState<any[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [editingRoom, setEditingRoom] = useState<any>(null);

// //   useEffect(() => {
// //     fetch(`${baseUrl}/api/rooms`)
// //       .then(res => res.json())
// //       .then(data => setRooms(data.data))
// //       .finally(() => setLoading(false));
// //   }, []);

// //   const openEditModal = (room: any) => {
// //     setEditingRoom({ ...room });
// //   };

// //   const handleChange = (field: string, value: any) => {
// //     setEditingRoom((prev: any) => ({
// //       ...prev,
// //       [field]: value
// //     }));
// //   };

// //   const saveChanges = async () => {
// //     const res = await fetch(`${baseUrl}/api/rooms/${editingRoom.id}`, {
// //       method: "PATCH",
// //       headers: { "Content-Type": "application/json" },
// //       body: JSON.stringify(editingRoom),
// //     });

// //     const updated = await res.json();

// //     if (updated.success) {
// //       setRooms((prev) =>
// //         prev.map((r) => (r.id === editingRoom.id ? updated.data : r))
// //       );
// //       setEditingRoom(null);
// //       alert("Room updated successfully!");
// //     } else {
// //       alert("Failed to update room");
// //     }
// //   };

// //   if (loading) return <p className="text-center mt-10">Loading...</p>;

// //   return (
// //     <div className="p-6">
// //       <h1 className="text-3xl font-bold text-[#8B3B0F] mb-6">Manage Rooms</h1>

// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {rooms.map((room) => (
// //           <div
// //             key={room.id}
// //             className="bg-white shadow-lg rounded-xl p-4 border border-[#8B3B0F]/20"
// //           >
// //             <img
// //               src={room.photos[0]}
// //               className="w-full h-40 object-cover rounded-lg mb-3"
// //             />

// //             <h2 className="text-xl font-semibold text-[#8B3B0F]">
// //               {room.title}
// //             </h2>
// //             <p className="text-gray-700 mt-1">Type: {room.type}</p>
// //             <p className="text-gray-700">Price: ₹{room.price}</p>

// //             <button
// //               onClick={() => openEditModal(room)}
// //               className="mt-4 w-full bg-[#8B3B0F] text-white py-2 rounded-lg"
// //             >
// //               Edit Room
// //             </button>
// //           </div>
// //         ))}
// //       </div>

// //       {/* EDIT MODAL */}
// //       {editingRoom && (
// //         <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
// //           <div className="bg-white rounded-2xl w-full max-w-5xl p-8 shadow-2xl text-black relative">

// //             {/* Close Button */}
// //             <button
// //               onClick={() => setEditingRoom(null)}
// //               className="absolute right-5 top-5 text-gray-600 hover:text-black text-xl"
// //             >
// //               ✕
// //             </button>

// //             <h2 className="text-3xl font-bold text-[#8B3B0F] mb-6">
// //               Edit Room – {editingRoom.title}
// //             </h2>

// //             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

// //               {/* LEFT SIDE – FORM FIELDS */}
// //               <div className="space-y-4">

// //                 {/* Title */}
// //                 <div>
// //                   <label className="text-sm font-semibold">Room Title</label>
// //                   <input
// //                     value={editingRoom.title}
// //                     onChange={(e) => handleChange("title", e.target.value)}
// //                     className="border p-3 w-full rounded-md"
// //                   />
// //                 </div>

// //                 {/* Type & Price */}
// //                 <div className="grid grid-cols-2 gap-4">
// //                   <div>
// //                     <label className="text-sm font-semibold">Type</label>
// //                     <input
// //                       value={editingRoom.type}
// //                       onChange={(e) => handleChange("type", e.target.value)}
// //                       className="border p-3 w-full rounded-md"
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="text-sm font-semibold">Price (₹)</label>
// //                     <input
// //                       type="number"
// //                       value={editingRoom.price}
// //                       onChange={(e) => handleChange("price", e.target.value)}
// //                       className="border p-3 w-full rounded-md"
// //                     />
// //                   </div>
// //                 </div>

// //                 {/* Size & Adults */}
// //                 <div className="grid grid-cols-2 gap-4">
// //                   <div>
// //                     <label className="text-sm font-semibold">Room Size</label>
// //                     <input
// //                       value={editingRoom.size}
// //                       onChange={(e) => handleChange("size", e.target.value)}
// //                       className="border p-3 w-full rounded-md"
// //                     />
// //                   </div>

// //                   <div>
// //                     <label className="text-sm font-semibold">Adults</label>
// //                     <input
// //                       type="number"
// //                       value={editingRoom.adults}
// //                       onChange={(e) => handleChange("adults", e.target.value)}
// //                       className="border p-3 w-full rounded-md"
// //                     />
// //                   </div>
// //                 </div>

// //                 {/* Description */}
// //                 <div>
// //                   <label className="text-sm font-semibold">Description</label>
// //                   <textarea
// //                     value={editingRoom.description}
// //                     onChange={(e) => handleChange("description", e.target.value)}
// //                     className="border p-3 w-full rounded-md"
// //                     rows={5}
// //                   />
// //                 </div>

// //               </div>

// //               {/* RIGHT SIDE – IMAGE GALLERY */}
// //               <div>
// //                 <label className="text-sm font-semibold">Room Photos</label>

// //                 {/* Gallery */}
// //                 <div className="grid grid-cols-3 gap-3 mt-2">
// //                   {editingRoom.photos.map((photo: string, i: number) => (
// //                     <div key={i} className="relative">
// //                       <img
// //                         src={photo}
// //                         className="w-full h-28 object-cover rounded-md border"
// //                       />

// //                       {/* REMOVE BUTTON */}
// //                       <button
// //                         onClick={() => {
// //                           const newPhotos = editingRoom.photos.filter((_: any, idx: number) => idx !== i);
// //                           handleChange("photos", newPhotos);
// //                         }}
// //                         className="absolute top-1 right-1 bg-black/60 text-white text-xs px-2 py-1 rounded"
// //                       >
// //                         ✕
// //                       </button>
// //                     </div>
// //                   ))}
// //                 </div>

// //                 {/* Upload New Image */}
// //                 <label className="mt-4 block font-semibold">Upload New Images</label>
// //                 <input
// //                   type="file"
// //                   multiple
// //                   accept="image/*"
// //                   className="mt-2"
// //                   onChange={async (e) => {
// //                     const files = Array.from(e.target.files || []);
// //                     const uploadedUrls = [];

// //                     for (const file of files) {
// //                       const formData = new FormData();
// //                       formData.append("image", file);

// //                       const res = await fetch("http://localhost:5000/api/upload", {
// //                         method: "POST",
// //                         body: formData,
// //                       });

// //                       const data = await res.json();
// //                       if (data.url) uploadedUrls.push(data.url);
// //                     }

// //                     handleChange("photos", [...editingRoom.photos, ...uploadedUrls]);
// //                   }}
// //                 />
// //               </div>

// //             </div>

// //             {/* Buttons */}
// //             <div className="flex justify-end gap-4 mt-8">
// //               <button
// //                 onClick={() => setEditingRoom(null)}
// //                 className="px-6 py-2 border rounded-lg"
// //               >
// //                 Cancel
// //               </button>

// //               <button
// //                 onClick={saveChanges}
// //                 className="px-6 py-2 bg-[#8B3B0F] text-white rounded-lg"
// //               >
// //                 Save Changes
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //     </div>
// //   );
// // }





// "use client";

// import { useEffect, useState } from "react";
// import RoomDetails from "./RoomDetails"
// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// export default function OwnerRoomsDashboard() {
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [editingRoom, setEditingRoom] = useState<any>(null);

//   // LOAD ROOMS
//   useEffect(() => {
//     fetch(`${baseUrl}/api/rooms`)
//       .then(res => res.json())
//       .then(data => setRooms(data.data))
//       .finally(() => setLoading(false));
//   }, []);

//   const openEditModal = (room: any) => {
//     setEditingRoom({ ...room });
//   };

//   const handleChange = (field: string, value: any) => {
//     setEditingRoom((prev: any) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   // SAVE CHANGES TO DB
//   const saveChanges = async () => {
//     const res = await fetch(`${baseUrl}/api/rooms/${editingRoom.id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(editingRoom),
//     });

//     const updated = await res.json();

//     if (updated.success) {
//       setRooms(prev =>
//         prev.map(r => (r.id === editingRoom.id ? updated.data : r))
//       );
//       setEditingRoom(null);
//       alert("Room updated successfully!");
//     } else {
//       alert("Failed to update room");
//     }
//   };

//   if (loading)
//     return <p className="text-center mt-10 text-xl">Loading...</p>;

//   const [showDetails, setShowDetails] = useState(false);
//   const [detailsRoomId, setDetailsRoomId] = useState<string | null>(null);

//   function roomDetails(id: string) {
//     setDetailsRoomId(id);
//     setShowDetails(true);
//   }


//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold text-[#8B3B0F] mb-6">
//         Manage Rooms
//       </h1>

//       {/* GRID OF ROOMS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {rooms.map(room => (
//           <div
//             key={room.id}
//             className="bg-white shadow-lg rounded-xl p-4 border border-[#8B3B0F]/20"
//           >
//             <img
//               src={room.photos[0]}
//               className="w-full h-40 object-cover rounded-lg mb-3"
//             />

//             <h2 className="text-xl font-semibold text-[#8B3B0F]">
//               {room.title}
//             </h2>
//             <p className="text-gray-700 mt-1">Type: {room.type}</p>
//             <p className="text-gray-700">Price: ₹{room.price}</p>

//             <button
//               onClick={() => openEditModal(room)}
//               className="mt-4 w-full bg-[#8B3B0F] text-white py-2 rounded-lg"
//             >
//               Edit Room
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* EDIT MODAL */}
//       {editingRoom && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
//           <div className="bg-white rounded-2xl w-full max-w-5xl p-8 shadow-2xl text-black relative">

//             {/* CLOSE */}
//             <button
//               onClick={() => setEditingRoom(null)}
//               className="absolute right-5 top-5 text-gray-600 hover:text-black text-xl"
//             >
//               ✕
//             </button>

//             <h2 className="text-3xl font-bold text-[#8B3B0F] mb-6">
//               Edit Room – {editingRoom.title}
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

//               {/* LEFT FORM */}
//               <div className="space-y-4">
//                 <div>
//                   <label className="text-sm font-semibold">Title</label>
//                   <input
//                     value={editingRoom.title}
//                     onChange={e => handleChange("title", e.target.value)}
//                     className="border p-3 w-full rounded-md"
//                   />
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-sm font-semibold">Type</label>
//                     <input
//                       value={editingRoom.type}
//                       onChange={e => handleChange("type", e.target.value)}
//                       className="border p-3 w-full rounded-md"
//                     />
//                   </div>
//                   <div>
//                     <label className="text-sm font-semibold">Price</label>
//                     <input
//                       type="number"
//                       value={editingRoom.price}
//                       onChange={e => handleChange("price", e.target.value)}
//                       className="border p-3 w-full rounded-md"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-sm font-semibold">Size</label>
//                     <input
//                       value={editingRoom.size}
//                       onChange={e => handleChange("size", e.target.value)}
//                       className="border p-3 w-full rounded-md"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm font-semibold">Adults</label>
//                     <input
//                       type="number"
//                       value={editingRoom.adults}
//                       onChange={e => handleChange("adults", e.target.value)}
//                       className="border p-3 w-full rounded-md"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="text-sm font-semibold">Description</label>
//                   <textarea
//                     value={editingRoom.description}
//                     onChange={e => handleChange("description", e.target.value)}
//                     className="border p-3 w-full rounded-md"
//                     rows={5}
//                   />
//                 </div>
//               </div>

//               {/* RIGHT: PHOTOS */}
//               <div>
//                 <label className="text-sm font-semibold">Photos</label>

//                 {/* EXISTING PHOTOS */}
//                 <div className="grid grid-cols-3 gap-3 mt-2">
//                   {editingRoom.photos.map((photo: string, i: number) => (
//                     <div key={i} className="relative">
//                       <img
//                         src={photo}
//                         className="w-full h-28 object-cover rounded-md border"
//                       />

//                       <button
//                         onClick={() => {
//                           handleChange(
//                             "photos",
//                             editingRoom.photos.filter((_: any, idx: number) => idx !== i)
//                           );
//                         }}
//                         className="absolute top-1 right-1 bg-black/60 text-white text-xs px-2 py-1 rounded"
//                       >
//                         ✕
//                       </button>
//                     </div>
//                   ))}
//                 </div>

//                 {/* IMAGE UPLOADER */}
//                 <label className="mt-4 block font-semibold">Upload Images</label>
//                 <input
//                   type="file"
//                   multiple
//                   accept="image/*"
//                   className="mt-2"
//                   onChange={async e => {
//                     const files = Array.from(e.target.files || []);
//                     const uploadedUrls: string[] = [];

//                     const formData = new FormData();
//                     files.forEach(file => formData.append("images", file)); // 👈 FIXED KEY

//                     const res = await fetch(`${baseUrl}/api/rooms/upload`, {
//                       method: "POST",
//                       body: formData,
//                     });

//                     const data = await res.json();

//                     if (data?.urls?.length) {
//                       uploadedUrls.push(...data.urls);
//                     }

//                     handleChange("photos", [
//                       ...editingRoom.photos,
//                       ...uploadedUrls,
//                     ]);
//                   }}
//                 />
//               </div>
//             </div>

//             {/* BUTTONS */}
//             <div className="flex justify-end gap-4 mt-8">
//               <button
//                 onClick={() => roomDetails(editingRoom.id)}
//                 className="px-6 py-2 border rounded-lg"
//               >
//                 Edit Room Details
//               </button>

//               <button
//                 onClick={() => setEditingRoom(null)}
//                 className="px-6 py-2 border rounded-lg"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={saveChanges}
//                 className="px-6 py-2 bg-[#8B3B0F] text-white rounded-lg"
//               >
//                 Save Changes
//               </button>
//             </div>

//           </div>
//         </div>
//       )}
//       {showDetails && detailsRoomId && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-[60]">
//           <div className="bg-white w-full max-w-6xl rounded-xl p-6 relative shadow-2xl">

//             <button
//               onClick={() => setShowDetails(false)}
//               className="absolute top-3 right-3 text-xl font-bold"
//             >
//               ✕
//             </button>

//             <RoomDetails roomId={detailsRoomId} />
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }









"use client";

import { useEffect, useState } from "react";
import RoomDetails from "./RoomDetails";
import PopupMessage from "./PopupMessage";
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function OwnerRoomsDashboard() {
    const [rooms, setRooms] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingRoom, setEditingRoom] = useState<any>(null);

    // IMPORTANT: hooks must be declared before any conditional returns
    const [showDetails, setShowDetails] = useState(false);
    const [detailsRoomId, setDetailsRoomId] = useState<string | null>(null);
    const [popup, setPopup] = useState<{ msg: string; type: "success" | "error" } | null>(null);

    // LOAD ROOMS
    useEffect(() => {
        let mounted = true;
        fetch(`${baseUrl}/api/rooms`)
            .then((res) => res.json())
            .then((data) => {
                if (!mounted) return;
                setRooms(data?.data || []);
            })
            .catch((err) => {
                console.error("Failed loading rooms:", err);
                if (mounted) setRooms([]);
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });

        return () => {
            mounted = false;
        };
    }, []);

    const openEditModal = (room: any) => {
        // clone to avoid accidental mutation of list item
        setEditingRoom({ ...room });
    };

    const handleChange = (field: string, value: any) => {
        setEditingRoom((prev: any) => ({
            ...prev,
            [field]: value,
        }));
    };

    // SAVE CHANGES TO DB
    const saveChanges = async () => {
        if (!editingRoom) return;

        try {
            const res = await fetch(`${baseUrl}/api/rooms/${editingRoom.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editingRoom),
            });

            const updated = await res.json();

            if (updated.success) {
                setRooms((prev) =>
                    prev.map((r) => (r.id === editingRoom.id ? updated.data : r))
                );

                // setEditingRoom(null);

                // 🔥 Show SUCCESS popup
                setPopup({ msg: "Room updated successfully!", type: "success" });
            } else {
                setPopup({ msg: "Failed to update room", type: "error" });
            }
        } catch (err) {
            console.error("Save error:", err);
            setPopup({ msg: "Failed to update room", type: "error" });
        }
    };


    function roomDetails(id: string) {
        setDetailsRoomId(id);
        setShowDetails(true);
    }

    if (loading) return <p className="text-center mt-10 text-xl">Loading...</p>;

    return (
        <div id="rooms" className="p-6">
            <h1 className="text-3xl font-bold text-[#8B3B0F] mb-6">Manage Rooms</h1>

            {/* GRID OF ROOMS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((room) => (
                    <div
                        key={room.id}
                        className="bg-white shadow-lg rounded-xl p-4 border border-[#8B3B0F]/20"
                    >
                        <img
                            src={room.photos?.[0] || "/placeholder.png"}
                            alt={room.title || "room"}
                            className="w-full h-40 object-cover rounded-lg mb-3"
                        />

                        <h2 className="text-xl font-semibold text-[#8B3B0F]">{room.title}</h2>
                        <p className="text-gray-700 mt-1">Type: {room.type}</p>
                        <p className="text-gray-700">Price: ₹{room.price}</p>

                        <button
                            onClick={() => openEditModal(room)}
                            className="mt-4 w-full bg-[#8B3B0F] text-white py-2 rounded-lg"
                        >
                            Edit Room
                        </button>
                    </div>
                ))}
            </div>

            {/* EDIT MODAL */}
            {editingRoom && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
                    <div className="bg-white rounded-2xl w-full max-w-5xl p-8 shadow-2xl text-black relative">
                        {/* CLOSE */}
                        <button
                            onClick={() => setEditingRoom(null)}
                            className="absolute right-5 top-5 text-gray-600 hover:text-black text-xl"
                        >
                            ✕
                        </button>

                        <h2 className="text-3xl font-bold text-[#8B3B0F] mb-6">
                            Edit Room – {editingRoom.title}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* LEFT FORM */}
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-semibold">Title</label>
                                    <input
                                        value={editingRoom.title || ""}
                                        onChange={(e) => handleChange("title", e.target.value)}
                                        className="border p-3 w-full rounded-md"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-semibold">Type</label>
                                        <input
                                            value={editingRoom.type || ""}
                                            onChange={(e) => handleChange("type", e.target.value)}
                                            className="border p-3 w-full rounded-md"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold">Price</label>
                                        <input
                                            type="number"
                                            value={editingRoom.price ?? 0}
                                            onChange={(e) => handleChange("price", Number(e.target.value))}
                                            className="border p-3 w-full rounded-md"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-semibold">Size</label>
                                        <input
                                            value={editingRoom.size || ""}
                                            onChange={(e) => handleChange("size", e.target.value)}
                                            className="border p-3 w-full rounded-md"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-semibold">Adults</label>
                                        <input
                                            type="number"
                                            value={editingRoom.adults ?? 1}
                                            onChange={(e) => handleChange("adults", Number(e.target.value))}
                                            className="border p-3 w-full rounded-md"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold">Description</label>
                                    <textarea
                                        value={editingRoom.description || ""}
                                        onChange={(e) => handleChange("description", e.target.value)}
                                        className="border p-3 w-full rounded-md"
                                        rows={5}
                                    />
                                </div>
                            </div>

                            {/* RIGHT: PHOTOS */}
                            <div>
                                <label className="text-sm font-semibold">Photos</label>

                                {/* EXISTING PHOTOS */}
                                <div className="grid grid-cols-3 gap-3 mt-2">
                                    {(editingRoom.photos || []).map((photo: string, i: number) => (
                                        <div key={i} className="relative">
                                            <img
                                                src={photo}
                                                alt={`photo-${i}`}
                                                className="w-full h-28 object-cover rounded-md border"
                                            />
                                            <button
                                                onClick={() =>
                                                    handleChange(
                                                        "photos",
                                                        (editingRoom.photos || []).filter((_: any, idx: number) => idx !== i)
                                                    )
                                                }
                                                className="absolute top-1 right-1 bg-black/60 text-white text-xs px-2 py-1 rounded"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {/* IMAGE UPLOADER */}
                                <label className="mt-4 block font-semibold">Upload Images</label>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    className="mt-2"
                                    onChange={async (e) => {
                                        const files = Array.from(e.target.files || []);
                                        if (!files.length) return;
                                        const uploadedUrls: string[] = [];

                                        const formData = new FormData();
                                        files.forEach((file) => formData.append("images", file)); // 👈 server expects "images"

                                        try {
                                            const res = await fetch(`${baseUrl}/api/rooms/upload`, {
                                                method: "POST",
                                                body: formData,
                                            });
                                            const data = await res.json();
                                            if (data?.urls?.length) uploadedUrls.push(...data.urls);
                                        } catch (err) {
                                            console.error("Upload error:", err);
                                            alert("Image upload failed");
                                        }

                                        handleChange("photos", [...(editingRoom.photos || []), ...uploadedUrls]);
                                    }}
                                />
                            </div>
                        </div>

                        {/* BUTTONS */}
                        {/* POPUP (Always independent) */}
                        {popup && (
                            <PopupMessage
                                message={popup.msg}
                                type={popup.type}
                                onClose={() => setPopup(null)}
                            />
                        )}

                        <div className="flex justify-end gap-4 mt-8">
                            <button
                                onClick={() => roomDetails(editingRoom.id)}
                                className="px-6 py-2 border rounded-lg"
                            >
                                Edit Room Details
                            </button>

                            <button
                                onClick={() => setEditingRoom(null)}
                                className="px-6 py-2 border rounded-lg"
                            >
                                Cancel
                            </button>

                            {/* 🔥 Always visible save button */}
                            <button
                                onClick={saveChanges}
                                className="px-6 py-2 bg-[#8B3B0F] text-white rounded-lg"
                            >
                                Save Changes
                            </button>
                        </div>

                    </div>
                </div>
            )}

            {/* DETAILS MODAL */}
            {showDetails && detailsRoomId && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-[60]">

                    <div className="bg-white w-full max-w-6xl rounded-xl h-[90vh] shadow-2xl relative flex flex-col overflow-hidden">

                        {/* Header */}
                        <div className="flex justify-between items-center p-4 bg-[#8B3B0F] text-white border-b">
                            <h2 className="text-xl font-semibold">Edit Room Details</h2>

                            <button
                                onClick={() => setShowDetails(false)}
                                className="text-2xl font-bold hover:text-gray-300"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Scrollable content */}
                        <div className="overflow-y-auto p-4">
                            <RoomDetails roomId={detailsRoomId} />
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
