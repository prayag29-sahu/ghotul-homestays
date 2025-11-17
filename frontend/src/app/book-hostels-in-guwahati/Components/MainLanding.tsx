/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @typescript-eslint/no-unused-vars */
// // // 1st corrected version without optimized

// // /* eslint-disable @next/next/no-img-element */
// // // components/MainLanding.tsx
// // "use client";
// // import React, { useEffect, useRef, useState } from "react";
// // import { FaWifi, FaSnowflake, FaParking, FaUtensils, FaGamepad, FaPhoneAlt } from "react-icons/fa";
// // import Slider from "./HeroCarousel"
// // import ReviewScroller from "./StateSection";
// // import { motion } from "framer-motion";

// // export default function MainLanding() {
// //     // carousel state
// //     const slides = [
// //         "/Images/slide/1.png",
// //         "/Images/slide/2.png",
// //         "/Images/slide/3.png",
// //         "/Images/slide/4.png",
// //     ];
// //     const [index, setIndex] = useState(0);
// //     const autoplayRef = useRef<number | null>(null);

// //     useEffect(() => {
// //         autoplayRef.current = window.setInterval(() => {
// //             setIndex((i) => (i + 1) % slides.length);
// //         }, 3500);
// //         return () => {
// //             if (autoplayRef.current) window.clearInterval(autoplayRef.current);
// //         };
// //     }, []);

// //     // rooms simple swiper
// //     const rooms = [
// //         { id: "1", title: "6-bed Dorm", price: 550, image: "/Images/RoomDetails/Drom6/1.png", des: "Cozy shared dorm with 6 beds, perfect for small groups or solo travelers." },
// //         { id: "2", title: "8-bed Dorm", price: 450, image: "/Images/RoomDetails/Drom8/1.png", des: "Comfortable 8-bed dorm, ideal for budget-friendly stays with fellow travelers." },
// //         { id: "3", title: "10-bed Dorm", price: 350, image: "/Images/RoomDetails/Drom10/1.png", des: "Spacious 10-bed dorm, best for backpackers seeking the most affordable option." },
// //         { id: "4", title: "Private Room", price: 1500, image: "/Images/RoomDetails/PrivateRoom1/1.png", des: "Enjoy privacy and comfort in a private room designed for a peaceful stay." },
// //         { id: "5", title: "Suite Room", price: 2500, image: "/Images/RoomDetails/suite/1.png", des: "Spacious and premium suite with extra comfort and style for a relaxing experience." },
// //     ];
// //     const [roomIndex, setRoomIndex] = useState(0);
// //     useEffect(() => {
// //         const t = setInterval(() => setRoomIndex((r) => (r + 1) % rooms.length), 2000);
// //         return () => clearInterval(t);
// //     }, []);

// //     // enquiry modal
// //     const [openModal, setOpenModal] = useState(false);
// //     const [showRoomSuggestions, setShowRoomSuggestions] = useState(false);
// //     const [form, setForm] = useState({
// //         name: "",
// //         phone: "",
// //         roomType: "",
// //         persons: 1,
// //         message: "",
// //     });
// //     const [submitted, setSubmitted] = useState(false);

// //     const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

// //     const submitForm = async (e?: React.FormEvent) => {
// //         e?.preventDefault();

// //         if (!form.name || !form.phone) return;

// //         setStatus("sending");

// //         try {
// //             const res = await fetch("/api/landingQuery", {
// //                 method: "POST",
// //                 headers: { "Content-Type": "application/json" },
// //                 body: JSON.stringify(form),
// //             });

// //             const data = await res.json();

// //             if (data.success) {
// //                 setStatus("success");
// //                 setTimeout(() => {
// //                     setOpenModal(false);
// //                     setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
// //                     setStatus("idle");
// //                 }, 1200);
// //             } else {
// //                 setStatus("error");
// //             }
// //         } catch {
// //             setStatus("error");
// //         }
// //     };

// //     const booking = (roomId: string): void => {
// //         if (roomId === "5") {
// //             roomId = "6"
// //         }
// //         window.location.href = `/rooms/${roomId}`;
// //     };


// //     return (
// //         <main className="pt-[86px]">


// //             <Slider />

// //             <div className="text-center py-4  bg-gradient-to-b from-[#fefcf9] to-[#fffaf3] ">

// //                 <div className="text-center  px-3">
// //                     {/* 🌟 Main Title */}
// //                     <h1
// //                         className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight 
// //                bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326]
// //                bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(200,130,74,0.25)]
// //                tracking-wide animate-pulse-slow"
// //                     >
// //                         Premium Stays in Guwahati
// //                     </h1>

// //                     {/* 🏷 Subheading with highlighted price */}
// //                     <p
// //                         className="text-lg sm:text-2xl md:text-3xl mt-3 font-semibold 
// //                text-[#7B3A15] flex justify-center items-center gap-2"
// //                     >
// //                         Starting at{" "}
// //                         <span
// //                             className="text-[#C9824A] font-extrabold tracking-wider 
// //                  relative after:content-[''] after:absolute after:-bottom-1 after:left-0
// //                  after:w-full after:h-[3px] after:bg-gradient-to-r from-[#E6B326] to-[#C9824A]
// //                  after:rounded-full"
// //                         >
// //                             ₹350
// //                         </span>
// //                         <span className="text-[#7B3A15] font-medium">/night</span>
// //                     </p>


// //                 </div>




// //                 <div className="mt-3 flex items-center justify-center gap-3">


// //                     <motion.button
// //                         onClick={() => setOpenModal(true)}
// //                         initial={{ scale: 1 }}
// //                         animate={{
// //                             scale: [1, 1.03, 1],
// //                             boxShadow: [
// //                                 "0 0 15px rgba(160,78,30,0.3)",
// //                                 "0 0 30px rgba(230,179,38,0.6)",
// //                                 "0 0 15px rgba(160,78,30,0.3)",
// //                             ],
// //                         }}
// //                         whileHover={{
// //                             scale: 1.12,
// //                             backgroundColor: "#A04E1E",
// //                             textShadow: "0px 0px 10px rgba(255,255,255,0.9)",
// //                             boxShadow: "0 0 40px rgba(230,179,38,0.7)",
// //                         }}
// //                         whileTap={{ scale: 0.95 }}
// //                         transition={{
// //                             duration: 2,
// //                             repeat: Infinity,
// //                             ease: "easeInOut",
// //                         }}
// //                         className="relative flex items-center justify-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold text-white text-[0.95rem] sm:text-base bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] shadow-lg overflow-hidden group"
// //                     >
// // {/* 🔥 Animated background light shimmer */}
// // <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-[2.5s] ease-in-out rounded-full"></span>

// // {/* 💫 Outer ring pulse */}
// // <span className="absolute inset-0 rounded-full border-2 border-[#E6B326]/40 animate-[pulseRing_2s_ease-in-out_infinite]"></span>

// // {/* ✨ Glow aura */}
// // <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E6B326]/20 to-transparent blur-2xl"></span>

// //                         {/* 🎯 CTA text */}
// //                         <span className="relative z-10 tracking-wide">
// //                             🎉 Unlock Exclusive Stay Deals !
// //                         </span>
// //                     </motion.button>

// //                 </div>
// //             </div>


// //             <ReviewScroller />

// //             {/* Rooms swiper */}
// //             <section className=" px-4  bg-gradient-to-b pb-5 from-[#fefcf9] to-[#fffaf3] ">
// //                 <div className="max-w-4xl mx-auto">
// //                     <h2 className="text-2xl font-semibold text-[#8B3B0F] mb-4">Our Rooms</h2>
// //                     <div className="relative">
// //                         {/* ✨ Outer container with custom shape + hover glow */}
// //                         <motion.div
// //                             whileHover={{
// //                                 scale: 1.02,
// //                                 boxShadow: "0 0 30px rgba(200,130,74,0.3)",
// //                             }}
// //                             transition={{ type: "spring", stiffness: 150, damping: 12 }}
// //                             className="
// //       overflow-hidden relative shadow-xl
// //       rounded-tl-[60px] rounded-br-[60px]
// //       bg-gradient-to-br from-[#fffaf3] to-[#fff5ea]
// //       border border-[#8B3B0F]/10
// //       transition-all duration-500 ease-in-out
// //     "
// //                         >
// //                             {/* ✨ Animated highlight sweep on hover */}
// //                             <motion.span
// //                                 initial={{ x: "-100%" }}
// //                                 whileHover={{ x: "100%" }}
// //                                 transition={{ duration: 1.2, ease: "easeInOut" }}
// //                                 className="
// //         absolute inset-0
// //         bg-gradient-to-r from-transparent via-white/30 to-transparent
// //         opacity-0 group-hover:opacity-100
// //         rounded-tl-[60px] rounded-br-[60px]
// //       "
// //                             />

// //                             {/* 🌄 Room Slider */}
// //                             <div
// //                                 className="flex transition-transform duration-700"
// //                                 style={{ transform: `translateX(-${roomIndex * 100}%)` }}
// //                             >
// //                                 {rooms.map((r) => (
// //                                     <div
// //                                         key={r.id}
// //                                         className="
// //             min-w-full bg-white relative
// //             overflow-hidden
// //             rounded-tl-[60px] rounded-br-[60px]
// //             shadow-inner
// //           "
// //                                     >
// //                                         {/* 🖼 Room Image */}
// //                                         <div className="relative">
// //                                             <img
// //                                                 src={r.image}
// //                                                 alt={r.title}
// //                                                 className="
// //                 w-full h-48 object-cover
// //                 rounded-tl-[60px] 
// //               "
// //                                             />
// //                                             {/* 🔆 Soft top gradient overlay for contrast */}
// //                                             <div className="
// //               absolute inset-0 bg-gradient-to-t
// //               from-[#00000040] to-transparent
// //               rounded-tl-[60px] rounded-br-[60px]
// //             " />
// //                                         </div>


// //                                         <div className="p-5 relative z-10 bg-gradient-to-br from-[#fffaf3] via-[#fff9f0] to-[#fff5e6] rounded-b-[30px] border-t border-[#8B3B0F]/10 shadow-inner">
// //                                             {/* Title + Price Row */}
// //                                             <div className="flex items-center justify-between mb-2">
// //                                                 <h3 className="font-semibold text-[#8B3B0F] text-lg sm:text-xl tracking-wide">
// //                                                     {r.title}
// //                                                 </h3>

// //                                             </div>

// //                                             {/* Room Highlights */}
// //                                             <div className="flex items-center flex-wrap gap-3 text-xs sm:text-sm text-gray-600 mt-1">
// //                                                 <div className="flex items-center gap-1">
// //                                                     🛏️ <span>Comfort Bed</span>
// //                                                 </div>
// //                                                 <div className="flex items-center gap-1">
// //                                                     🚿 <span>Attached Bath</span>
// //                                                 </div>
// //                                                 <div className="flex items-center gap-1">
// //                                                     🌐 <span>Free Wi-Fi</span>
// //                                                 </div>
// //                                                 <div className="flex items-center gap-1">
// //                                                     ❄️ <span>AC Room</span>
// //                                                 </div>
// //                                             </div>

// //                                             {/* Divider Line */}
// //                                             <div className="h-[1px] bg-gradient-to-r from-[#8B3B0F]/10 via-[#C9824A]/40 to-transparent my-3"></div>

// //                                             {/* Short Description */}
// //                                             <p className="text-[0.9rem] text-gray-700 leading-relaxed italic">
// //                                                 {r.des}
// //                                             </p>

// //                                             {/* CTA Button */}
// //                                             <motion.button
// //                                                 onClick={() => booking(r.id)}
// //                                                 whileHover={{
// //                                                     scale: 1.05,
// //                                                     backgroundColor: "#A04E1E",
// //                                                     boxShadow: "0 0 20px rgba(230,179,38,0.5)",
// //                                                 }}
// //                                                 whileTap={{ scale: 0.95 }}
// //                                                 transition={{ type: "spring", stiffness: 300 }}
// //                                                 className="mt-4 w-full sm:w-auto px-6 py-2 rounded-full bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
// //                                             >
// //                                                 Book Now
// //                                             </motion.button>
// //                                         </div>

// //                                     </div>
// //                                 ))}
// //                             </div>
// //                         </motion.div>

// //                         {/* 🟠 Slider Dots */}
// //                         <div className="flex gap-2 justify-center mt-3">
// //                             {rooms.map((_, i) => (
// //                                 <button
// //                                     key={i}
// //                                     onClick={() => setRoomIndex(i)}
// //                                     className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === roomIndex
// //                                         ? "bg-[#8B3B0F] scale-110"
// //                                         : "bg-gray-300 hover:bg-[#C9824A]/70"
// //                                         }`}
// //                                 ></button>
// //                             ))}
// //                         </div>
// //                     </div>

// //                 </div>
// //             </section>







// //             {openModal && (
// //                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-6 overflow-y-auto">
// //                     <motion.div
// //                         initial={{ scale: 0.85, opacity: 0 }}
// //                         animate={{ scale: 1, opacity: 1 }}
// //                         exit={{ scale: 0.8, opacity: 0 }}
// //                         transition={{ type: "spring", stiffness: 200, damping: 20 }}
// //                         className="
// //         relative bg-gradient-to-br from-[#fffaf3] to-white
// //         rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md
// //         p-4 sm:p-6 border border-[#8B3B0F]/20 overflow-hidden
// //       "
// //                     >
// //                         {/* ✨ Decorative Backgrounds */}
// //                         <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#8B3B0F]/10 blur-3xl rounded-full"></div>
// //                         <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-[#8B3B0F]/10 blur-3xl rounded-full"></div>

// //                         {/* ❌ Close Button */}
// //                         <button
// //                             onClick={() => setOpenModal(false)}
// //                             className="absolute top-2 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
// //                             aria-label="Close callback form"
// //                         >
// //                             ✕
// //                         </button>

// //                         {/* 🧭 Heading */}
// //                         <div className="text-center mb-4 sm:mb-5 mt-2">
// //                             <h3 className="text-xl sm:text-2xl font-bold text-[#8B3B0F] mb-1">
// //                                 Get a <span className="text-[#d97706]">Callback</span>
// //                             </h3>
// //                             <p className="text-xs sm:text-sm text-gray-600">
// //                                 We’ll get back to you within <span className="font-semibold">30 minutes</span>.
// //                             </p>
// //                         </div>

// //                         {/* 📝 Form */}
// //                         <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
// //                             {/* Name & Phone */}
// //                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
// //                                 <div className="flex flex-col text-xs sm:text-sm">
// //                                     <label className="mb-1 font-medium text-gray-700">Name</label>
// //                                     <input
// //                                         required
// //                                         value={form.name}
// //                                         onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
// //                                         placeholder="Full Name*"
// //                                         className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
// //                                     />
// //                                 </div>

// //                                 <div className="flex flex-col text-xs sm:text-sm">
// //                                     <label className="mb-1 font-medium text-gray-700">Phone</label>
// //                                     <input
// //                                         required
// //                                         value={form.phone}
// //                                         onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
// //                                         placeholder="Phone Number*"
// //                                         className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
// //                                     />
// //                                 </div>
// //                             </div>

// //                             {/* Room Type Autocomplete */}
// //                             <div className="relative text-xs sm:text-sm">
// //                                 <label className="font-medium text-gray-700">Room Type</label>
// //                                 <input
// //                                     type="text"
// //                                     value={form.roomType}
// //                                     onChange={(e) => {
// //                                         const value = e.target.value;
// //                                         setForm((f) => ({ ...f, roomType: value }));
// //                                         setShowRoomSuggestions(value.length > 0);
// //                                     }}
// //                                     onFocus={() => setShowRoomSuggestions(true)}
// //                                     placeholder="Select Room Type*"
// //                                     className="w-full p-2 sm:p-3 mt-1 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
// //                                 />

// //                                 {showRoomSuggestions && (
// //                                     <div className="absolute z-50 w-full bg-white border border-[#8B3B0F]/20 rounded-md shadow-md mt-1 max-h-36 sm:max-h-40 overflow-auto">
// //                                         {["Dorm", "Private", "Suite"]
// //                                             .filter((type) =>
// //                                                 type.toLowerCase().includes(form.roomType?.toLowerCase() || "")
// //                                             )
// //                                             .map((type) => (
// //                                                 <div
// //                                                     key={type}
// //                                                     onClick={() => {
// //                                                         setForm((f) => ({ ...f, roomType: type }));
// //                                                         setShowRoomSuggestions(false);
// //                                                     }}
// //                                                     className="px-3 py-2 hover:bg-[#8B3B0F]/10 cursor-pointer text-gray-700"
// //                                                 >
// //                                                     {type}
// //                                                 </div>
// //                                             ))}
// //                                     </div>
// //                                 )}
// //                             </div>

// //                             {/* Guests */}
// //                             <div className="flex flex-col text-xs sm:text-sm">
// //                                 <label className="font-medium text-gray-700">Number of Guests</label>
// //                                 <input
// //                                     type="number"
// //                                     min={1}
// //                                     value={form.persons === 0 ? "" : form.persons}
// //                                     onChange={(e) => {
// //                                         const value = e.target.value ? Number(e.target.value) : 0;
// //                                         setForm((f) => ({ ...f, persons: value }));
// //                                     }}
// //                                     placeholder="No. of Guests*"
// //                                     className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
// //                                 />
// //                             </div>

// //                             {/* Message */}
// //                             <div className="flex flex-col text-xs sm:text-sm">
// //                                 <label className="font-medium text-gray-700">Message</label>
// //                                 <textarea
// //                                     value={form.message}
// //                                     onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
// //                                     rows={3}
// //                                     placeholder="Message or query..."
// //                                     className="w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
// //                                 />
// //                             </div>

// //                             {/* Buttons */}
// //                             <div className="flex flex-col sm:flex-row gap-3 mt-2 sm:mt-4">
// //                                 <motion.button
// //                                     whileTap={{ scale: 0.95 }}
// //                                     whileHover={{ scale: 1.03 }}
// //                                     type="submit"
// //                                     disabled={submitted}
// //                                     className="
// //               flex-1 bg-[#8B3B0F] hover:bg-[#a45a23]
// //               text-white py-2 sm:py-3 rounded-full font-semibold
// //               text-sm sm:text-base transition-all shadow-md hover:shadow-lg
// //             "
// //                                 >
// //                                     {submitted ? "Sending..." : "Request Callback"}
// //                                 </motion.button>
// //                             </div>
// //                             {status === "sending" && <p className="text-sm text-yellow-600">Sending your inquiry...</p>}
// //                             {status === "success" && <p className="text-sm text-green-600">Inquiry sent successfully ✅</p>}
// //                             {status === "error" && <p className="text-sm text-red-600">Failed to send inquiry ❌</p>}

// //                             {/* WhatsApp Link */}
// //                             <motion.div
// //                                 whileHover={{ scale: 1.02 }}
// //                                 transition={{ duration: 0.3 }}
// //                                 className="text-center text-xs sm:text-sm text-gray-700 mt-3 sm:mt-4"
// //                             >
// //                                 <p>
// //                                     Prefer instant query?{" "}
// //                                     <motion.a
// //                                         href="https://wa.me/919365737060"
// //                                         target="_blank"
// //                                         rel="noreferrer"
// //                                         whileHover={{ color: "#25D366", scale: 1.05 }}
// //                                         className="font-semibold text-[#8B3B0F] hover:text-[#25D366] underline underline-offset-2 transition-colors"
// //                                     >
// //                                         Chat directly with us on WhatsApp <span className="font-medium">+91&nbsp;9365737060</span>
// //                                     </motion.a>{" "}

// //                                 </p>
// //                             </motion.div>
// //                         </form>
// //                     </motion.div>
// //                 </div>
// //             )}


// //         </main>
// //     );
// // }























// // 2nd version with optimized

// "use client";

// import React, { useEffect, useRef, useState, useCallback } from "react";
// import { motion } from "framer-motion";
// import Slider from "./HeroCarousel";
// import ReviewScroller from "./StateSection";
// import Image from "next/image";

// export default function MainLanding() {
//     // 🔸 Slides
//     const slides = [
//         "/Images/slide/1.png",
//         "/Images/slide/2.png",
//         "/Images/slide/3.png",
//         "/Images/slide/4.png",
//     ];
//     const [index, setIndex] = useState(0);
//     const autoplayRef = useRef<number | null>(null);

//     useEffect(() => {
//         autoplayRef.current = window.setInterval(
//             () => setIndex((i) => (i + 1) % slides.length),
//             3500
//         );
//         return () => {
//             if (autoplayRef.current) clearInterval(autoplayRef.current);
//         };
//     }, [slides.length]);

//     // 🔸 Room data
//     const rooms = [
//         {
//             id: "1",
//             title: "6-bed Dorm",
//             price: 550,
//             image: "/Images/RoomDetails/Drom6/1.png",
//             des: "Cozy shared dorm with 6 beds, perfect for small groups or solo travelers.",
//         },
//         {
//             id: "2",
//             title: "8-bed Dorm",
//             price: 450,
//             image: "/Images/RoomDetails/Drom8/1.png",
//             des: "Comfortable 8-bed dorm, ideal for budget-friendly stays with fellow travelers.",
//         },
//         {
//             id: "3",
//             title: "10-bed Dorm",
//             price: 350,
//             image: "/Images/RoomDetails/Drom10/1.png",
//             des: "Spacious 10-bed dorm, best for backpackers seeking the most affordable option.",
//         },
//         {
//             id: "4",
//             title: "Private Room",
//             price: 1500,
//             image: "/Images/RoomDetails/PrivateRoom1/1.png",
//             des: "Enjoy privacy and comfort in a private room designed for a peaceful stay.",
//         },
//         {
//             id: "5",
//             title: "Suite Room",
//             price: 2500,
//             image: "/Images/RoomDetails/suite/1.png",
//             des: "Spacious and premium suite with extra comfort and style for a relaxing experience.",
//         },
//     ];

//     const [roomIndex, setRoomIndex] = useState(0);
//     useEffect(() => {
//         const timer = setInterval(
//             () => setRoomIndex((r) => (r + 1) % rooms.length),
//             2500
//         );
//         return () => clearInterval(timer);
//     }, [rooms.length]);

//     // 🔸 Modal State
// const [openModal, setOpenModal] = useState(false);
// const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     roomType: "",
//     persons: 1,
//     message: "",
// });
// const [status, setStatus] = useState<
//     "idle" | "sending" | "success" | "error"
// >("idle");
// const [showRoomSuggestions, setShowRoomSuggestions] = useState(false);

// const submitForm = useCallback(
//     async (e?: React.FormEvent) => {
//         e?.preventDefault();
//         if (!form.name || !form.phone) return;
//         setStatus("sending");
//         try {
//             const res = await fetch("/api/landingQuery", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(form),
//             });
//             const data = await res.json();
//             if (data.success) {
//                 setStatus("success");
//                 setTimeout(() => {
//                     setOpenModal(false);
//                     setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
//                     setStatus("idle");
//                 }, 1000);
//             } else setStatus("error");
//         } catch {
//             setStatus("error");
//         }
//     },
//     [form]
// );

// const booking = useCallback((roomId: string): void => {
//     if (roomId === "5") roomId = "6";
//     window.location.href = `/rooms/${roomId}`;
// }, []);

// // 🔸 Escape key closes modal
// useEffect(() => {
//     const handleKey = (e: KeyboardEvent) => {
//         if (e.key === "Escape") setOpenModal(false);
//     };
//     document.addEventListener("keydown", handleKey);
//     return () => document.removeEventListener("keydown", handleKey);
// }, []);

//     return (
//         <main className="pt-[86px]" id="main">
//             {/* HERO SLIDER */}
//             <section aria-label="Hero banner">
//                 <Slider />
//             </section>

//             {/* TITLE / CTA */}
//             <section
//                 aria-labelledby="hero-heading"
//                 className="text-center py-8 bg-gradient-to-b from-[#fefcf9] to-[#fffaf3]"
//             >
//                 <div className="px-3">
//                     <h1
//                         id="hero-heading"
//                         className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(200,130,74,0.25)] tracking-wide animate-pulse-slow"
//                     >
//                         Premium Stays in Guwahati
//                     </h1>

//                     <p className="text-lg sm:text-2xl md:text-3xl mt-3 font-semibold text-[#7B3A15] flex justify-center items-center gap-2">
//                         Starting at{" "}
//                         <span className="text-[#C9824A] font-extrabold tracking-wider relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[3px] after:bg-gradient-to-r from-[#E6B326] to-[#C9824A] after:rounded-full">
//                             ₹350
//                         </span>
//                         <span className="text-[#7B3A15] font-medium">/night</span>
//                     </p>

//                     <div className="mt-4 flex justify-center">
//                         <motion.button
//                             aria-label="Unlock exclusive stay deals"
//                             onClick={() => setOpenModal(true)}
//                             initial={{ scale: 1 }}
//                             animate={{
//                                 scale: [1, 1.05, 1], // 👈 small → big → small
//                                 boxShadow: [
//                                     "0 0 10px rgba(230,179,38,0.3)",
//                                     "0 0 25px rgba(230,179,38,0.6)",
//                                     "0 0 10px rgba(230,179,38,0.3)",
//                                 ],
//                             }}
//                             transition={{
//                                 duration: 2.5, // smooth slow breathing cycle
//                                 repeat: Infinity,
//                                 ease: "easeInOut",
//                             }}
//                             whileHover={{
//                                 scale: 1.12,
//                                 backgroundColor: "#A04E1E",
//                                 textShadow: "0px 0px 10px rgba(255,255,255,0.9)",
//                                 boxShadow: "0 0 40px rgba(230,179,38,0.7)",
//                             }}
//                             whileTap={{ scale: 0.95 }}
//                             className="relative flex items-center justify-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold text-white text-[0.95rem] sm:text-base bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] shadow-lg overflow-hidden focus:outline-none focus:ring-4 focus:ring-[#C9824A]/40"
//                         >
//                             {/* ✨ Moving Light Shimmer */}
//                             <motion.span
//                                 aria-hidden="true"
//                                 className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full"
//                                 animate={{ x: ["-200%", "200%"] }}
//                                 transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
//                             ></motion.span>

//                             {/* 💫 Pulsing Border */}
//                             <span
//                                 aria-hidden="true"
//                                 className="absolute inset-0 rounded-full border-2 border-[#E6B326]/40 animate-[pulseRing_2s_ease-in-out_infinite]"
//                             ></span>

//                             {/* 🌟 Soft Glow */}
//                             <span
//                                 aria-hidden="true"
//                                 className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E6B326]/20 to-transparent blur-2xl"
//                             ></span>

//                             {/* 🎯 Text */}
//                             <span className="relative z-10 tracking-wide">
//                                 🎉 Unlock Exclusive Stay Deals!
//                             </span>

//                             <style jsx>{`
//     @keyframes pulseRing {
//       0%, 100% {
//         box-shadow: 0 0 20px rgba(230, 179, 38, 0.4);
//       }
//       50% {
//         box-shadow: 0 0 45px rgba(230, 179, 38, 0.8);
//       }
//     }
//   `}</style>
//                         </motion.button>


//                     </div>
//                 </div>
//             </section>

//             {/* REVIEWS */}
//             <ReviewScroller />

//             {/* ROOMS SECTION */}
//             <section
//                 aria-labelledby="rooms-heading"
//                 className="px-4 bg-gradient-to-b pb-5 from-[#fefcf9] to-[#fffaf3]"
//             >
//                 <div className="max-w-4xl mx-auto">
//                     <h2
//                         id="rooms-heading"
//                         className="text-2xl font-semibold text-[#8B3B0F] mb-4"
//                     >
//                         Our Rooms
//                     </h2>

//                     <div className="relative">
//                         <motion.div
//                             whileHover={{
//                                 scale: 1.02,
//                                 boxShadow: "0 0 30px rgba(200,130,74,0.3)",
//                             }}
//                             transition={{ type: "spring", stiffness: 150, damping: 12 }}
//                             className="overflow-hidden relative shadow-xl rounded-tl-[60px] rounded-br-[60px] bg-gradient-to-br from-[#fffaf3] to-[#fff5ea] border border-[#8B3B0F]/10 transition-all duration-500 ease-in-out"
//                         >
//                             <div
//                                 className="flex transition-transform duration-700"
//                                 style={{ transform: `translateX(-${roomIndex * 100}%)` }}
//                             >
//                                 {rooms.map((r) => (
//                                     <div
//                                         key={r.id}
//                                         className="min-w-full bg-white relative overflow-hidden rounded-tl-[60px] rounded-br-[60px] shadow-inner"
//                                     >
//                                         <div className="relative">
//                                             <Image
//                                                 src={r.image}
//                                                 alt={`${r.title} - ${r.des}`}
//                                                 width={800}
//                                                 height={600}
//                                                 priority={r.id === "1"} // first image loads early, others lazy
//                                                 className="w-full h-48 object-cover rounded-tl-[60px]"
//                                                 quality={80}
//                                                 loading={r.id === "1" ? "eager" : "lazy"}
//                                                 sizes="(max-width: 768px) 100vw, 50vw"
//                                             />
//                                             <div className="absolute inset-0 bg-gradient-to-t from-[#00000040] to-transparent rounded-tl-[60px] rounded-br-[60px]" />
//                                         </div>

//                                         <div className="p-5 bg-gradient-to-br from-[#fffaf3] via-[#fff9f0] to-[#fff5e6] rounded-b-[30px] border-t border-[#8B3B0F]/10 shadow-inner">
//                                             <div className="flex items-center justify-between mb-2">
//                                                 <h3 className="font-semibold text-[#8B3B0F] text-lg sm:text-xl tracking-wide">
//                                                     {r.title}
//                                                 </h3>
//                                                 <p className="text-[#C9824A] font-semibold">₹{r.price}</p>
//                                             </div>

//                                             <div className="flex items-center flex-wrap gap-3 text-xs sm:text-sm text-gray-600 mt-1">
//                                                 <span>🛏️ Comfort Bed</span>
//                                                 <span>🚿 Attached Bath</span>
//                                                 <span>🌐 Free Wi-Fi</span>
//                                                 <span>❄️ AC Room</span>
//                                             </div>

//                                             <div className="h-[1px] bg-gradient-to-r from-[#8B3B0F]/10 via-[#C9824A]/40 to-transparent my-3"></div>

//                                             <p className="text-[0.9rem] text-gray-700 leading-relaxed italic">
//                                                 {r.des}
//                                             </p>

//                                             <motion.button
//                                                 aria-label={`Book ${r.title}`}
//                                                 onClick={() => booking(r.id)}
//                                                 whileHover={{
//                                                     scale: 1.05,
//                                                     backgroundColor: "#A04E1E",
//                                                     boxShadow: "0 0 20px rgba(230,179,38,0.5)",
//                                                 }}
//                                                 whileTap={{ scale: 0.95 }}
//                                                 className="mt-4 w-full sm:w-auto px-6 py-2 rounded-full bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
//                                             >
//                                                 Book Now
//                                             </motion.button>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </motion.div>

//                         {/* Slider Dots */}
//                         <div className="flex gap-2 justify-center mt-3">
//                             {rooms.map((_, i) => (
//                                 <button
//                                     key={i}
//                                     aria-label={`Go to room ${i + 1}`}
//                                     onClick={() => setRoomIndex(i)}
//                                     className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === roomIndex
//                                         ? "bg-[#8B3B0F] scale-110"
//                                         : "bg-gray-300 hover:bg-[#C9824A]/70"
//                                         }`}
//                                 ></button>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </section>

// {/* CALLBACK MODAL */}
// {openModal && (
//     <div
//         className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-6 overflow-y-auto"
//         role="dialog"
//         aria-modal="true"
//         aria-label="Callback form"
//     >
//         <motion.div
//             initial={{ scale: 0.85, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//             exit={{ scale: 0.8, opacity: 0 }}
//             transition={{ type: "spring", stiffness: 200, damping: 20 }}
//             className="relative bg-gradient-to-br from-[#fffaf3] to-white rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md p-4 sm:p-6 border border-[#8B3B0F]/20 overflow-hidden"
//         >
//             <button
//                 onClick={() => setOpenModal(false)}
//                 aria-label="Close callback form"
//                 className="absolute top-2 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
//             >
//                 ✕
//             </button>

//             <div className="text-center mb-5 mt-2">
//                 <h3 className="text-xl sm:text-2xl font-bold text-[#8B3B0F] mb-1">
//                     Get a <span className="text-[#d97706]">Callback</span>
//                 </h3>
//                 <p className="text-xs sm:text-sm text-gray-600">
//                     We’ll get back to you within{" "}
//                     <span className="font-semibold">30 minutes</span>.
//                 </p>
//             </div>

//             <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
//                 {/* Name */}
//                 <label className="block text-sm font-medium text-gray-700">
//                     Name
//                     <input
//                         required
//                         value={form.name}
//                         onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
//                         placeholder="Full Name*"
//                         className="mt-1 w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none text-sm"
//                     />
//                 </label>

//                 {/* Phone */}
//                 <label className="block text-sm font-medium text-gray-700">
//                     Phone
//                     <input
//                         required
//                         value={form.phone}
//                         onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
//                         placeholder="Phone Number*"
//                         className="mt-1 w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none text-sm"
//                     />
//                 </label>

//                 {/* Room Type */}
// <label className="block text-sm font-medium text-gray-700 relative">
//     Room Type
//     <input
//         type="text"
//         value={form.roomType}
//         onChange={(e) => {
//             const v = e.target.value;
//             setForm((f) => ({ ...f, roomType: v }));
//             setShowRoomSuggestions(v.length > 0);
//         }}
//         onFocus={() => setShowRoomSuggestions(true)}
//         placeholder="Select Room Type*"
//         className="mt-1 w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none text-sm"
//     />
//     {showRoomSuggestions && (
//         <div className="absolute z-50 w-full bg-white border border-[#8B3B0F]/20 rounded-md shadow-md mt-1 max-h-36 overflow-auto">
//             {["Dorm", "Private", "Suite"]
//                 .filter((t) =>
//                     t.toLowerCase().includes(form.roomType.toLowerCase())
//                 )
//                 .map((t) => (
//                     <div
//                         key={t}
//                         onClick={() => {
//                             setForm((f) => ({ ...f, roomType: t }));
//                             setShowRoomSuggestions(false);
//                         }}
//                         className="px-3 py-2 hover:bg-[#8B3B0F]/10 cursor-pointer text-gray-700"
//                     >
//                         {t}
//                     </div>
//                 ))}
//         </div>
//     )}
// </label>

//                 {/* Guests */}
//                 <label className="block text-sm font-medium text-gray-700">
//                     Number of Guests
//                     <input
//                         type="number"
//                         min={1}
//                         value={form.persons}
//                         onChange={(e) =>
//                             setForm((f) => ({ ...f, persons: Number(e.target.value) }))
//                         }
//                         placeholder="No. of Guests*"
//                         className="mt-1 w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none text-sm"
//                     />
//                 </label>

//                 {/* Message */}
//                 <label className="block text-sm font-medium text-gray-700">
//                     Message
//                     <textarea
//                         value={form.message}
//                         onChange={(e) =>
//                             setForm((f) => ({ ...f, message: e.target.value }))
//                         }
//                         rows={3}
//                         placeholder="Message or query..."
//                         className="mt-1 w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none text-sm"
//                     />
//                 </label>

//                 <motion.button
//                     type="submit"
//                     whileTap={{ scale: 0.95 }}
//                     whileHover={{ scale: 1.03 }}
//                     disabled={status === "sending"}
//                     className="w-full bg-[#8B3B0F] hover:bg-[#A34717] text-white py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
//                 >
//                     {status === "sending"
//                         ? "Sending..."
//                         : status === "success"
//                             ? "Sent Successfully ✅"
//                             : "Request Callback"}
//                 </motion.button>

//                 {status === "error" && (
//                     <p className="text-sm text-red-600">Failed to send inquiry ❌</p>
//                 )}

// <div className="text-center text-xs sm:text-sm text-gray-700 mt-3">
//     Prefer instant query?{" "}
//     <a
//         href="https://wa.me/919365737060"
//         target="_blank"
//         rel="noreferrer"
//         className="font-semibold text-[#8B3B0F] hover:text-[#25D366] underline underline-offset-2 transition-colors"
//     >
//         Chat on WhatsApp <span className="font-medium">+91 9365737060</span>
//     </a>
// </div>
//             </form>
//         </motion.div>
//     </div>
// )}
//         </main>
//     );
// }








"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Slider from "./HeroCarousel";
import ReviewScroller from "./StateSection";
import Image from "next/image";
import { FaPhoneAlt } from "react-icons/fa";
// import { useSearchParams } from "next/navigation";
import UTMWrapper from "@/components/UTMWrapper";
// import "react-phone-number-input/style.css";



const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// ✅ Memoize static data (prevents re-rendering)
const ROOM_DATA = [
    { id: "1", title: "6-bed Dorm", price: 550, image: "/Images/Rooms/1.jpeg", des: "Cozy shared dorm with 6 beds, perfect for small groups or solo travelers." },
    { id: "2", title: "8-bed Dorm", price: 450, image: "/Images/Rooms/2.jpeg", des: "Comfortable 8-bed dorm, ideal for budget-friendly stays with fellow travelers." },
    { id: "3", title: "10-bed Dorm", price: 350, image: "/Images/Rooms/3.jpeg", des: "Spacious 10-bed dorm, best for backpackers seeking the most affordable option." },
    { id: "4", title: "Private Room", price: 1500, image: "/Images/Rooms/4.jpeg", des: "Enjoy privacy and comfort in a private room designed for a peaceful stay." },
    { id: "5", title: "Suite Room", price: 2500, image: "/Images/Rooms/6.jpeg", des: "Spacious and premium suite with extra comfort and style for a relaxing experience." },
];

export default function MainLanding() {
    const slides = useMemo(
        () => ["/Images/slide/1.png", "/Images/slide/2.png", "/Images/slide/3.png", "/Images/slide/4.png"],
        []
    );

    const [index, setIndex] = useState(0);
    const [roomIndex, setRoomIndex] = useState(0);
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);


    // const [showRoomSuggestions, setShowRoomSuggestions] = useState(false);
    // const autoplayRef = useRef<number | null>(null);


    // 🔹 Hero Slide auto-rotate (optimized with rAF)
    useEffect(() => {
        let frameId: number;
        let lastTime = 0;
        const animate = (time: number) => {
            if (time - lastTime > 3500) {
                setIndex((i) => (i + 1) % slides.length);
                lastTime = time;
            }
            frameId = requestAnimationFrame(animate);
        };
        frameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameId);
    }, [slides.length]);

    // 🔹 Room Carousel auto-slide (optimized)
    useEffect(() => {
        const interval = setInterval(() => setRoomIndex((r) => (r + 1) % ROOM_DATA.length), 2500);
        return () => clearInterval(interval);
    }, []);

    // 🔹 Escape key closes modal
    useEffect(() => {
        const keyHandler = (e: KeyboardEvent) => e.key === "Escape" && setOpenModal(false);
        document.addEventListener("keydown", keyHandler);
        return () => document.removeEventListener("keydown", keyHandler);
    }, []);

    // 🔹 Booking

    const booking = useCallback((roomId: string): void => {
        if (roomId === "5") roomId = "6";
        window.location.href = `/rooms/${roomId}`;
    }, []);

    // 🔸 submit form modal
    const [openModal, setOpenModal] = useState(false);
    const [showRoomSuggestions, setShowRoomSuggestions] = useState(false);
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    // const searchParams = useSearchParams();

    // const utm_source = searchParams.get("utm_source") || "";
    // const utm_medium = searchParams.get("utm_medium") || "";
    // const utm_campaign = searchParams.get("utm_campaign") || "";
    // const utm_keyword = searchParams.get("utm_keyword") || "";
    const [form, setForm] = useState({
        name: "",
        phone: "",
        roomType: "",
        persons: 1,
        message: "",
        // NEW UTM FIELDS
        utm_source: "",
        utm_medium: "",
        utm_campaign: "",
        utm_keyword: "",
    });
    const handleUTM = (utm: any) => {
        setForm((prev) => ({
            ...prev,
            utm_source: utm.utm_source || prev.utm_source,
            utm_medium: utm.utm_medium || prev.utm_medium,
            utm_campaign: utm.utm_campaign || prev.utm_campaign,
            utm_keyword: utm.utm_keyword || prev.utm_keyword,
        }));
    };

    // 🧠 Submit Logic
    const submitForm = useCallback(
        async (e?: React.FormEvent) => {
            e?.preventDefault();
            if (!form.name || !form.phone) return;
            setStatus("sending");


            try {
                const res = await fetch(`${baseUrl}/api/landingQuery`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form),
                });

                const data = await res.json();
                if (data.success) {
                    setStatus("success");
                    setShowSuccessPopup(true); // OPEN POPUP
                    setTimeout(() => {
                        setForm({
                            name: "", phone: "", roomType: "", persons: 1, message: "", utm_source: "",
                            utm_medium: "",
                            utm_campaign: "",
                            utm_keyword: "",
                        });
                        // setStatus("idle");
                        // setOpenModal(false);
                    }, 1200);

                } else {
                    setStatus("error");
                }
            } catch (error) {
                console.error("❌ Error:", error);
                setStatus("error");
            }
        },
        [form]
    );

    // 🔸 Escape key closes modal
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpenModal(false);
        };
        document.addEventListener("keydown", handleKey);
        return () => document.removeEventListener("keydown", handleKey);
    }, []);

    // phone number

    return (
        <main className="pt-[86px] bg-gradient-to-b from-[#fffaf3] to-[#fefcf9]" id="main">
            {/* 🏞️ HERO SLIDER */}
            <section aria-label="Hero banner">
                <Slider />
            </section>

            {/* 🧭 HERO TITLE + CTA */}
            <section aria-labelledby="hero-heading" className="text-center py-8 pt-3 bg-gradient-to-b from-[#fefcf9] to-[#fffaf3]">
                <div className="px-3">
                    <h1
                        id="hero-heading"
                        className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(200,130,74,0.25)] tracking-wide animate-pulse-slow"
                    >
                        Premium Stays in <br /> Guwahati
                    </h1>

                    <p className="text-lg sm:text-2xl md:text-3xl mt-0 font-semibold text-[#7B3A15] flex justify-center items-center gap-2">
                        Starting at{" "}
                        <span className="text-[#C9824A] font-extrabold tracking-wider relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[3px] after:bg-gradient-to-r from-[#E6B326] to-[#C9824A] after:rounded-full">
                            ₹350
                        </span>
                        <span className="text-[#7B3A15] font-medium">/night</span>
                    </p>

                    <div className="mt-2 flex justify-center">
                        <motion.button
                            aria-label="Unlock exclusive stay deals"
                            onClick={() => setOpenModal(true)}
                            animate={{
                                scale: [1, 1.05, 1],
                                boxShadow: [
                                    "0 0 10px rgba(230,179,38,0.3)",
                                    "0 0 25px rgba(230,179,38,0.6)",
                                    "0 0 10px rgba(230,179,38,0.3)",
                                ],
                            }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            whileHover={{
                                scale: 1.12,
                                backgroundColor: "#A04E1E",
                                boxShadow: "0 0 40px rgba(230,179,38,0.7)",
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="relative flex items-center justify-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold text-white text-[0.95rem] sm:text-base bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] shadow-lg overflow-hidden focus:outline-none focus:ring-4 focus:ring-[#C9824A]/40"
                        >
                            <motion.span
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full"
                                animate={{ x: ["-200%", "200%"] }}
                                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                            ></motion.span>
                            👉 Unlock Exclusive Stay Deals!
                        </motion.button>
                    </div>
                </div>
            </section>

            {/* 💬 REVIEWS */}
            <ReviewScroller />

            {/* 🏠 ROOMS SECTION */}
            <section className="px-4 bg-gradient-to-b pb-5 from-[#fefcf9] to-[#fffaf3]">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-2xl font-semibold text-[#8B3B0F] mb-4">Our Rooms</h2>

                    <div className="relative w-full">

                        {/* ===========================
          UNIVERSAL SLIDER (Mobile + Desktop)
      ============================ */}
                        <motion.div
                            whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(200,130,74,0.3)" }}
                            transition={{ type: "spring", stiffness: 150, damping: 12 }}
                            className="
          overflow-hidden relative shadow-xl rounded-tl-[60px] rounded-br-[60px]
          bg-gradient-to-br from-[#fffaf3] to-[#fff5ea] border border-[#8B3B0F]/10
          transition-all duration-500
        "
                        >
                            <div
                                className="
            flex transition-transform duration-700 
            w-full
          "
                                style={{
                                    transform: `translateX(-${roomIndex * 100}%)`,
                                }}
                            >
                                {ROOM_DATA.map((r) => (
                                    <div
                                        key={r.id}
                                        className="
                min-w-full bg-white relative overflow-hidden
                rounded-tl-[60px] rounded-br-[60px]
              "
                                    >
                                        <Image
                                            src={r.image}
                                            alt={r.title}
                                            width={1200}
                                            height={800}
                                            priority={r.id === "1"}
                                            className="
                  w-full 
                  h-48 sm:h-[320px] md:h-[380px] lg:h-[420px] 
                  object-cover rounded-tl-[60px]
                "
                                            loading={r.id === "1" ? "eager" : "lazy"}
                                        />

                                        <div className="p-6 bg-gradient-to-br from-[#fffaf3] to-[#fff5e6] border-t border-[#8B3B0F]/10 shadow-inner">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="font-semibold text-[#8B3B0F] text-lg sm:text-xl lg:text-2xl">
                                                    {r.title}
                                                </h3>
                                            </div>

                                            <p className="text-[0.95rem] text-gray-700 italic lg:text-base">
                                                {r.des}
                                            </p>

                                            <motion.button
                                                onClick={() => booking(r.id)}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="
                    mt-4 w-full sm:w-auto px-6 py-2 rounded-full
                    bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326]
                    text-white font-semibold text-sm shadow-md hover:shadow-lg
                    lg:text-base
                  "
                                            >
                                                Book Now
                                            </motion.button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* ===========================
          SLIDER DOTS (Mobile + Desktop)
      ============================ */}
                        <div className="flex gap-2 justify-center mt-3">
                            {ROOM_DATA.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setRoomIndex(i)}
                                    className={`
              w-2.5 h-2.5 rounded-full 
              ${i === roomIndex ? "bg-[#8B3B0F] scale-110" : "bg-gray-300"}
            `}
                                ></button>
                            ))}
                        </div>


                    </div>
                </div>
            </section>


            {/* 📞 CALLBACK MODAL */}
            <AnimatePresence>
                {openModal && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Callback form"
                    >
                        <motion.div
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 220, damping: 20 }}
                            className="relative bg-gradient-to-br from-[#fffaf3] to-white rounded-2xl shadow-2xl w-full max-w-md p-6 border border-[#8B3B0F]/20"
                        >
                            <button
                                onClick={() => setOpenModal(false)}
                                aria-label="Close callback form"
                                className="absolute top-2 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
                            >
                                ✕
                            </button>

                            <div className="text-center mb-5 mt-2">
                                <h3 className="text-2xl font-bold text-[#8B3B0F] mb-1">
                                    Get a <span className="text-[#d97706]">Callback</span>
                                </h3>
                                <p className="text-sm text-gray-600">
                                    We’ll get back to you within <b>30 minutes</b>.
                                </p>
                            </div>
                            <UTMWrapper onUTM={handleUTM} />
                            <form id="form_shown" onSubmit={submitForm} className="space-y-3">
                                <label className="block text-sm font-medium text-gray-700">
                                    Name
                                    <input
                                        required
                                        value={form.name}
                                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                                        placeholder="Full Name*"
                                        className="mt-1 w-full p-2 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/40 outline-none"
                                    />
                                </label>

                                <label className="block text-sm font-medium text-gray-700">
                                    Phone
                                    <input
                                        required
                                        value={form.phone}
                                        maxLength={10}       // ❗ prevents more than 10 digits
                                        onChange={(e) => {
                                            const digitsOnly = e.target.value.replace(/\D/g, ""); // ❗ removes all non-digits
                                            setForm((f) => ({ ...f, phone: digitsOnly }));
                                        }}
                                        placeholder="Phone Number*"
                                        className="mt-1 w-full p-2 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/40 outline-none"
                                    />
                                </label>


                                <label className="block text-sm font-medium text-gray-700">
                                    Room Type
                                    <div className="mt-2 flex flex-wrap gap-3 sm:gap-4">

                                        {["Dormitory Beds", "Private Room", "Suite Room"].map((type) => {

                                            const selectedList = form.roomType
                                                ? form.roomType.split(",").map((t) => t.trim())
                                                : [];

                                            const isSelected = selectedList.includes(type);

                                            const toggleType = () => {
                                                let updated;

                                                if (isSelected) {
                                                    // REMOVE
                                                    updated = selectedList.filter((t) => t !== type);
                                                } else {
                                                    // ADD
                                                    updated = [...selectedList, type];
                                                }

                                                // Convert back to comma-separated string
                                                setForm((prev) => ({
                                                    ...prev,
                                                    roomType: updated.join(", "),
                                                }));
                                            };

                                            return (
                                                <label
                                                    key={type}
                                                    className={`flex items-center gap-2 px-3 py-2 border rounded-md cursor-pointer text-sm transition-all
            ${isSelected
                                                            ? "border-[#8B3B0F] bg-[#fef5ed] text-[#8B3B0F] font-semibold"
                                                            : "border-gray-300 hover:border-[#8B3B0F]/40 text-gray-700"
                                                        }`}
                                                    onClick={toggleType}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={isSelected}
                                                        onChange={toggleType}
                                                        className="accent-[#8B3B0F] w-4 h-4 cursor-pointer"
                                                    />
                                                    {type}
                                                </label>
                                            );
                                        })}

                                    </div>
                                </label>



                                <label className="block text-sm font-medium text-gray-700">
                                    Guests
                                    <input
                                        type="number"
                                        min={1}
                                        value={form.persons}
                                        onChange={(e) =>
                                            setForm((f) => ({ ...f, persons: Number(e.target.value) }))
                                        }
                                        className="mt-1 w-full p-2 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/40 outline-none"
                                    />
                                </label>

                                <label className="block text-sm font-medium text-gray-700">
                                    Message
                                    <textarea
                                        rows={3}
                                        value={form.message}
                                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                                        placeholder="Your message or query..."
                                        className="mt-1 w-full p-2 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/40 outline-none"
                                    />
                                </label>

                                <motion.button
                                    id="callback_button"
                                    type="submit"
                                    whileTap={{ scale: 0.95 }}
                                    whileHover={{ scale: 1.03 }}
                                    disabled={status === "sending"}
                                    className="w-full bg-[#8B3B0F] hover:bg-[#A34717] text-white py-2 rounded-full font-semibold shadow-md transition-all"
                                >
                                    {status === "sending"
                                        ? "Sending..."
                                        : "Request Callback"}
                                </motion.button>


                                {status === "error" && (
                                    <p className="text-sm text-red-600">Failed to send inquiry ❌</p>
                                )}
                                {showSuccessPopup && (
                                    <>
                                        {/* 🌟 SUCCESS POPUP */}
                                        <div id="form_submitted" className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[9999] p-2">
                                            <motion.div
                                                initial={{ scale: 0.85, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                                                className="relative bg-white rounded-2xl shadow-2xl max-w-sm w-full p-4 text-center border border-[#8B3B0F]/20"
                                            >
                                                {/* ❌ Close Button */}
                                                <button
                                                    onClick={() => setShowSuccessPopup(false)}
                                                    className="absolute top-3 right-3 text-lg text-gray-500 hover:text-[#8B3B0F] transition"
                                                >
                                                    ✕
                                                </button>
                                                {/* 🌟 Success Icon (Clean & Premium) */}
                                                <div className="flex items-center justify-center mx-auto w-16 h-16 rounded-full bg-[#8B3B0F]/10 mb-2">
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        className="h-10 w-10 text-[#8B3B0F]"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth="2"
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M5 13l4 4L19 7"
                                                        />
                                                    </svg>
                                                </div>

                                                {/* 🟤 Title */}
                                                <h3 className="text-xl font-bold text-[#8B3B0F]">
                                                    Thank You! Your Request is Received
                                                </h3>

                                                {/* ✨ Subtext (Improved Copywriting) */}
                                                <p className="text-lg text-gray-700 mt-1 leading-relaxed">
                                                    Your enquiry has reached our team.
                                                    <br />
                                                    We’ll reach out shortly to help you with your stay at
                                                    <b className="text-[#A34717]"> Ghotul Homestays</b>.

                                                </p>

                                                {/* 🟢 WhatsApp */}
                                                <div className="text-center text-lg sm:text-sm text-gray-700 mt-2">
                                                    Want instant assistance?{" "}
                                                    <a
                                                        href="https://wa.me/919365737060"
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="font-semibold text-[#8B3B0F] hover:text-[#25D366] underline underline-offset-2 transition-colors"
                                                    >
                                                        Chat on WhatsApp (+91 9365737060)
                                                    </a>
                                                </div>

                                                {/* 📞 Call Button */}
                                                <motion.a
                                                    id="call_button"
                                                    href="tel:+918016907367"
                                                    aria-label="Call Ghotul Homestays"
                                                    whileHover={{ scale: 1.2 }}
                                                    transition={{ type: "spring", stiffness: 180, damping: 12 }}
                                                    className={`relative flex items-center justify-center ml-35 my-5 cursor-pointer w-15 p-4 sm:p-5 rounded-full border-2 border-[#E6B326] brown-bg shadow-[0_0_25px_#E6B326,0_0_50px_#C9824A,0_0_75px_#8B3B0F] text-[#fff8e1] transition-all duration-500 ease-in-out`}
                                                >
                                                    <motion.div
                                                        animate={{
                                                            rotate: [0, -8, 8, -8, 0],
                                                            y: [0, -2, 0, 2, 0],
                                                        }}
                                                        transition={{
                                                            duration: 1.6,
                                                            repeat: Infinity,
                                                            ease: "easeInOut",
                                                        }}
                                                    >
                                                        <FaPhoneAlt className="text-2xl drop-shadow-[0_0_12px_#E6B326]" />
                                                    </motion.div>

                                                </motion.a>
                                                {/* 📞 Small Caption Under Icon */}
                                                <span className="mt-2 text-lg font-medium text-gray-700">
                                                    Tap to Call Directly
                                                </span>

                                            </motion.div>
                                        </div>
                                    </>
                                )}


                                <div className="text-center text-xs sm:text-sm text-gray-700 mt-3">
                                    Prefer instant query?{" "}
                                    <a
                                        href="https://wa.me/919365737060"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="font-semibold text-[#8B3B0F] hover:text-[#25D366] underline underline-offset-2 transition-colors"
                                    >
                                        Chat on WhatsApp <span className="font-medium">+91 9365737060</span>
                                    </a>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </main>
    );
}
