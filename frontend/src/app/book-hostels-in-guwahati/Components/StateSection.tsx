



// // // 1st version withou optimized 

// // "use client";

// // import { motion } from "framer-motion";
// // import { FaGoogle, FaHotel,FaUserFriends} from "react-icons/fa";
// // import { MdVerified } from "react-icons/md";
// // import Image from "next/image";
// // import { FaStar } from "react-icons/fa";
// // import { useState } from "react";

// // type Review = {
// //   name: string;
// //   rating: number;
// //   text: string;
// //   date: string;
// //   image: string;
// // };

// // export default function StatsSection() {
// //   const [paused, setPaused] = useState(false);
// //   const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
// //   const stats = [
// //     {
// //       icon: <FaGoogle className="text-[#4285F4]" />,
// //       number: "4.8★",
// //       label: "Ratings",
// //       color: "from-[#4285F4] to-[#34A853]",
// //     },
// //     {
// //       icon: <FaHotel className="text-[#003580]" />,
// //       number: "9.4/10",
// //       label: "Booking.com",
// //       color: "from-[#003580] to-[#0071c2]",
// //     },
// //     {
// //       icon: <MdVerified className="text-[#00A859]" />,
// //       number: "YHAI",
// //       label: "Certified",
// //       color: "from-[#00A859] to-[#1DB954]",
// //     },
// //     {
// //       icon: <FaUserFriends className="text-[#8B3B0F]" />,
// //       number: "1,000+",
// //       label: "Guests",
// //       color: "from-[#8B3B0F] to-[#D2691E]",
// //     },
// //   ];
// //   const initialReviews: Review[] = [
// //     {
// //       name: "Ankit Garg",
// //       rating: 4,
// //       text: "Good hostel. Very good common area. The staff is very friendly. We gathered here for Ziro Music Festival group trip...",
// //       date: "2 weeks ago",
// //       image: "/Images/Destinations/sillong.jpg",
// //     },
// //     {
// //       name: "Iysha Mehareen",
// //       rating: 5,
// //       text: "Stayed here for a day and honestly had the nicest time! The staff were so warm and helpful – they made me feel really comfortable...",
// //       date: "2 weeks ago",
// //       image: "/Images/Destinations/sillong.jpg",
// //     },
// //     {
// //       name: "Mazin Aman",
// //       rating: 5,
// //       text: "Stayed at Ghotul Hostel in Guwahati and honestly loved the vibe. We checked in pretty late and it was super smooth, no hassle at all...",
// //       date: "2 weeks ago",
// //       image: "/Images/Destinations/sillong.jpg",
// //     },
// //     {
// //       name: "Bibek Sharma",
// //       rating: 5,
// //       text: "I recently stayed at Ghotul Hostel & Homestay in a 6-bedded dormitory, and it was a truly wonderful experience...",
// //       date: "a month ago",
// //       image: "/Images/Destinations/sillong.jpg",
// //     },
// //     {
// //       name: "Vishwanath Dey",
// //       rating: 5,
// //       text: "I recently had the opportunity to stay at Ghotul Hostel, and it was a truly memorable experience...",
// //       date: "3 months ago",
// //       image: "/Images/Destinations/sillong.jpg",
// //     },
// //   ];

// //   return (
// //     <>
// //       {/* <section className="w-full bg-gradient-to-b from-[#fefcf9] to-[#fffaf3] py-4 pt-0 sm:py-6">
// //         <div className="max-w-6xl mx-auto px-3 grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-6">
// //           {stats.map((item, i) => (
// //             <motion.div
// //               key={i}
// //               initial={{ opacity: 0, y: 20 }}
// //               whileInView={{ opacity: 1, y: 0 }}
// //               transition={{ duration: 0.4, delay: i * 0.15 }}
// //               viewport={{ once: true }}
// //               whileHover={{ scale: 1.05, rotate: 1 }}
// //               className="
// //               flex flex-col items-center justify-center text-center
// //               bg-white rounded-xl shadow-md hover:shadow-lg 
// //               transition-all duration-300 p-3 sm:p-4
// //               border border-[#8B3B0F]/10 relative overflow-hidden
// //               max-h-[110px] sm:max-h-[120px]
// //             "
// //             >                   <div
// //                 className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 blur-2xl`}
// //               />
// //               <motion.div
// //                 animate={{ y: [0, -3, 0] }}
// //                 transition={{
// //                   repeat: Infinity,
// //                 duration: 2.5,
// //                   ease: "easeInOut",
// //                   delay: i * 0.1,
// //                 }}
// //                 className="text-2xl sm:text-3xl mb-1 z-10"
// //               >
// //                 {item.icon}
// //               </motion.div>

// //               <h3 className="text-lg sm:text-xl font-bold text-[#8B3B0F] z-10 leading-tight">
// //                 {item.number}
// //               </h3>


// //               <p className="text-xs sm:text-sm text-gray-700 mt-0.5 z-10">
// //                 {item.label}
// //               </p>


// //               <motion.span
// //                 initial={{ width: 0 }}
// //                 whileHover={{ width: "40%" }}
// //                 transition={{ duration: 0.3 }}
// //                 className="block h-[2px] bg-[#8B3B0F] mt-1 rounded-full z-10"
// //               />
// //             </motion.div>
// //           ))}
// //         </div>
// //       </section> */}


// //       <section className="w-full bg-gradient-to-b from-[#fefcf9] to-[#fffaf3] -mt-10 py-8 overflow-hidden">
// //         <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#8B3B0F] mb-3">
// //           Trusted by Our Guests
// //         </h2>

// //         {/* Infinite Scroll Animation */}
// //         <motion.div
// //           className="flex gap-5 sm:gap-8 w-full mx-auto"
// //           animate={{ x: ["0%", "-50%"] }}
// //           transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
// //         >
// //           {[...stats, ...stats].map((item, i) => (
// //             <motion.div
// //               key={i}
// //               whileHover={{ scale: 1.05, rotate: 2 }}
// //               className="
// //     relative flex flex-col items-center justify-center text-center
// //     rounded-2xl p-4 sm:p-5
// //     text-white flex-shrink-0 overflow-hidden
// //     w-[120px] sm:w-[140px]
// //     bg-[rgba(255,255,255,0.05)] backdrop-blur-md
// //     shadow-[0_0_20px_rgba(255,215,0,0.1),inset_0_0_20px_rgba(255,215,0,0.1)]
// //     transition-all duration-500 ease-in-out hover:shadow-[0_0_25px_rgba(255,215,0,0.3),inset_0_0_25px_rgba(255,215,0,0.3)]
// //   "
// //             >
// //               {/* Animated Golden Border Frame */}
// //               <div className="absolute inset-0 rounded-2xl border-[2px] border-transparent animate-goldenBorder before:content-[''] before:absolute before:inset-0 before:rounded-2xl before:p-[2px] before:bg-[linear-gradient(120deg,#FFD700,#FFAE42,#fff,#FFD700,#FFAE42)] before:bg-[length:300%_300%] before:animate-borderFlow before:mask border-mask"></div>

// //               {/* Background Glow */}
// //               <div
// //                 className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 blur-2xl`}
// //               ></div>

// //               {/* Icon */}
// //               <motion.div
// //                 animate={{ y: [0, -5, 0] }}
// //                 transition={{
// //                   repeat: Infinity,
// //                   duration: 2.5,
// //                   ease: "easeInOut",
// //                   delay: i * 0.15,
// //                 }}
// //                 className="text-3xl sm:text-4xl z-10 drop-shadow-[0_0_10px_rgba(255,215,0,0.7)]"
// //               >
// //                 {item.icon}
// //               </motion.div>

// //               {/* Number */}
// //               <h3 className="text-lg sm:text-xl font-bold z-10 brown-text bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400">
// //                 {item.number}
// //               </h3>

// //               {/* Label */}
// //               <p className="text-xs sm:text-sm text-black font-semibold z-10">
// //                 {item.label}
// //               </p>

// //               {/* Underline Glow */}
// //               <motion.span
// //                 initial={{ width: 0 }}
// //                 whileHover={{ width: "60%" }}
// //                 transition={{ duration: 0.3 }}
// //                 className="block h-[1px] bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-300 rounded-full z-10 mt-1"
// //               />
// //             </motion.div>


// //           ))}
// //         </motion.div>
// //       </section>



// //       <section className="relative bg-gradient-to-b from-[#fffaf3] to-[#fefcf9] py-10 pt-0 sm:py-14 overflow-hidden">
// //         {/* 🌊 Decorative Neon Wave Bottom Border */}

// //         {/* Heading */}
// //         <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#8B3B0F] mb-8 relative z-10">
// //           Guwahati’s <span className="text-[#C9824A]">Top-Rated</span> Hostel Stay
// //         </h2>

// //         {/* Scrolling Reviews */}
// //         <motion.div
// //           className="flex gap-4 sm:gap-8 w-max mx-auto"
// //           animate={paused ? {} : { x: ["0%", "-50%"] }}
// //           transition={
// //             paused
// //               ? {}
// //               : { repeat: Infinity, duration: 35, ease: "linear" }
// //           }
// //         >
// //           {[...initialReviews, ...initialReviews].map((r, i) => {
// //             const isExpanded = expandedIndex === i;
// //             const shortText =
// //               r.text.length > 100 ? r.text.slice(0, 100) + "..." : r.text;

// //             return (
// //               <motion.div
// //                 key={i}
// //                 className={`relative bg-white border border-[#8B3B0F]/10 shadow-md rounded-xl p-5 w-[260px] sm:w-[300px] flex-shrink-0 overflow-hidden transition-all duration-500 
// //     ${isExpanded ? "scale-105 shadow-xl" : ""}
// //   `}
// //                 whileHover={{ scale: 1.05 }}
// //               >
// //                 {/* ✨ TOP GOLD DROP BORDER */}
// //                 <motion.svg
// //                   className="absolute top-0 left-0 w-full rotate-180"
// //                   viewBox="0 0 1440 160"
// //                   xmlns="http://www.w3.org/2000/svg"
// //                   animate={{ y: [0, -2, 0] }}
// //                   transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
// //                 >
// //                   <defs>
// //                     <linearGradient id={`topDropGradient-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
// //                       <stop offset="0%" stopColor="#8B3B0F" />
// //                       <stop offset="50%" stopColor="#C9824A" />
// //                       <stop offset="100%" stopColor="#E6B326" />
// //                     </linearGradient>
// //                   </defs>
// //                   <path
// //                     fill={`url(#topDropGradient-${i})`}
// //                     fillOpacity="0.9"
// //                     d="M0,120 
// //         C200,100 400,140 600,120 
// //         C700,115 760,140 820,125 
// //         C860,110 880,140 910,130 
// //         C930,120 950,140 980,130 
// //         C1000,125 1040,145 1080,130 
// //         C1120,115 1160,140 1200,125 
// //         C1260,110 1300,140 1440,130 
// //         L1440,160 L0,160 Z"
// //                   />
// //                 </motion.svg>

// //                 {/* ✨ SHIMMER EFFECT ON TOP BORDER */}
// //                 <motion.div
// //                   className="absolute top-0 left-0 w-full h-10 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-md opacity-40"
// //                   animate={{ x: ["-100%", "100%"] }}
// //                   transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
// //                 />

// //                 {/* 🧑 Reviewer Info */}
// //                 <div className="flex items-center gap-3 mb-3 relative z-10">
// //                   <Image
// //                     src={r.image}
// //                     alt={r.name}
// //                     width={50}
// //                     height={50}
// //                     className="rounded-full border border-[#8B3B0F]/20"
// //                   />
// //                   <div>
// //                     <p className="text-[#8B3B0F] font-semibold">{r.name}</p>
// //                     <p className="text-xs text-gray-500">{r.date}</p>
// //                   </div>
// //                 </div>

// //                 {/* ⭐ Rating */}
// //                 <div className="flex mb-2 relative z-10">
// //                   {[...Array(r.rating)].map((_, idx) => (
// //                     <FaStar key={idx} className="text-yellow-500 text-sm" />
// //                   ))}
// //                 </div>

// //                 {/* 💬 Review Text */}
// //                 <p className="text-gray-700 italic text-sm leading-relaxed mb-3 relative z-10">
// //                   “{isExpanded ? r.text : shortText}”
// //                 </p>

// //                 {/* 🔘 Read More Button */}
// //                 {r.text.length > 100 && (
// //                   <button
// //                     onClick={() => {
// //                       if (isExpanded) {
// //                         setExpandedIndex(null);
// //                         setPaused(false);
// //                       } else {
// //                         setExpandedIndex(i);
// //                         setPaused(true);
// //                       }
// //                     }}
// //                     className="text-[#8B3B0F] text-xs font-semibold hover:underline relative z-10"
// //                   >
// //                     {isExpanded ? "Show Less" : "Read More"}
// //                   </button>
// //                 )}

// //                 {/* ✨ BOTTOM GOLD DROP BORDER */}
// //                 <motion.svg
// //                   className="absolute bottom-0 left-0 w-full"
// //                   viewBox="0 0 1440 160"
// //                   xmlns="http://www.w3.org/2000/svg"
// //                   animate={{ y: [0, -2, 0] }}
// //                   transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
// //                 >
// //                   <defs>
// //                     <linearGradient id={`bottomDropGradient-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
// //                       <stop offset="0%" stopColor="#8B3B0F" />
// //                       <stop offset="50%" stopColor="#C9824A" />
// //                       <stop offset="100%" stopColor="#E6B326" />
// //                     </linearGradient>
// //                   </defs>
// //                   <path
// //                     fill={`url(#bottomDropGradient-${i})`}
// //                     fillOpacity="0.9"
// //                     d="M0,120 
// //         C200,100 400,140 600,120 
// //         C700,115 760,140 820,125 
// //         C860,110 880,140 910,130 
// //         C930,120 950,140 980,130 
// //         C1000,125 1040,145 1080,130 
// //         C1120,115 1160,140 1200,125 
// //         C1260,110 1300,140 1440,130 
// //         L1440,160 L0,160 Z"
// //                   />
// //                 </motion.svg>

// //                 {/* ✨ SHIMMER EFFECT ON BOTTOM BORDER */}
// //                 <motion.div
// //                   className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-r from-transparent via-white/40 to-transparent blur-md opacity-40"
// //                   animate={{ x: ["-100%", "100%"] }}
// //                   transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
// //                 />

// //                 {/* Decorative Underline (Optional) */}
// //                 <motion.span
// //                   initial={{ width: 0 }}
// //                   whileInView={{ width: "60%" }}
// //                   transition={{ duration: 0.6 }}
// //                   viewport={{ once: true }}
// //                   className="block h-[2px] bg-[#C9824A]/60 mt-3 rounded-full relative z-10"
// //                 />
// //               </motion.div>
// //             );
// //           })}
// //         </motion.div>
// //       </section>
// //     </>

// //   );
// // }






// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import { FaGoogle, FaHotel, FaUserFriends, FaStar } from "react-icons/fa";
// import { MdVerified } from "react-icons/md";
// import Image from "next/image";
// import "./landing.css"
// import React, { useState, useMemo, useEffect, useRef } from "react";

// type Review = {
//   name: string;
//   rating: number;
//   text: string;
//   date: string;
//   image: string;
// };

// export default function StatsSection() {
//   const [paused, setPaused] = useState(false);
//   const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
//   const [inView, setInView] = useState(false);
//   const sectionRef = useRef<HTMLDivElement | null>(null);

//   // ✅ Stats and Reviews are constant, so memoized
//   const stats = useMemo(
//     () => [
//       { icon: <FaGoogle className="text-[#4285F4]" />, number: "4.8★", label: "Ratings", color: "from-[#4285F4] to-[#34A853]" },
//       { icon: <FaHotel className="text-[#003580]" />, number: "9.4/10", label: "Booking.com", color: "from-[#003580] to-[#0071c2]" },
//       { icon: <MdVerified className="text-[#00A859]" />, number: "YHAI", label: "Certified", color: "from-[#00A859] to-[#1DB954]" },
//       { icon: <FaUserFriends className="text-[#8B3B0F]" />, number: "1,000+", label: "Guests", color: "from-[#8B3B0F] to-[#D2691E]" },
//     ],
//     []
//   );

//   const reviews = useMemo<Review[]>(
//     () => [
//       {
//         name: "Ankit Garg",
//         rating: 4,
//         text: "Good hostel. Very good common area. The staff is very friendly. We gathered here for Ziro Music Festival group trip...",
//         date: "2 weeks ago",
//         image: "/Images/Destinations/sillong.jpg",
//       },
//       {
//         name: "Iysha Mehareen",
//         rating: 5,
//         text: "Stayed here for a day and honestly had the nicest time! The staff were so warm and helpful – they made me feel really comfortable...",
//         date: "2 weeks ago",
//         image: "/Images/Destinations/sillong.jpg",
//       },
//       {
//         name: "Mazin Aman",
//         rating: 5,
//         text: "Stayed at Ghotul Hostel in Guwahati and honestly loved the vibe. We checked in pretty late and it was super smooth, no hassle at all...",
//         date: "2 weeks ago",
//         image: "/Images/Destinations/sillong.jpg",
//       },
//       {
//         name: "Bibek Sharma",
//         rating: 5,
//         text: "I recently stayed at Ghotul Hostel & Homestay in a 6-bedded dormitory, and it was a truly wonderful experience...",
//         date: "a month ago",
//         image: "/Images/Destinations/sillong.jpg",
//       },
//       {
//         name: "Vishwanath Dey",
//         rating: 5,
//         text: "I recently had the opportunity to stay at Ghotul Hostel, and it was a truly memorable experience...",
//         date: "3 months ago",
//         image: "/Images/Destinations/sillong.jpg",
//       },
//     ],
//     []
//   );

//   // ✅ Intersection Observer to pause animation when offscreen
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => setInView(entry.isIntersecting),
//       { threshold: 0.2 }
//     );
//     if (sectionRef.current) observer.observe(sectionRef.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <>
//       {/* 🔹 Floating Stats Section (Infinite Scroll) */}
//       <section
//         ref={sectionRef}
//         className="w-full bg-gradient-to-b from-[#fefcf9] to-[#fffaf3] -mt-3 mb-5 overflow-hidden"
//       >
//         <h2 className="text-center text-2xl sm:text-2xl font-bold text-[#8B3B0F] mb-5">
//           Trusted by Our Guests
//         </h2>

//         <AnimatePresence>
//           {inView && (
//             <motion.div
//               key="statsScroller"
//               className="flex gap-5 sm:gap-8 w-full mx-auto"
//               animate={{ x: ["0%", "-50%"] }}
//               transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
//             >
//               {[...stats, ...stats].map((item, i) => (
//                 <motion.div
//                   key={i}
//                   whileHover={{ scale: 1.05, rotate: 2 }}
//                   className="relative flex flex-col items-center justify-center text-center rounded-2xl p-4 sm:p-5 text-white flex-shrink-0 overflow-hidden w-[120px] sm:w-[140px] bg-[rgba(255,255,255,0.05)] backdrop-blur-md shadow-[0_0_20px_rgba(255,215,0,0.1),inset_0_0_20px_rgba(255,215,0,0.1)] transition-all duration-500 ease-in-out hover:shadow-[0_0_25px_rgba(255,215,0,0.3),inset_0_0_25px_rgba(255,215,0,0.3)]"
//                 >
//                   <div className="absolute inset-0 rounded-2xl border-[2px] border-transparent animate-goldenBorder before:content-[''] before:absolute before:inset-0 before:rounded-2xl before:p-[2px] before:bg-[linear-gradient(120deg,#FFD700,#FFAE42,#fff,#FFD700,#FFAE42)] before:bg-[length:300%_300%] before:animate-borderFlow before:mask border-mask"></div>
//                   <div
//                     className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 blur-2xl`}
//                   ></div>

//                   {/* Floating Icon */}
//                   <motion.div
//                     animate={inView ? { y: [0, -5, 0] } : {}}
//                     transition={{
//                       repeat: Infinity,
//                       duration: 2.5,
//                       ease: "easeInOut",
//                       delay: i * 0.15,
//                     }}
//                     className="text-3xl sm:text-4xl z-10 drop-shadow-[0_0_10px_rgba(255,215,0,0.7)]"
//                   >
//                     {item.icon}
//                   </motion.div>

//                   <h3 className="text-lg sm:text-xl font-bold z-10 brown-text bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-100 to-yellow-400">
//                     {item.number}
//                   </h3>

//                   <p className="text-xs sm:text-sm text-black font-semibold z-10">
//                     {item.label}
//                   </p>
//                 </motion.div>
//               ))}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </section>

//       {/* 🔹 Reviews Section */}
//       <section className="relative bg-gradient-to-b from-[#fffaf3] to-[#fefcf9] py-8 pt-0 sm:py-14 overflow-hidden">
//         <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#8B3B0F] mb-5 relative z-10">
//           Guwahati’s <span className="text-[#C9824A]">Top-Rated</span> Hostel Stay
//         </h2>

//         <motion.div
//           className="flex gap-4 sm:gap-8 w-max mx-auto"
//           animate={paused || !inView ? {} : { x: ["0%", "-50%"] }}
//           transition={
//             paused
//               ? {}
//               : { repeat: Infinity, duration: 35, ease: "linear" }
//           }
//         >
//           {[...reviews, ...reviews].map((r, i) => {
//             const isExpanded = expandedIndex === i;
//             const shortText =
//               r.text.length > 100 ? r.text.slice(0, 100) + "..." : r.text;

//             return (
//               <motion.div
//                 key={i}
//                 whileHover={{ scale: 1.05 }}
//                 className={`relative bg-white border border-[#8B3B0F]/10 shadow-md rounded-xl p-5 w-[260px] sm:w-[300px] flex-shrink-0 overflow-hidden transition-all duration-500 ${isExpanded ? "scale-105 shadow-xl" : ""
//                   }`}
//               >
//                 {/* Reviewer Info */}
//                 <div className="flex items-center gap-3 mb-3 relative z-10">
//                   <Image
//                     src={r.image}
//                     alt={r.name}
//                     width={50}
//                     height={50}
//                     className="rounded-full border border-[#8B3B0F]/20"
//                   />
//                   <div>
//                     <p className="text-[#8B3B0F] font-semibold">{r.name}</p>
//                     <p className="text-xs text-gray-500">{r.date}</p>
//                   </div>
//                 </div>

//                 {/* Rating */}
//                 <div className="flex mb-2">
//                   {[...Array(r.rating)].map((_, idx) => (
//                     <FaStar key={idx} className="text-yellow-500 text-sm" />
//                   ))}
//                 </div>

//                 {/* Review Text */}
//                 <p className="text-gray-700 italic text-sm leading-relaxed mb-3 relative z-10">
//                   “{isExpanded ? r.text : shortText}”
//                 </p>

//                 {/* Read More Button */}
//                 {r.text.length > 100 && (
//                   <button
//                     onClick={() => {
//                       if (isExpanded) {
//                         setExpandedIndex(null);
//                         setPaused(false);
//                       } else {
//                         setExpandedIndex(i);
//                         setPaused(true);
//                       }
//                     }}
//                     className="text-[#8B3B0F] text-xs font-semibold hover:underline"
//                   >
//                     {isExpanded ? "Show Less" : "Read More"}
//                   </button>
//                 )}
//               </motion.div>
//             );
//           })}
//         </motion.div>
//       </section>
//     </>
//   );
// }





"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaGoogle, FaHotel, FaUserFriends, FaStar } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import Image from "next/image";
import "./landing.css";
import React, { useState, useMemo, useEffect, useRef } from "react";

type Review = {
  name: string;
  rating: number;
  text: string;
  date: string;
  image: string;
};

export default function StatsSection() {
  const [paused, setPaused] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const stats = useMemo(
    () => [
      {
        icon: <FaGoogle className="text-[#4285F4]" />,
        number: "4.8★",
        label: "Ratings",
        color: "from-[#4285F4] to-[#34A853]",
      },
      {
        icon: <FaHotel className="text-[#003580]" />,
        number: "9.4/10",
        label: "Booking.com",
        color: "from-[#003580] to-[#0071c2]",
      },
      {
        icon: <MdVerified className="text-[#00A859]" />,
        number: "YHAI",
        label: "Certified",
        color: "from-[#00A859] to-[#1DB954]",
      },
      {
        icon: <FaUserFriends className="text-[#8B3B0F]" />,
        number: "1,000+",
        label: "Guests",
        color: "from-[#8B3B0F] to-[#D2691E]",
      },
    ],
    []
  );

  const reviews = useMemo<Review[]>(
    () => [
      {
        name: "Ankit Garg",
        rating: 4,
        text: "Good hostel. Very good common area. The staff is very friendly. We gathered here for Ziro Music Festival group trip...",
        date: "2 weeks ago",
        image: "/Images/Destinations/sillong.jpg",
      },
      {
        name: "Iysha Mehareen",
        rating: 5,
        text: "Stayed here for a day and honestly had the nicest time! The staff were so warm and helpful – they made me feel really comfortable...",
        date: "2 weeks ago",
        image: "/Images/Destinations/sillong.jpg",
      },
      {
        name: "Mazin Aman",
        rating: 5,
        text: "Stayed at Ghotul Hostel in Guwahati and honestly loved the vibe. We checked in pretty late and it was super smooth, no hassle at all...",
        date: "2 weeks ago",
        image: "/Images/Destinations/sillong.jpg",
      },
      {
        name: "Bibek Sharma",
        rating: 5,
        text: "I recently stayed at Ghotul Hostel & Homestay in a 6-bedded dormitory, and it was a truly wonderful experience...",
        date: "a month ago",
        image: "/Images/Destinations/sillong.jpg",
      },
      {
        name: "Vishwanath Dey",
        rating: 5,
        text: "I recently had the opportunity to stay at Ghotul Hostel, and it was a truly memorable experience...",
        date: "3 months ago",
        image: "/Images/Destinations/sillong.jpg",
      },
    ],
    []
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ======================================================
          STATS SECTION
      ======================================================= */}
      <section
        ref={sectionRef}
        className="w-full bg-gradient-to-b from-[#fefcf9] to-[#fffaf3]  mb-4 overflow-hidden"
      >
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#8B3B0F] pb-8 ">
          Trusted by Our Guests
        </h2>

        {/* ===========================
            MOBILE AUTO-SCROLLER
        ============================ */}
        <div className="md:hidden">
          <AnimatePresence>
            {inView && (
              <motion.div
                key="mobileStats"
                className="flex gap-5 sm:gap-8 w-full mx-auto"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              >
                {[...stats, ...stats].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="
                      relative flex flex-col items-center justify-center
                      text-center rounded-2xl p-4 text-white flex-shrink-0
                      w-[120px] sm:w-[140px] bg-white/10
                      backdrop-blur-lg shadow-lg
                    "
                  >
                    <div className="text-3xl drop-shadow-md">{item.icon}</div>
                    <h3 className="text-lg font-bold text-[#8B3B0F] mt-1">
                      {item.number}
                    </h3>
                    <p className="text-xs text-black font-semibold">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ===========================
            DESKTOP AUTO-SCROLLER
        ============================ */}
        <div className="hidden md:block overflow-hidden">
          <motion.div
            className="flex gap-10 lg:gap-16 w-max mx-auto"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          >
            {[...stats, ...stats].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.08, y: -4 }}
                className="
                  flex flex-col items-center text-center px-6 py-6
                  backdrop-blur-2xl bg-white/30 border border-white/40
                  rounded-3xl shadow-xl min-w-[180px]
                "
              >
                <div className="text-4xl mb-1">{item.icon}</div>
                <div className="text-2xl font-bold text-[#8B3B0F]">
                  {item.number}
                </div>
                <p className="text-sm text-gray-700 font-semibold">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ======================================================
          REVIEWS SECTION
          MOBILE → auto-scroll
          DESKTOP → auto-scroll
      ======================================================= */}
      <section className="relative  pt-5 bg-gradient-to-b from-[#fffaf3] to-[#fefcf9] py-8 sm:py-14 overflow-hidden">
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#8B3B0F] mb-6 relative z-10">
          Guwahati’s <span className="text-[#C9824A]">Top-Rated</span> Hostel Stay
        </h2>

        {/* ===========================
            MOBILE AUTO-SLIDER
        ============================ */}
        <motion.div
          className="flex gap-4 sm:gap-8 w-max mx-auto md:hidden"
          animate={paused || !inView ? {} : { x: ["0%", "-50%"] }}
          transition={
            paused
              ? {}
              : { repeat: Infinity, duration: 35, ease: "linear" }
          }
        >
          {[...reviews, ...reviews].map((r, i) => {
            const isExpanded = expandedIndex === i;
            const shortText =
              r.text.length > 100 ? r.text.slice(0, 100) + "..." : r.text;

            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="relative bg-white border border-[#8B3B0F]/10 shadow-md rounded-xl p-5 w-[260px] sm:w-[300px] flex-shrink-0 overflow-hidden"
              >
                {/* Reviewer Info */}
                <div className="flex items-center gap-3 mb-3 relative z-10">
                  <Image
                    src={r.image}
                    alt={r.name}
                    width={50}
                    height={50}
                    className="rounded-full border border-[#8B3B0F]/20"
                  />
                  <div>
                    <p className="text-[#8B3B0F] font-semibold">{r.name}</p>
                    <p className="text-xs text-gray-500">{r.date}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex mb-2">
                  {[...Array(r.rating)].map((_, idx) => (
                    <FaStar key={idx} className="text-yellow-500 text-sm" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 italic text-sm leading-relaxed mb-3 relative z-10">
                  “{isExpanded ? r.text : shortText}”
                </p>

                {/* Read More Button */}
                {r.text.length > 100 && (
                  <button
                    onClick={() => {
                      if (isExpanded) {
                        setExpandedIndex(null);
                        setPaused(false);
                      } else {
                        setExpandedIndex(i);
                        setPaused(true);
                      }
                    }}
                    className="text-[#8B3B0F] text-xs font-semibold hover:underline"
                  >
                    {isExpanded ? "Show Less" : "Read More"}
                  </button>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* ===========================
            DESKTOP AUTO-SLIDER (PREMIUM)
        ============================ */}
        <motion.div
          className="hidden md:flex gap-8 w-max mx-auto pb-4"
          animate={paused || !inView ? {} : { x: ["0%", "-50%"] }}
          transition={
            paused
              ? {}
              : { repeat: Infinity, duration: 35, ease: "linear" }
          }
        >
          {[...reviews, ...reviews].map((r, i) => {
            const isExpanded = expandedIndex === i;
            const shortText =
              r.text.length > 140 ? r.text.slice(0, 140) + "..." : r.text;

            return (
              <motion.div
                key={i}
                whileHover={{ scale: 1.06, y: -4 }}
                className="
                  bg-white rounded-2xl p-6 border border-[#8B3B0F]/10 
                  shadow-xl hover:shadow-2xl transition-all duration-300
                  w-[350px] lg:w-[380px] flex-shrink-0
                "
              >
                <div className="flex items-center gap-3 mb-4">
                  <Image
                    src={r.image}
                    alt={r.name}
                    width={60}
                    height={60}
                    className="rounded-full border border-[#8B3B0F]/20"
                  />
                  <div>
                    <p className="text-[#8B3B0F] font-bold text-lg">{r.name}</p>
                    <p className="text-xs text-gray-500">{r.date}</p>
                  </div>
                </div>

                <div className="flex mb-3">
                  {[...Array(r.rating)].map((_, idx) => (
                    <FaStar key={idx} className="text-yellow-500 text-sm mr-0.5" />
                  ))}
                </div>

                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  “{isExpanded ? r.text : shortText}”
                </p>

                {r.text.length > 140 && (
                  <button
                    onClick={() =>
                      setExpandedIndex(isExpanded ? null : i)
                    }
                    className="text-[#8B3B0F] text-xs font-semibold hover:underline"
                  >
                    {isExpanded ? "Show Less" : "Read More"}
                  </button>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </>
  );
}
