// // 1st without optimized working section

// "use client";
// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaPhoneAlt } from "react-icons/fa";

// export default function BottomNav() {
//     const [showCTA, setShowCTA] = useState(false);
//     const [openModal, setOpenModal] = useState(false);
//     const [submitted, setSubmitted] = useState(false);
//     const [call, setCall] = useState(false);
//     const [form, setForm] = useState({
//         name: "",
//         phone: "",
//         roomType: "",
//         persons: 1,
//         message: "",
//     });

//     // ✅ Show CTA only after 50% scroll
//     useEffect(() => {
//         const handleScroll = () => {
//             const scrollTop = window.scrollY;
//             const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
//             const scrollPercent = scrollTop / scrollHeight;
//             setCall(true);
//             setShowCTA(scrollPercent > 0.25);

//         };
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     // ✅ Submit Form Logic
//     const submitForm = async (e?: React.FormEvent) => {
//         e?.preventDefault();
//         if (!form.name || !form.phone) return;
//         setSubmitted(true);
//         try {
//             const res = await fetch("/api/landingQuery", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(form),
//             });
//             const data = await res.json();
//             if (data.success) {
//                 console.log("✅ Inquiry sent successfully!");
//                 setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
//                 setTimeout(() => setOpenModal(false), 1000);
//             } else console.error("❌ Failed to send inquiry:", data.message);
//         } catch (err) {
//             console.error("Error submitting form:", err);
//         } finally {
//             setTimeout(() => setSubmitted(false), 1000);
//         }
//     };

//     return (
//         <>



//             <div
//                 className={`md:hidden fixed bottom-0 left-0 w-full
//     flex items-center justify-center px-4 py-2 z-40 text-white
//     transition-all duration-500 ease-in-out
//     ${showCTA
//                         ? "bg-gradient-to-r from-[#8B3B0F]/25 via-[#C9824A]/20 to-[#E6B326]/20 backdrop-blur-sm border-t border-[#E9CBA7]/20 shadow-[0_-2px_10px_rgba(139,59,15,0.15)]"
//                         : "bg-transparent border-none shadow-none backdrop-blur-0"
//                     }`}
//             >
//                 {/* ✅ Animated CTA Button (Visible only after 50% scroll) */}
//                 <AnimatePresence>
//                     {showCTA && (
//                         <motion.button
//                             key="cta"
//                             onClick={() => setOpenModal(true)}
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: 20 }}
//                             transition={{ duration: 0.4, ease: "easeOut" }}
//                             whileHover={{
//                                 scale: 1.12,
//                                 backgroundColor: "#A04E1E",
//                                 textShadow: "0px 0px 10px rgba(255,255,255,0.9)",
//                                 boxShadow: "0 0 45px rgba(230,179,38,0.8)",
//                             }}
//                             whileTap={{ scale: 0.95 }}
//                             className="relative flex items-center justify-center mr-7 px-7 py-3 sm:px-8 sm:py-3.5 
//     rounded-full font-semibold text-white text-[0.95rem] sm:text-base 
//     bg-gradient-to-r from-[#A04E1E] via-[#C9824A] to-[#E6B326] 
//     shadow-[0_0_25px_rgba(230,179,38,0.5)] overflow-hidden group
//     border border-[#FFD36A]/80 transition-all duration-500 ease-in-out"
//                         >
//                             {/* ✨ Moving Highlight (Visible both sides) */}
//                             <span
//                                 className={`absolute inset-0 bg-gradient-to-r from-[#E6B326]/30 via-white/40 to-[#FFD36A]/30
//   translate-x-[-200%] group-hover:translate-x-[200%]
//   transition-transform duration-[2.5s] ease-in-out rounded-full`}
//                             ></span>


//                             {/* 💫 Thicker Border Glow */}
//                             <span className="absolute inset-0 rounded-full border-[2.5px] border-[#FFD36A]/70 shadow-[0_0_25px_#FFD36A] animate-[pulseRing_2s_ease-in-out_infinite]"></span>

//                             {/* 🌟 Outer Ambient Glow */}
//                             <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFD36A]/15 via-[#E6B326]/20 to-transparent blur-xl opacity-80"></span>

//                             {/* 🎉 Text Content */}
//                             <span className="relative z-10 tracking-wide drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]">
//                                 🎉 Unlock Exclusive Stay Deals !
//                             </span>

//                             {/* 🌀 Keyframes for Soft Pulse */}
//                             <style jsx>{` @keyframes pulseRing {
//       0%, 100% {
//         box-shadow: 0 0 20px rgba(230, 179, 38, 0.4);
//       }
//       50% {
//         box-shadow: 0 0 45px rgba(230, 179, 38, 0.8);
//       }
//     }
//   `}</style>
//                         </motion.button>

//                     )}
//                 </AnimatePresence>

//                 {/* 📞 Call Button (Always Visible) */}
//                 <motion.a
//                     href="tel:+919365737060"
//                     whileHover={{ scale: 1.25, rotate: 5 }}
//                     transition={{ type: "spring", stiffness: 200, damping: 10 }}
//                     className={`relative flex items-center justify-center cursor-pointer 
//       ${showCTA ? "left-0" : "left-40"} 
//       p-4 sm:p-5 rounded-full
//       border-2 border-[#E6B326]
//       brown-bg
//       shadow-[0_0_25px_#E6B326,0_0_50px_#C9824A,0_0_75px_#8B3B0F]
//       text-[#fff8e1]
//       transition-all duration-500 ease-in-out`}
//                     aria-label="Call Ghotul Homestays"
//                 >
//                     {/* 🔄 Floating Icon Motion */}
//                     <motion.div
//                         animate={{
//                             rotate: [0, -10, 10, -8, 8, 0],
//                             y: [0, -2, 0, 2, 0],
//                         }}
//                         transition={{
//                             duration: 1.6,
//                             repeat: Infinity,
//                             ease: "easeInOut",
//                         }}
//                     >
//                         <FaPhoneAlt className="text-2xl drop-shadow-[0_0_12px_#E6B326]" />
//                     </motion.div>

//                     {/* 💫 Inner Glow Layer */}
//                     <span className="absolute inset-0 rounded-full bg-[#E6B326]/25 blur-xl"></span>

//                     {/* 🌊 Neon Outer Pulse */}
//                     <motion.span
//                         className="absolute inset-0 rounded-full bg-[#E6B326]/20 blur-2xl"
//                         animate={{
//                             scale: [1, 1.4, 1],
//                             opacity: [0.5, 0.1, 0.5],
//                         }}
//                         transition={{
//                             duration: 2.8,
//                             repeat: Infinity,
//                             ease: "easeInOut",
//                         }}
//                     />


//                 </motion.a>

//                 {openModal && (
//                     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-6 overflow-y-auto">
//                         <motion.div
//                             initial={{ scale: 0.85, opacity: 0 }}
//                             animate={{ scale: 1, opacity: 1 }}
//                             exit={{ scale: 0.8, opacity: 0 }}
//                             transition={{ type: "spring", stiffness: 200, damping: 20 }}
//                             className="relative bg-gradient-to-br from-[#fffaf3] to-white rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md p-4 sm:p-6 border border-[#8B3B0F]/20 overflow-hidden"
//                         >
//                             {/* Close Button */}
//                             <button
//                                 onClick={() => setOpenModal(false)}
//                                 className="absolute top-2 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
//                                 aria-label="Close callback form"
//                             >
//                                 ✕
//                             </button>

//                             {/* Header */}
//                             <div className="text-center mb-4 sm:mb-5 mt-2">
//                                 <h3 className="text-xl sm:text-2xl font-bold text-[#8B3B0F] mb-1">
//                                     Get a <span className="text-[#d97706]">Callback</span>
//                                 </h3>
//                                 <p className="text-xs sm:text-sm text-gray-600">
//                                     We’ll get back to you within <span className="font-semibold">30 minutes</span>.
//                                 </p>
//                             </div>

//                             {/* Form */}
//                             <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
//                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                                     <div className="flex flex-col text-xs sm:text-sm">
//                                         <label className="mb-1 font-medium text-gray-700">Name</label>
//                                         <input
//                                             required
//                                             value={form.name}
//                                             onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
//                                             placeholder="Full Name*"
//                                             className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                         />
//                                     </div>
//                                     <div className="flex flex-col text-xs sm:text-sm">
//                                         <label className="mb-1 font-medium text-gray-700">Phone</label>
//                                         <input
//                                             required
//                                             value={form.phone}
//                                             onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
//                                             placeholder="Phone Number*"
//                                             className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="flex flex-col text-xs sm:text-sm">
//                                     <label className="font-medium text-gray-700">Message</label>
//                                     <textarea
//                                         value={form.message}
//                                         onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
//                                         rows={3}
//                                         placeholder="Message or query..."
//                                         className="w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                     />
//                                 </div>

//                                 <motion.button
//                                     whileTap={{ scale: 0.95 }}
//                                     whileHover={{ scale: 1.03 }}
//                                     type="submit"
//                                     disabled={submitted}
//                                     className="flex-1 bg-[#8B3B0F] hover:bg-[#a45a23] text-white py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
//                                 >
//                                     {submitted ? "Sending..." : "Request Callback"}
//                                 </motion.button>
//                             </form>
//                         </motion.div>
//                     </div>
//                 )}
//             </div>

//         </>
//     );
// }











// 2nd optimzed version

// "use client";

// import React, { useEffect, useState, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaPhoneAlt } from "react-icons/fa";

// export default function BottomNav() {
//     const [showCTA, setShowCTA] = useState(false);
//     const [openModal, setOpenModal] = useState(false);
//     const [submitted, setSubmitted] = useState(false);
//     const [form, setForm] = useState({
//         name: "",
//         phone: "",
//         roomType: "",
//         persons: 1,
//         message: "",
//     });

//     // ✅ Optimized Scroll Listener (50% scroll trigger)
//     useEffect(() => {
//         const handleScroll = () => {
//             const scrollTop = window.scrollY;
//             const scrollHeight =
//                 document.documentElement.scrollHeight - window.innerHeight;
//             const scrollPercent = scrollTop / scrollHeight;
//             setShowCTA(scrollPercent > 0.25);
//         };
//         window.addEventListener("scroll", handleScroll, { passive: true });
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     // ✅ Escape key closes modal (accessibility)
//     useEffect(() => {
//         const handleKey = (e: KeyboardEvent) => {
//             if (e.key === "Escape") setOpenModal(false);
//         };
//         document.addEventListener("keydown", handleKey);
//         return () => document.removeEventListener("keydown", handleKey);
//     }, []);

//     // ✅ Submit Form Logic (callback + state cleanup)
//     const submitForm = useCallback(
//         async (e?: React.FormEvent) => {
//             e?.preventDefault();
//             if (!form.name || !form.phone) return;
//             setSubmitted(true);
//             try {
//                 const res = await fetch("/api/landingQuery", {
//                     method: "POST",
//                     headers: { "Content-Type": "application/json" },
//                     body: JSON.stringify(form),
//                 });
//                 const data = await res.json();
//                 if (data.success) {
//                     setForm({
//                         name: "",
//                         phone: "",
//                         roomType: "",
//                         persons: 1,
//                         message: "",
//                     });
//                     setTimeout(() => setOpenModal(false), 1000);
//                 }
//             } catch (err) {
//                 console.error("❌ Error submitting form:", err);
//             } finally {
//                 setTimeout(() => setSubmitted(false), 1000);
//             }
//         },
//         [form]
//     );

//     return (
//         <>
//             {/* 📱 Fixed Mobile Footer Nav */}
//             <footer
//                 className={`md:hidden fixed bottom-0 left-0 w-full flex items-center justify-center px-4 py-2 z-40 text-white transition-all duration-500 ease-in-out ${showCTA
//                         ? "bg-gradient-to-r from-[#8B3B0F]/25 via-[#C9824A]/20 to-[#E6B326]/20 backdrop-blur-sm border-t border-[#E9CBA7]/20 shadow-[0_-2px_10px_rgba(139,59,15,0.15)]"
//                         : "bg-transparent border-none shadow-none backdrop-blur-0"
//                     }`}
//                 aria-label="Ghotul mobile call-to-action bar"
//             >
//                 {/* 🎯 Animated CTA Button */}
//                 <AnimatePresence>
//                     {showCTA && (
//                         <motion.button
//                             key="cta"
//                             onClick={() => setOpenModal(true)}
//                             aria-label="Open callback request form"
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             exit={{ opacity: 0, y: 20 }}
//                             transition={{ duration: 0.4, ease: "easeOut" }}
//                             whileHover={{
//                                 scale: 1.12,
//                                 backgroundColor: "#A04E1E",
//                                 textShadow: "0px 0px 10px rgba(255,255,255,0.9)",
//                                 boxShadow: "0 0 45px rgba(230,179,38,0.8)",
//                             }}
//                             whileTap={{ scale: 0.95 }}
//                             className="relative flex items-center justify-center mr-7 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold text-white text-[0.95rem] sm:text-base bg-gradient-to-r from-[#A04E1E] via-[#C9824A] to-[#E6B326] shadow-[0_0_25px_rgba(230,179,38,0.5)] overflow-hidden group border border-[#FFD36A]/80 transition-all duration-500 ease-in-out"
//                         >
//                             {/* Highlight Sweep Animation */}
//                             <span
//                                 aria-hidden="true"
//                                 className="absolute inset-0 bg-gradient-to-r from-[#E6B326]/30 via-white/40 to-[#FFD36A]/30 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-[2.5s] ease-in-out rounded-full"
//                             ></span>

//                             {/* Border Glow Animation */}
//                             <span
//                                 aria-hidden="true"
//                                 className="absolute inset-0 rounded-full border-[2.5px] border-[#FFD36A]/70 shadow-[0_0_25px_#FFD36A] animate-[pulseRing_2s_ease-in-out_infinite]"
//                             ></span>

//                             {/* Ambient Glow */}
//                             <span
//                                 aria-hidden="true"
//                                 className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFD36A]/15 via-[#E6B326]/20 to-transparent blur-xl opacity-80"
//                             ></span>

//                             <span className="relative z-10 tracking-wide drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]">
//                                 🎉 Unlock Exclusive Stay Deals!
//                             </span>

//                             {/* Soft Pulse Animation Keyframes */}
//                             <style jsx>{`
//                 @keyframes pulseRing {
//                   0%,
//                   100% {
//                     box-shadow: 0 0 20px rgba(230, 179, 38, 0.4);
//                   }
//                   50% {
//                     box-shadow: 0 0 45px rgba(230, 179, 38, 0.8);
//                   }
//                 }
//               `}</style>
//                         </motion.button>
//                     )}
//                 </AnimatePresence>

//                 {/* 📞 Always Visible Call Button */}
//                 <motion.a
//                     href="tel:+919365737060"
//                     aria-label="Call Ghotul Homestays"
//                     whileHover={{ scale: 1.25, rotate: 5 }}
//                     transition={{ type: "spring", stiffness: 200, damping: 10 }}
//                     className={`relative flex items-center justify-center cursor-pointer ${showCTA ? "left-0" : "left-40"
//                         } p-4 sm:p-5 rounded-full border-2 border-[#E6B326] brown-bg shadow-[0_0_25px_#E6B326,0_0_50px_#C9824A,0_0_75px_#8B3B0F] text-[#fff8e1] transition-all duration-500 ease-in-out`}
//                 >
//                     {/* Floating Icon Animation */}
//                     <motion.div
//                         animate={{
//                             rotate: [0, -10, 10, -8, 8, 0],
//                             y: [0, -2, 0, 2, 0],
//                         }}
//                         transition={{
//                             duration: 1.6,
//                             repeat: Infinity,
//                             ease: "easeInOut",
//                         }}
//                         aria-hidden="true"
//                     >
//                         <FaPhoneAlt className="text-2xl drop-shadow-[0_0_12px_#E6B326]" />
//                     </motion.div>

//                     {/* Inner Glow */}
//                     <span
//                         aria-hidden="true"
//                         className="absolute inset-0 rounded-full bg-[#E6B326]/25 blur-xl"
//                     ></span>

//                     {/* Neon Outer Pulse */}
//                     <motion.span
//                         aria-hidden="true"
//                         className="absolute inset-0 rounded-full bg-[#E6B326]/20 blur-2xl"
//                         animate={{
//                             scale: [1, 1.4, 1],
//                             opacity: [0.5, 0.1, 0.5],
//                         }}
//                         transition={{
//                             duration: 2.8,
//                             repeat: Infinity,
//                             ease: "easeInOut",
//                         }}
//                     />
//                 </motion.a>

//                 {/* 🧭 Modal (Callback Form) */}
//                 {openModal && (
//                     <div
//                         className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-6 overflow-y-auto"
//                         role="dialog"
//                         aria-modal="true"
//                         aria-label="Callback form"
//                     >
//                         <motion.div
//                             initial={{ scale: 0.85, opacity: 0 }}
//                             animate={{ scale: 1, opacity: 1 }}
//                             exit={{ scale: 0.8, opacity: 0 }}
//                             transition={{ type: "spring", stiffness: 200, damping: 20 }}
//                             className="relative bg-gradient-to-br from-[#fffaf3] to-white rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md p-4 sm:p-6 border border-[#8B3B0F]/20 overflow-hidden"
//                         >
//                             {/* ❌ Close Button */}
//                             <button
//                                 onClick={() => setOpenModal(false)}
//                                 className="absolute top-2 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
//                                 aria-label="Close callback form"
//                             >
//                                 ✕
//                             </button>

//                             <div className="text-center mb-4 sm:mb-5 mt-2">
//                                 <h3 className="text-xl sm:text-2xl font-bold text-[#8B3B0F] mb-1">
//                                     Get a <span className="text-[#d97706]">Callback</span>
//                                 </h3>
//                                 <p className="text-xs sm:text-sm text-gray-600">
//                                     We’ll get back to you within{" "}
//                                     <span className="font-semibold">30 minutes</span>.
//                                 </p>
//                             </div>

//                             {/* 📋 Form */}
//                             <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
//                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                                     <label className="flex flex-col text-xs sm:text-sm font-medium text-gray-700">
//                                         Name
//                                         <input
//                                             required
//                                             value={form.name}
//                                             onChange={(e) =>
//                                                 setForm((f) => ({ ...f, name: e.target.value }))
//                                             }
//                                             placeholder="Full Name*"
//                                             className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                         />
//                                     </label>

//                                     <label className="flex flex-col text-xs sm:text-sm font-medium text-gray-700">
//                                         Phone
//                                         <input
//                                             required
//                                             value={form.phone}
//                                             onChange={(e) =>
//                                                 setForm((f) => ({ ...f, phone: e.target.value }))
//                                             }
//                                             placeholder="Phone Number*"
//                                             className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                         />
//                                     </label>
//                                 </div>

//                                 <label className="flex flex-col text-xs sm:text-sm font-medium text-gray-700">
//                                     Message
//                                     <textarea
//                                         value={form.message}
//                                         onChange={(e) =>
//                                             setForm((f) => ({ ...f, message: e.target.value }))
//                                         }
//                                         rows={3}
//                                         placeholder="Message or query..."
//                                         className="w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                     />
//                                 </label>

//                                 <motion.button
//                                     whileTap={{ scale: 0.95 }}
//                                     whileHover={{ scale: 1.03 }}
//                                     type="submit"
//                                     disabled={submitted}
//                                     aria-label="Submit callback request"
//                                     className="w-full bg-[#8B3B0F] hover:bg-[#a45a23] text-white py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
//                                 >
//                                     {submitted ? "Sending..." : "Request Callback"}
//                                 </motion.button>
//                             </form>
//                         </motion.div>
//                     </div>
//                 )}
//             </footer>
//         </>
//     );
// }





"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt } from "react-icons/fa";
// import { useSearchParams } from "next/navigation";
// import UTMWrapper from "@/components/UTMWrapper";
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";
export default function BottomNav() {
    const [showCTA, setShowCTA] = useState(false);

    const [submitted, setSubmitted] = useState(false);
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);



    // ✅ Optimized Scroll (throttled)
    useEffect(() => {
        let ticking = false;
        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollTop = window.scrollY;
                    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
                    setShowCTA(scrollTop / scrollHeight > 0.25);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // ✅ Escape closes modal
    useEffect(() => {
        const keyHandler = (e: KeyboardEvent) => e.key === "Escape" && setOpenModal(false);
        document.addEventListener("keydown", keyHandler);
        return () => document.removeEventListener("keydown", keyHandler);
    }, []);

    // ✅ Submit Form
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
        // utm_source: "",
        // utm_medium: "",
        // utm_campaign: "",
        // utm_keyword: "",
    });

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
                        setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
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

    return (
        <>
            {/* 📱 Mobile Footer CTA */}
            <footer
                className={`md:hidden fixed bottom-0 left-0 w-full flex items-center justify-center px-4 py-2 z-40 text-white transition-all duration-500 ease-in-out ${showCTA
                    ? "bg-gradient-to-r from-[#8B3B0F]/25 via-[#C9824A]/20 to-[#E6B326]/20 backdrop-blur-sm border-t border-[#E9CBA7]/20 shadow-[0_-2px_10px_rgba(139,59,15,0.15)]"
                    : "bg-transparent border-none shadow-none"
                    }`}
            >
                {/* 🎯 CTA Button */}
                <AnimatePresence>
                    {showCTA && (
                        // <motion.button
                        //     key="cta"
                        //     onClick={() => setOpenModal(true)}
                        //     aria-label="Open callback request form"
                        //     initial={{ opacity: 0, y: 20 }}
                        //     animate={{ opacity: 1, y: 0 }}
                        //     exit={{ opacity: 0, y: 20 }}
                        //     transition={{ duration: 0.35, ease: "easeOut" }}
                        //     whileHover={{
                        //         scale: 1.1,
                        //         backgroundColor: "#A04E1E",
                        //         boxShadow: "0 0 45px rgba(230,179,38,0.8)",
                        //     }}
                        //     whileTap={{ scale: 0.96 }}
                        //     className="relative flex items-center justify-center mr-7 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold text-white text-[0.95rem] sm:text-base bg-gradient-to-r from-[#A04E1E] via-[#C9824A] to-[#E6B326] shadow-[0_0_25px_rgba(230,179,38,0.5)] overflow-hidden group border border-[#FFD36A]/80 transition-all duration-500 ease-in-out"
                        // >
                        //     🎉 Unlock Exclusive Stay Deals!
                        // </motion.button>
                        <motion.button
                            key="cta"
                            onClick={() => setOpenModal(true)}
                            aria-label="Open callback request form"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            whileHover={{
                                scale: 1.1,
                                backgroundColor: "#A04E1E",
                                boxShadow: "0 0 45px rgba(230,179,38,0.8)",
                            }}
                            whileTap={{ scale: 0.96 }}
                            className="
    relative flex items-center justify-center
    mr-7 px-3 sm:px-8 rounded-full font-semibold
    text-white text-[0.9rem] sm:text-base
    bg-gradient-to-r from-[#A04E1E] via-[#C9824A] to-[#E6B326]
    shadow-[0_0_25px_rgba(230,179,38,0.5)]
    border border-[#FFD36A]/80
    transition-all duration-500 ease-in-out
    h-10 sm:h-12   /* ✅ fixed height */
    whitespace-nowrap overflow-hidden text-ellipsis /* ✅ no wrapping */
  "
                        >
                            👉 Unlock Exclusive Stay Deals!
                        </motion.button>

                    )}
                </AnimatePresence>

                {/* 📞 Floating Call Button */}
                <motion.a
                    id="call_button"
                    href="tel:+918016907367"
                    aria-label="Call Ghotul Homestays"
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 180, damping: 12 }}
                    className={`relative flex items-center justify-center cursor-pointer ${showCTA ? "left-0" : "left-33"
                        } p-4 sm:p-5 rounded-full border-2 border-[#E6B326] brown-bg shadow-[0_0_25px_#E6B326,0_0_50px_#C9824A,0_0_75px_#8B3B0F] text-[#fff8e1] transition-all duration-500 ease-in-out`}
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
            </footer>

            {/* 🧭 Callback Form Modal */}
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
                            {/* <UTMWrapper setForm={setForm} /> */}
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
                                    id="call_button"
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

        </>
    );
}
