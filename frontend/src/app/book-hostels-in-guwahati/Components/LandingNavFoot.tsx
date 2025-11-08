
// "use client";
// import { useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { FaWhatsapp, FaPhoneAlt, FaQuestionCircle } from "react-icons/fa";
// import AvailabilityCalendar from "../Pages/AvailabilityCalander";
// import { IoMdClose } from "react-icons/io";



// export default function BottomNav() {

//     const [showEnquiry, setShowEnquiry] = useState(false);
//     const [showDatepicker, setShowDatepicker] = useState(false);

//     // inside BottomNav component (same place where popup exists)

//     const [formStatus, setFormStatus] = useState({ text: "", type: "" });
//     const formRef = useRef<HTMLFormElement>(null);

//     const handleEnquirySubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setFormStatus({ text: "", type: "" });

//         const result = await sendEmailService(formRef.current);
//         setFormStatus(result);

//         if (result.type === "success" && formRef.current) {
//             formRef.current.reset();
//             setTimeout(() => setShowEnquiry(false), 1300); // auto close popup after success
//         }
//     };

//     return (
//         <>
//             {/* 🌟 Bottom Sticky Contact Bar */}
//             <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-[100%] sm:w-[450px] bg-white shadow-xl flex items-center justify-between px-4 py-2 animate-slideUp border border-[#4b0082]/30">

//                 {/* Enquire Now Button */}
//                 {/* <motion.button

//                     whileHover={{ scale: 1.15, rotate: 3 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={() => setShowEnquiry(true)}
//                     className="flex items-center gap-2 brown-bg text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all font-semibold text-sm sm:text-base"
//                 >
//                     <FaQuestionCircle className="text-[1.2rem]" />
//                     <span>Enquire Now</span>
//                 </motion.button> */}
//                 <motion.button
//                     onClick={() => setShowEnquiry(true)}
//                     whileHover={{ scale: 1.15, rotate: 3 }}
//                     whileTap={{ scale: 0.95 }}
//                     animate={{
//                         scale: [1, 1.05, 1],
//                         rotate: [0, 1.5, -1.5, 0],
//                     }}
//                     transition={{
//                         repeat: Infinity,
//                         repeatType: "loop",
//                         duration: 3,
//                         ease: "easeInOut",
//                     }}
//                     className="
//     flex items-center gap-2 
//     brown-bg text-white px-5 py-2.5 
//     rounded-full shadow-lg 
//     hover:shadow-[#8B3B0F]/50 
//     transition-all font-semibold 
//     text-sm sm:text-base cursor-pointer
//   "
//                 >
//                     <FaQuestionCircle className="text-[1.3rem] sm:text-[1.4rem]" />
//                     <span>Enquire Now</span>

//                     {/* ✨ Soft glow pulse animation */}
//                     <span className="absolute inset-0 rounded-full pointer-events-none animate-pulse bg-white/10" />
//                 </motion.button>


//                 <AnimatePresence>
//                     {showEnquiry && (
//                         <motion.div
//                             initial={{ opacity: 0 }}
//                             animate={{ opacity: 1 }}
//                             exit={{ opacity: 0 }}
//                             className="fixed inset-0 bg-black/60 flex justify-center items-center z-[60] p-4"
//                         >
//                             <motion.div
//                                 initial={{ scale: 0.8, opacity: 0 }}
//                                 animate={{ scale: 1, opacity: 1 }}
//                                 exit={{ scale: 0.8, opacity: 0 }}
//                                 transition={{ type: "spring", stiffness: 200, damping: 18 }}
//                                 className="bg-white rounded-xl bottom-85 p-6 w-full max-w-md relative shadow-2xl"
//                             >
//                                 {/* Close Button */}
//                                 <button
//                                     onClick={() => setShowEnquiry(false)}
//                                     className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
//                                 >
//                                     ✕
//                                 </button>

//                                 {/* Title */}
//                                 <h2 className="text-2xl font-bold mb-5 text-gray-900 text-center">
//                                     Enquire <span className="brown-text">Now</span>
//                                 </h2>

//                                 {/* Form */}
//                                 <form ref={formRef} onSubmit={handleEnquirySubmit} className="space-y-3">

//                                     <input
//                                         type="text"
//                                         name="name"
//                                         placeholder="Enter Your Name*"
//                                         className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#e6007e] outline-none"
//                                         required
//                                     />

//                                     <div className="flex border border-gray-300 rounded-md overflow-hidden">
//                                         <span className="px-3 py-2 bg-gray-100 text-gray-700 text-sm">+91</span>
//                                         <input
//                                             type="tel"
//                                             name="contact"
//                                             placeholder="Mobile number*"
//                                             className="flex-1 px-3 py-2 outline-none text-sm"
//                                             required
//                                         />
//                                     </div>

//                                     <input
//                                         type="email"
//                                         name="email"
//                                         placeholder="Email"
//                                         className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#e6007e] outline-none"

//                                     />

//                                     <textarea
//                                         name="message"
//                                         rows={4}
//                                         placeholder="Your Message..."
//                                         className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none"
//                                     ></textarea>

//                                     {/* Submit Button */}
//                                     <button
//                                         type="submit"
//                                         className="w-full brown-bg text-white py-2 rounded-md font-semibold  transition-all"
//                                     >
//                                         Submit
//                                     </button>

//                                     {/* Status */}
//                                     {formStatus.text && (
//                                         <p
//                                             className={`text-center font-semibold mt-2 ${formStatus.type === "success" ? "text-green-600" : "text-red-600"
//                                                 }`}
//                                         >
//                                             {formStatus.text}
//                                         </p>
//                                     )}
//                                 </form>

//                                 {/* WhatsApp Footer */}
//                                 <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-700">
//                                     <FaWhatsapp className="text-[#25D366]" />
//                                     <span>
//                                         Want to chat with us?{" "}
//                                         <a
//                                             href="https://wa.me/919365737060"
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                             className="text-[#25D366] font-semibold hover:underline"
//                                         >
//                                             WhatsApp now
//                                         </a>
//                                     </span>
//                                 </div>
//                             </motion.div>
//                         </motion.div>
//                     )}
//                 </AnimatePresence>




//                 {/* <motion.div
//           whileHover={{ scale: 1.2, rotate: 10 }}
//           transition={{ type: "spring", stiffness: 300 }}
//           className="relative bg-white p-4 rounded-full border-[3px] border-[#4b0082] shadow-xl text-[#4b0082] flex items-center justify-center"
//         >

//           <motion.div
//             animate={{
//               rotate: [0, -10, 10, -8, 8, 0],
//             }}
//             transition={{
//               duration: 1.2,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <FaPhoneAlt className="text-2xl" />
//           </motion.div>


//           <span className="absolute inset-0 rounded-full border-[3px] border-[#4b0082]/40 animate-ping"></span>
//         </motion.div> */}
//                 <motion.a
//                     href="tel:+919365737060"
//                     whileHover={{ scale: 1.2, rotate: 10 }}
//                     transition={{ type: "spring", stiffness: 300 }}
//                     className="relative brown-bg p-4 rounded-full border-[3px] border-black shadow-xl text-[#4b0082] flex items-center justify-center cursor-pointer"
//                     aria-label="Call Ghotul Homestays"
//                 >
//                     {/* 🔁 Vibrating Motion Animation */}
//                     <motion.div
//                         animate={{
//                             rotate: [0, -10, 10, -8, 8, 0],
//                             y: [0, -2, 0, 2, 0],
//                         }}
//                         transition={{
//                             duration: 1.5,
//                             repeat: Infinity,
//                             ease: "easeInOut",
//                         }}
//                     >
//                         <FaPhoneAlt className="text-2xl" />
//                     </motion.div>

//                     {/* 💫 Glowing Pulse Ring */}
//                     <span className="absolute inset-0 rounded-full border-[3px] border-[#4b0082]/40 animate-ping pointer-events-none"></span>
//                 </motion.a>

//                 {/* WhatsApp Button */}
//                 {/* <motion.a
//                     href="https://wa.me/919365737060"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     whileHover={{ scale: 1.15, rotate: -3 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all font-semibold text-sm sm:text-base"
//                 >
//                     <FaWhatsapp className="text-[1.2rem]" />
//                     <span>WhatsApp</span>
//                 </motion.a> */}
//                 {/* <button aria-label="Book a stay" onClick={() => setShowDatepicker(true)} className="flex items-center gap-2 brown-bg text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all font-semibold text-sm sm:text-base">
//                     Book a Stay
//                 </button> */}
//                 {/* <motion.button
//                     aria-label="Book a stay"
//                     onClick={() => setShowDatepicker(true)}
//                     whileHover={{ scale: 1.15, rotate: 3 }}
//                     whileTap={{ scale: 0.95 }}
//                     animate={{
//                         scale: [1, 1.05, 1],
//                         rotate: [0, 1.5, -1.5, 0],
//                         y: [0, -2, 0],
//                     }}
//                     transition={{
//                         repeat: Infinity,
//                         repeatType: "loop",
//                         duration: 3,
//                         ease: "easeInOut",
//                     }}
//                     className="
//     relative flex items-center gap-2 
//     brown-bg text-white px-5 py-2.5 
//     rounded-full shadow-lg 
//     hover:shadow-[#8B3B0F]/50 
//     transition-all font-semibold 
//     text-sm sm:text-base cursor-pointer overflow-hidden
//   "
//                 >

//                     <span>Book a Stay</span>


//                     <span
//                         className="
//       absolute inset-0 rounded-full 
//       animate-ping bg-white/10 
//       pointer-events-none
//     "
//                     />
//                 </motion.button> */}

//                 {showDatepicker && (
//                     <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-3 sm:p-6">
//                         {/* Popup Container */}
//                         <div
//                             className="
//         bg-[#fefcf9] rounded-2xl shadow-2xl relative
//         w-full max-w-[95%] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl 
//         mx-auto transition-all duration-300
//         flex flex-col overflow-hidden
//       "
//                         >
//                             {/* ❌ Close Button */}
//                             <button
//                                 aria-label="Close availability calendar"
//                                 onClick={() => setShowDatepicker(false)}
//                                 className="
//           absolute top-3 right-3
//           text-gray-600 hover:text-black
//           text-3xl sm:text-2xl
//           p-1.5 bg-white/80 hover:bg-white rounded-full
//           shadow-md transition-all duration-200 z-50
//         "
//                             >
//                                 <IoMdClose />
//                             </button>

//                             {/* 🧾 Header */}
//                             <div
//                                 className="
//           sticky top-0 z-10 bg-[#fefcf9] 
//           text-center py-4 px-4 sm:px-6 border-b border-gray-200
//         "
//                             >
//                                 <h2
//                                     className="
//             text-lg sm:text-2xl font-bold text-[#8B3B0F]
//             leading-tight tracking-wide
//           "
//                                 >
//                                     Room Availability Calendar
//                                 </h2>
//                             </div>

//                             {/* 📅 Scrollable Calendar Area */}
//                             <div
//                                 className="
//           flex-1 overflow-y-auto 
//           px-4 sm:px-6 py-4 sm:py-6
//           scrollbar-thin scrollbar-thumb-[#c9a87d]/60 scrollbar-track-transparent
//           max-h-[75vh]
//         "
//                             >
//                                 <AvailabilityCalendar
//                                     onBookingComplete={() => setShowDatepicker(false)}
//                                     user={null}
//                                 />
//                             </div>

//                             {/* 🧍 Mobile Safe Padding */}
//                             <div className="h-[40px] sm:hidden"></div>
//                         </div>
//                     </div>
//                 )}


//             </div>
//         </>
//     );
// }


// async function sendEmailService(form: HTMLFormElement | null) {
//     if (!form) return { text: "Form not found!", type: "error" };

//     const formData = new FormData(form);
//     const payload = Object.fromEntries(formData.entries());

//     try {
//         const res = await fetch("/api/sendContactEmail", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(payload),
//         });

//         if (!res.ok) return { text: "Server Error. Try Later", type: "error" };

//         const data = await res.json();
//         return data;
//     } catch (error) {
//         return { text: "Network Error", type: "error" };
//     }
// }














// "use client";
// import { useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { FaWhatsapp, FaPhoneAlt, FaQuestionCircle } from "react-icons/fa";
// import AvailabilityCalendar from "../Pages/AvailabilityCalander";
// import { IoMdClose } from "react-icons/io";



// export default function BottomNav() {

//     const [showEnquiry, setShowEnquiry] = useState(false);
//     const [showDatepicker, setShowDatepicker] = useState(false);

//     // inside BottomNav component (same place where popup exists)

//     const [formStatus, setFormStatus] = useState({ text: "", type: "" });
//     const formRef = useRef<HTMLFormElement>(null);

//     const handleEnquirySubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setFormStatus({ text: "", type: "" });

//         const result = await sendEmailService(formRef.current);
//         setFormStatus(result);

//         if (result.type === "success" && formRef.current) {
//             formRef.current.reset();
//             setTimeout(() => setShowEnquiry(false), 1300); // auto close popup after success
//         }
//     };

//     return (
//         <>
//             {/* 🌟 Bottom Sticky Contact Bar */}
//             <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-[100%] sm:w-[450px] bg-white shadow-xl flex items-center justify-between px-4 py-2 animate-slideUp border border-[#4b0082]/30">


//                 <motion.button
//                     onClick={() => setShowEnquiry(true)}
//                     whileHover={{ scale: 1.15, rotate: 3 }}
//                     whileTap={{ scale: 0.95 }}
//                     animate={{
//                         scale: [1, 1.05, 1],
//                         rotate: [0, 1.5, -1.5, 0],
//                     }}
//                     transition={{
//                         repeat: Infinity,
//                         repeatType: "loop",
//                         duration: 3,
//                         ease: "easeInOut",
//                     }}
//                     className="
//     flex items-center gap-2 
//     brown-bg text-white px-5 py-2.5 
//     rounded-full shadow-lg 
//     hover:shadow-[#8B3B0F]/50 
//     transition-all font-semibold 
//     text-sm sm:text-base cursor-pointer
//   "
//                 >
//                     <FaQuestionCircle className="text-[1.3rem] sm:text-[1.4rem]" />
//                     <span>Enquire Now</span>

//                     {/* ✨ Soft glow pulse animation */}
//                     <span className="absolute inset-0 rounded-full pointer-events-none animate-pulse bg-white/10" />
//                 </motion.button>


//                 <AnimatePresence>
//                     {showEnquiry && (
//                         <motion.div
//                             initial={{ opacity: 0 }}
//                             animate={{ opacity: 1 }}
//                             exit={{ opacity: 0 }}
//                             className="fixed inset-0 bg-black/60 flex justify-center items-center z-[60] p-4"
//                         >
//                             <motion.div
//                                 initial={{ scale: 0.8, opacity: 0 }}
//                                 animate={{ scale: 1, opacity: 1 }}
//                                 exit={{ scale: 0.8, opacity: 0 }}
//                                 transition={{ type: "spring", stiffness: 200, damping: 18 }}
//                                 className="bg-white rounded-xl bottom-85 p-6 w-full max-w-md relative shadow-2xl"
//                             >
//                                 {/* Close Button */}
//                                 <button
//                                     onClick={() => setShowEnquiry(false)}
//                                     className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
//                                 >
//                                     ✕
//                                 </button>

//                                 {/* Title */}
//                                 <h2 className="text-2xl font-bold mb-5 text-gray-900 text-center">
//                                     Enquire <span className="brown-text">Now</span>
//                                 </h2>

//                                 {/* Form */}
//                                 <form ref={formRef} onSubmit={handleEnquirySubmit} className="space-y-3">

//                                     <input
//                                         type="text"
//                                         name="name"
//                                         placeholder="Enter Your Name*"
//                                         className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#e6007e] outline-none"
//                                         required
//                                     />

//                                     <div className="flex border border-gray-300 rounded-md overflow-hidden">
//                                         <span className="px-3 py-2 bg-gray-100 text-gray-700 text-sm">+91</span>
//                                         <input
//                                             type="tel"
//                                             name="contact"
//                                             placeholder="Mobile number*"
//                                             className="flex-1 px-3 py-2 outline-none text-sm"
//                                             required
//                                         />
//                                     </div>

//                                     <input
//                                         type="email"
//                                         name="email"
//                                         placeholder="Email"
//                                         className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#e6007e] outline-none"

//                                     />

//                                     <textarea
//                                         name="message"
//                                         rows={4}
//                                         placeholder="Your Message..."
//                                         className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none"
//                                     ></textarea>

//                                     {/* Submit Button */}
//                                     <button
//                                         type="submit"
//                                         className="w-full brown-bg text-white py-2 rounded-md font-semibold  transition-all"
//                                     >
//                                         Submit
//                                     </button>

//                                     {/* Status */}
//                                     {formStatus.text && (
//                                         <p
//                                             className={`text-center font-semibold mt-2 ${formStatus.type === "success" ? "text-green-600" : "text-red-600"
//                                                 }`}
//                                         >
//                                             {formStatus.text}
//                                         </p>
//                                     )}
//                                 </form>

//                                 {/* WhatsApp Footer */}
//                                 <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-700">
//                                     <FaWhatsapp className="text-[#25D366]" />
//                                     <span>
//                                         Want to chat with us?{" "}
//                                         <a
//                                             href="https://wa.me/919365737060"
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                             className="text-[#25D366] font-semibold hover:underline"
//                                         >
//                                             WhatsApp now
//                                         </a>
//                                     </span>
//                                 </div>
//                             </motion.div>
//                         </motion.div>
//                     )}
//                 </AnimatePresence>




//                 <motion.a
//                     href="tel:+919365737060"
//                     whileHover={{ scale: 1.2, rotate: 10 }}
//                     transition={{ type: "spring", stiffness: 300 }}
//                     className="relative brown-bg p-4 rounded-full border-[3px] border-black shadow-xl text-[#4b0082] flex items-center justify-center cursor-pointer"
//                     aria-label="Call Ghotul Homestays"
//                 >
//                     {/* 🔁 Vibrating Motion Animation */}
//                     <motion.div
//                         animate={{
//                             rotate: [0, -10, 10, -8, 8, 0],
//                             y: [0, -2, 0, 2, 0],
//                         }}
//                         transition={{
//                             duration: 1.5,
//                             repeat: Infinity,
//                             ease: "easeInOut",
//                         }}
//                     >
//                         <FaPhoneAlt className="text-2xl" />
//                     </motion.div>

//                     {/* 💫 Glowing Pulse Ring */}
//                     <span className="absolute inset-0 rounded-full border-[3px] border-[#4b0082]/40 animate-ping pointer-events-none"></span>
//                 </motion.a>



//                 {showDatepicker && (
//                     <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-3 sm:p-6">
//                         {/* Popup Container */}
//                         <div
//                             className="
//         bg-[#fefcf9] rounded-2xl shadow-2xl relative
//         w-full max-w-[95%] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl 
//         mx-auto transition-all duration-300
//         flex flex-col overflow-hidden
//       "
//                         >
//                             {/* ❌ Close Button */}
//                             <button
//                                 aria-label="Close availability calendar"
//                                 onClick={() => setShowDatepicker(false)}
//                                 className="
//           absolute top-3 right-3
//           text-gray-600 hover:text-black
//           text-3xl sm:text-2xl
//           p-1.5 bg-white/80 hover:bg-white rounded-full
//           shadow-md transition-all duration-200 z-50
//         "
//                             >
//                                 <IoMdClose />
//                             </button>

//                             {/* 🧾 Header */}
//                             <div
//                                 className="
//           sticky top-0 z-10 bg-[#fefcf9] 
//           text-center py-4 px-4 sm:px-6 border-b border-gray-200
//         "
//                             >
//                                 <h2
//                                     className="
//             text-lg sm:text-2xl font-bold text-[#8B3B0F]
//             leading-tight tracking-wide
//           "
//                                 >
//                                     Room Availability Calendar
//                                 </h2>
//                             </div>

//                             {/* 📅 Scrollable Calendar Area */}
//                             <div
//                                 className="
//           flex-1 overflow-y-auto 
//           px-4 sm:px-6 py-4 sm:py-6
//           scrollbar-thin scrollbar-thumb-[#c9a87d]/60 scrollbar-track-transparent
//           max-h-[75vh]
//         "
//                             >
//                                 <AvailabilityCalendar
//                                     onBookingComplete={() => setShowDatepicker(false)}
//                                     user={null}
//                                 />
//                             </div>

//                             {/* 🧍 Mobile Safe Padding */}
//                             <div className="h-[40px] sm:hidden"></div>
//                         </div>
//                     </div>
//                 )}


//             </div>
//         </>
//     );
// }


// async function sendEmailService(form: HTMLFormElement | null) {
//     if (!form) return { text: "Form not found!", type: "error" };

//     const formData = new FormData(form);
//     const payload = Object.fromEntries(formData.entries());

//     try {
//         const res = await fetch("/api/sendContactEmail", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(payload),
//         });

//         if (!res.ok) return { text: "Server Error. Try Later", type: "error" };

//         const data = await res.json();
//         return data;
//     } catch (error) {
//         return { text: "Network Error", type: "error" };
//     }
// }










// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaPhoneAlt } from "react-icons/fa";
// import { IoIosBed } from "react-icons/io";

// export default function BottomNav() {
//     const [index, setIndex] = useState(0);
//     const autoplayRef = useRef<number | null>(null);

//     const [showRoomSuggestions, setShowRoomSuggestions] = useState(false);
//     const [form, setForm] = useState({
//         name: "",
//         phone: "",
//         roomType: "",
//         persons: 1,
//         message: "",
//     });

//     const [openModal, setOpenModal] = useState(false);
//     const [submitted, setSubmitted] = useState(false);

//     // const submitForm = async (e?: React.FormEvent) => {
//     //     e?.preventDefault();
//     //     // TODO: call your API / Google Sheet endpoint
//     //     console.log("lead", form);
//     //     setSubmitted(true);
//     //     setTimeout(() => {
//     //         setOpenModal(false);
//     //         setSubmitted(false);
//     //         setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
//     //     }, 1200);
//     // };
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
//             } else {
//                 console.error("❌ Failed to send inquiry:", data.message);
//             }
//         } catch (err) {
//             console.error("Error submitting form:", err);
//         } finally {
//             setTimeout(() => setSubmitted(false), 1000);
//         }
//     };
//     const [showBar, setShowBar] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => {
//             const scrollTop = window.scrollY;
//             const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
//             const scrollPercent = scrollTop / scrollHeight;

//             // 👇 Show the bar only when user has scrolled 50% or more
//             setShowBar(scrollPercent > 0.2);
//         };

//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     return (
//         <AnimatePresence>
//             {showBar && (
//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 50 }}
//                     transition={{ duration: 0.5, ease: "easeOut" }}
//                     className="md:hidden fixed bottom-0 left-0 w-full
//         flex items-center justify-between px-4 py-2
//         z-40
//         bg-gradient-to-r from-[#8B3B0F]/50 via-[#C9824A]/40 to-[#E6B326]/40
//         backdrop-blur-lg
//         border-t border-[#E9CBA7]/30
//         shadow-[0_-2px_15px_rgba(139,59,15,0.2)]
//         text-white"
//                 >
//                     {/* CTA Button */}
//                     <motion.button
//                         onClick={() => setOpenModal(true)}
//                         initial={{ scale: 1 }}
//                         animate={{
//                             scale: [1, 1.03, 1],
//                             boxShadow: [
//                                 "0 0 15px rgba(160,78,30,0.3)",
//                                 "0 0 30px rgba(230,179,38,0.6)",
//                                 "0 0 15px rgba(160,78,30,0.3)",
//                             ],
//                         }}
//                         whileHover={{
//                             scale: 1.12,
//                             backgroundColor: "#A04E1E",
//                             textShadow: "0px 0px 10px rgba(255,255,255,0.9)",
//                             boxShadow: "0 0 40px rgba(230,179,38,0.7)",
//                         }}
//                         whileTap={{ scale: 0.95 }}
//                         transition={{
//                             duration: 2,
//                             repeat: Infinity,
//                             ease: "easeInOut",
//                         }}
//                         className="relative flex items-center justify-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold text-white text-[0.95rem] sm:text-base bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] shadow-lg overflow-hidden group"
//                     >
//                         <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-[2.5s] ease-in-out rounded-full"></span>
//                         <span className="absolute inset-0 rounded-full border-2 border-[#E6B326]/40 animate-[pulseRing_2s_ease-in-out_infinite]"></span>
//                         <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E6B326]/20 to-transparent blur-2xl"></span>
//                         <span className="relative z-10 tracking-wide">
//                             🎉 Unlock Exclusive Stay Deals !
//                         </span>
//                     </motion.button>

//                     {/* 📞 Call Button */}
//                     <motion.a
//                         href="tel:+919365737060"
//                         className="bg-[#8B3B0F] text-white p-3 rounded-full shadow-[0_0_20px_rgba(139,59,15,0.4)] relative overflow-hidden"
//                         animate={{
//                             scale: [1, 1.1, 1],
//                             rotate: [0, 5, -5, 0],
//                             boxShadow: [
//                                 "0 0 15px rgba(139,59,15,0.3)",
//                                 "0 0 25px rgba(198,116,52,0.6)",
//                                 "0 0 15px rgba(139,59,15,0.3)",
//                             ],
//                         }}
//                         transition={{
//                             repeat: Infinity,
//                             repeatType: "mirror",
//                             duration: 2,
//                             ease: "easeInOut",
//                         }}
//                         whileHover={{
//                             scale: 1.15,
//                             rotate: 0,
//                             boxShadow: "0 0 30px rgba(198,116,52,0.8)",
//                         }}
//                     >
//                         <span className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#C67B39]/30 to-transparent blur-2xl"></span>
//                         <FaPhoneAlt className="text-xl relative z-10" />
//                     </motion.a>
//                 </motion.div>
//             )}

//             {openModal && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-6 overflow-y-auto">
//                     <motion.div
//                         initial={{ scale: 0.85, opacity: 0 }}
//                         animate={{ scale: 1, opacity: 1 }}
//                         exit={{ scale: 0.8, opacity: 0 }}
//                         transition={{ type: "spring", stiffness: 200, damping: 20 }}
//                         className="
//                     relative bg-gradient-to-br from-[#fffaf3] to-white
//                     rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md
//                     p-4 sm:p-6 border border-[#8B3B0F]/20 overflow-hidden
//                   "
//                     >
//                         {/* ✨ Decorative Backgrounds */}
//                         <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#8B3B0F]/10 blur-3xl rounded-full"></div>
//                         <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-[#8B3B0F]/10 blur-3xl rounded-full"></div>

//                         {/* ❌ Close Button */}
//                         <button
//                             onClick={() => setOpenModal(false)}
//                             className="absolute top-2 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
//                             aria-label="Close callback form"
//                         >
//                             ✕
//                         </button>

//                         {/* 🧭 Heading */}
//                         <div className="text-center mb-4 sm:mb-5 mt-2">
//                             <h3 className="text-xl sm:text-2xl font-bold text-[#8B3B0F] mb-1">
//                                 Get a <span className="text-[#d97706]">Callback</span>
//                             </h3>
//                             <p className="text-xs sm:text-sm text-gray-600">
//                                 We’ll get back to you within <span className="font-semibold">30 minutes</span>.
//                             </p>
//                         </div>

//                         {/* 📝 Form */}
//                         <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
//                             {/* Name & Phone */}
//                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                                 <div className="flex flex-col text-xs sm:text-sm">
//                                     <label className="mb-1 font-medium text-gray-700">Name</label>
//                                     <input
//                                         required
//                                         value={form.name}
//                                         onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
//                                         placeholder="Full Name*"
//                                         className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                     />
//                                 </div>

//                                 <div className="flex flex-col text-xs sm:text-sm">
//                                     <label className="mb-1 font-medium text-gray-700">Phone</label>
//                                     <input
//                                         required
//                                         value={form.phone}
//                                         onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
//                                         placeholder="Phone Number*"
//                                         className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                     />
//                                 </div>
//                             </div>

//                             {/* Room Type Autocomplete */}
//                             <div className="relative text-xs sm:text-sm">
//                                 <label className="font-medium text-gray-700">Room Type</label>
//                                 <input
//                                     type="text"
//                                     value={form.roomType}
//                                     onChange={(e) => {
//                                         const value = e.target.value;
//                                         setForm((f) => ({ ...f, roomType: value }));
//                                         setShowRoomSuggestions(value.length > 0);
//                                     }}
//                                     onFocus={() => setShowRoomSuggestions(true)}
//                                     placeholder="Select Room Type*"
//                                     className="w-full p-2 sm:p-3 mt-1 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                 />

//                                 {showRoomSuggestions && (
//                                     <div className="absolute z-50 w-full bg-white border border-[#8B3B0F]/20 rounded-md shadow-md mt-1 max-h-36 sm:max-h-40 overflow-auto">
//                                         {["Dorm", "Private", "Suite"]
//                                             .filter((type) =>
//                                                 type.toLowerCase().includes(form.roomType?.toLowerCase() || "")
//                                             )
//                                             .map((type) => (
//                                                 <div
//                                                     key={type}
//                                                     onClick={() => {
//                                                         setForm((f) => ({ ...f, roomType: type }));
//                                                         setShowRoomSuggestions(false);
//                                                     }}
//                                                     className="px-3 py-2 hover:bg-[#8B3B0F]/10 cursor-pointer text-gray-700"
//                                                 >
//                                                     {type}
//                                                 </div>
//                                             ))}
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Guests */}
//                             <div className="flex flex-col text-xs sm:text-sm">
//                                 <label className="font-medium text-gray-700">Number of Guests</label>
//                                 <input
//                                     type="number"
//                                     min={1}
//                                     value={form.persons === 0 ? "" : form.persons}
//                                     onChange={(e) => {
//                                         const value = e.target.value ? Number(e.target.value) : 0;
//                                         setForm((f) => ({ ...f, persons: value }));
//                                     }}
//                                     placeholder="No. of Guests*"
//                                     className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                 />
//                             </div>

//                             {/* Message */}
//                             <div className="flex flex-col text-xs sm:text-sm">
//                                 <label className="font-medium text-gray-700">Message</label>
//                                 <textarea
//                                     value={form.message}
//                                     onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
//                                     rows={3}
//                                     placeholder="Message or query..."
//                                     className="w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
//                                 />
//                             </div>

//                             {/* Buttons */}
//                             <div className="flex flex-col sm:flex-row gap-3 mt-2 sm:mt-4">
//                                 <motion.button
//                                     whileTap={{ scale: 0.95 }}
//                                     whileHover={{ scale: 1.03 }}
//                                     type="submit"
//                                     disabled={submitted}
//                                     className="
//                           flex-1 bg-[#8B3B0F] hover:bg-[#a45a23]
//                           text-white py-2 sm:py-3 rounded-full font-semibold
//                           text-sm sm:text-base transition-all shadow-md hover:shadow-lg
//                         "
//                                 >
//                                     {submitted ? "Sending..." : "Request Callback"}
//                                 </motion.button>
//                             </div>
//                             {status === "sending" && <p className="text-sm text-yellow-600">Sending your inquiry...</p>}
//                             {status === "success" && <p className="text-sm text-green-600">Inquiry sent successfully ✅</p>}
//                             {status === "error" && <p className="text-sm text-red-600">Failed to send inquiry ❌</p>}

//                             {/* WhatsApp Link */}
//                             <motion.div
//                                 whileHover={{ scale: 1.02 }}
//                                 transition={{ duration: 0.3 }}
//                                 className="text-center text-xs sm:text-sm text-gray-700 mt-3 sm:mt-4"
//                             >
//                                 <p>
//                                     Prefer instant query?{" "}
//                                     <motion.a
//                                         href="https://wa.me/919365737060"
//                                         target="_blank"
//                                         rel="noreferrer"
//                                         whileHover={{ color: "#25D366", scale: 1.05 }}
//                                         className="font-semibold text-[#8B3B0F] hover:text-[#25D366] underline underline-offset-2 transition-colors"
//                                     >
//                                         Chat directly with us on WhatsApp <span className="font-medium">+91&nbsp;9365737060</span>
//                                     </motion.a>{" "}

//                                 </p>
//                             </motion.div>
//                         </form>
//                     </motion.div>
//                 </div>
//             )}
//         </AnimatePresence>

//     );
// }





"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt } from "react-icons/fa";

export default function BottomNav() {
    const [showCTA, setShowCTA] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [call, setCall] = useState(false);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        roomType: "",
        persons: 1,
        message: "",
    });

    // ✅ Show CTA only after 50% scroll
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = scrollTop / scrollHeight;
            setCall(true);
            setShowCTA(scrollPercent > 0.25);

        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // ✅ Submit Form Logic
    const submitForm = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!form.name || !form.phone) return;
        setSubmitted(true);
        try {
            const res = await fetch("/api/landingQuery", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (data.success) {
                console.log("✅ Inquiry sent successfully!");
                setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
                setTimeout(() => setOpenModal(false), 1000);
            } else console.error("❌ Failed to send inquiry:", data.message);
        } catch (err) {
            console.error("Error submitting form:", err);
        } finally {
            setTimeout(() => setSubmitted(false), 1000);
        }
    };

    return (
        <>



            <div
                className={`md:hidden fixed bottom-0 left-0 w-full
    flex items-center justify-center px-4 py-2 z-40 text-white
    transition-all duration-500 ease-in-out
    ${showCTA
                        ? "bg-gradient-to-r from-[#8B3B0F]/25 via-[#C9824A]/20 to-[#E6B326]/20 backdrop-blur-sm border-t border-[#E9CBA7]/20 shadow-[0_-2px_10px_rgba(139,59,15,0.15)]"
                        : "bg-transparent border-none shadow-none backdrop-blur-0"
                    }`}
            >
                {/* ✅ Animated CTA Button (Visible only after 50% scroll) */}
                <AnimatePresence>
                    {showCTA && (
                        <motion.button
                            key="cta"
                            onClick={() => setOpenModal(true)}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            whileHover={{
                                scale: 1.12,
                                backgroundColor: "#A04E1E",
                                textShadow: "0px 0px 10px rgba(255,255,255,0.9)",
                                boxShadow: "0 0 45px rgba(230,179,38,0.8)",
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="relative flex items-center justify-center mr-7 px-7 py-3 sm:px-8 sm:py-3.5 
    rounded-full font-semibold text-white text-[0.95rem] sm:text-base 
    bg-gradient-to-r from-[#A04E1E] via-[#C9824A] to-[#E6B326] 
    shadow-[0_0_25px_rgba(230,179,38,0.5)] overflow-hidden group
    border border-[#FFD36A]/80 transition-all duration-500 ease-in-out"
                        >
                            {/* ✨ Moving Highlight (Visible both sides) */}
                            <span
  className={`absolute inset-0 bg-gradient-to-r from-[#E6B326]/30 via-white/40 to-[#FFD36A]/30
  translate-x-[-200%] group-hover:translate-x-[200%]
  transition-transform duration-[2.5s] ease-in-out rounded-full`}
></span>


                            {/* 💫 Thicker Border Glow */}
                            <span className="absolute inset-0 rounded-full border-[2.5px] border-[#FFD36A]/70 shadow-[0_0_25px_#FFD36A] animate-[pulseRing_2s_ease-in-out_infinite]"></span>

                            {/* 🌟 Outer Ambient Glow */}
                            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFD36A]/15 via-[#E6B326]/20 to-transparent blur-xl opacity-80"></span>

                            {/* 🎉 Text Content */}
                            <span className="relative z-10 tracking-wide drop-shadow-[0_0_6px_rgba(255,255,255,0.5)]">
                                🎉 Unlock Exclusive Stay Deals !
                            </span>

                            {/* 🌀 Keyframes for Soft Pulse */}
                            <style jsx>{` @keyframes pulseRing {
      0%, 100% {
        box-shadow: 0 0 20px rgba(230, 179, 38, 0.4);
      }
      50% {
        box-shadow: 0 0 45px rgba(230, 179, 38, 0.8);
      }
    }
  `}</style>
                        </motion.button>

                    )}
                </AnimatePresence>

                {/* 📞 Call Button (Always Visible) */}
                <motion.a
                    href="tel:+919365737060"
                    whileHover={{ scale: 1.25, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    className={`relative flex items-center justify-center cursor-pointer 
      ${showCTA ? "left-0" : "left-40"} 
      p-4 sm:p-5 rounded-full
      border-2 border-[#E6B326]
      brown-bg
      shadow-[0_0_25px_#E6B326,0_0_50px_#C9824A,0_0_75px_#8B3B0F]
      text-[#fff8e1]
      transition-all duration-500 ease-in-out`}
                    aria-label="Call Ghotul Homestays"
                >
                    {/* 🔄 Floating Icon Motion */}
                    <motion.div
                        animate={{
                            rotate: [0, -10, 10, -8, 8, 0],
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

                    {/* 💫 Inner Glow Layer */}
                    <span className="absolute inset-0 rounded-full bg-[#E6B326]/25 blur-xl"></span>

                    {/* 🌊 Neon Outer Pulse */}
                    <motion.span
                        className="absolute inset-0 rounded-full bg-[#E6B326]/20 blur-2xl"
                        animate={{
                            scale: [1, 1.4, 1],
                            opacity: [0.5, 0.1, 0.5],
                        }}
                        transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />

                    {/* ✨ Light Sweep Border Shine */}
                    {/* <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-[#FFD36A]/40 to-transparent blur-md animate-[neonSweep_3s_linear_infinite]"></span> */}

                    {/* 🌀 Keyframes for Border Sweep */}
                    {/* <style jsx>{`
      @keyframes neonSweep {
        0% {
          transform: translateX(-200%);
        }
        100% {
          transform: translateX(200%);
        }
      }
    `}</style> */}
                </motion.a>

                {openModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-6 overflow-y-auto">
                        <motion.div
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="relative bg-gradient-to-br from-[#fffaf3] to-white rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md p-4 sm:p-6 border border-[#8B3B0F]/20 overflow-hidden"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setOpenModal(false)}
                                className="absolute top-2 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
                                aria-label="Close callback form"
                            >
                                ✕
                            </button>

                            {/* Header */}
                            <div className="text-center mb-4 sm:mb-5 mt-2">
                                <h3 className="text-xl sm:text-2xl font-bold text-[#8B3B0F] mb-1">
                                    Get a <span className="text-[#d97706]">Callback</span>
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-600">
                                    We’ll get back to you within <span className="font-semibold">30 minutes</span>.
                                </p>
                            </div>

                            {/* Form */}
                            <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="flex flex-col text-xs sm:text-sm">
                                        <label className="mb-1 font-medium text-gray-700">Name</label>
                                        <input
                                            required
                                            value={form.name}
                                            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                                            placeholder="Full Name*"
                                            className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
                                        />
                                    </div>
                                    <div className="flex flex-col text-xs sm:text-sm">
                                        <label className="mb-1 font-medium text-gray-700">Phone</label>
                                        <input
                                            required
                                            value={form.phone}
                                            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                                            placeholder="Phone Number*"
                                            className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col text-xs sm:text-sm">
                                    <label className="font-medium text-gray-700">Message</label>
                                    <textarea
                                        value={form.message}
                                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                                        rows={3}
                                        placeholder="Message or query..."
                                        className="w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
                                    />
                                </div>

                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    whileHover={{ scale: 1.03 }}
                                    type="submit"
                                    disabled={submitted}
                                    className="flex-1 bg-[#8B3B0F] hover:bg-[#a45a23] text-white py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-all shadow-md hover:shadow-lg"
                                >
                                    {submitted ? "Sending..." : "Request Callback"}
                                </motion.button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </div>

        </>
    );
}
