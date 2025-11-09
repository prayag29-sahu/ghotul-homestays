// // "use client";

// // import Link from "next/link";
// // import { usePathname } from "next/navigation";
// // import { FaSearch, FaHome, FaBed } from "react-icons/fa";

// // export default function BottomNav() {
// //     const pathname = usePathname();

// //     return (
// //         <div className="md:hidden fixed h-[70px] bottom-0 left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)] z-50">
// //             <div className="grid grid-cols-3 divide-x divide-gray-200">
// //                 {/* Search */}
// //                 <button
// //                     aria-label="Search"
// //                     className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
// //                     onClick={() => alert("Search feature coming soon!")}
// //                 >
// //                     <FaSearch className="h-6 w-6 mb-1 text-[#8B3B0F]" />
// //                     <span className="text-xs font-medium">Search</span>
// //                 </button>

// //                 {/* Book Now */}
// //                 <button
// //                     aria-label="Book a stay"
// //                     className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
// //                     onClick={() => alert("Booking feature coming soon!")}
// //                 >
// //                     <FaBed className="h-6 w-6 mb-1 text-[#8B3B0F]" />
// //                     <span className="text-xs font-medium">Book Now</span>
// //                 </button>

// //                 {/* Home */}
// //                 <Link
// //                     href="/"
// //                     aria-label="Home"
// //                     className={`flex flex-col items-center justify-center py-3 transition ${pathname === "/"
// //                         ? "text-[#8B3B0F] font-semibold"
// //                         : "text-gray-600 hover:text-[#8B3B0F]"
// //                         }`}
// //                 >
// //                     <FaHome className="h-6 w-6 mb-1" />
// //                     <span className="text-xs font-medium">Home</span>
// //                 </Link>
// //             </div>
// //         </div>
// //     );
// // }



// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { FaSearch, FaHome, FaBed } from "react-icons/fa";
// import { XMarkIcon } from "@heroicons/react/24/solid";

// export default function BottomNav() {
//   const pathname = usePathname();
//   const router = useRouter();

//   const [searchOpen, setSearchOpen] = useState(false);
//   const [query, setQuery] = useState("");

//   const suggestions = [
//     { name: "Rooms", path: "/Rooms" },
//     { name: "Events", path: "/Eventss" },
//     { name: "Traditions", path: "/Traditions" },
//     { name: "Destinations", path: "/Blogs" },
//     { name: "Blogs", path: "/Blogs" },
//     { name: "Contact", path: "/Contact" },
//   ];

//   const handleSearch = () => {
//     const match = suggestions.find((item) =>
//       item.name.toLowerCase().includes(query.toLowerCase())
//     );
//     if (match) {
//       router.push(match.path);
//       setQuery("");
//       setSearchOpen(false);
//     }
//   };

//   return (
//     <>
//       {/* 🌐 Bottom Navigation Bar */}
//       <div className="md:hidden fixed h-[70px] bottom-0 left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)] z-50">
//         <div className="grid grid-cols-3 divide-x divide-gray-200">
//           {/* 🔍 Search Button */}
//           <button
//             aria-label="Search"
//             className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
//             onClick={() => setSearchOpen(true)}
//           >
//             <FaSearch className="h-6 w-6 mb-1 text-[#8B3B0F]" />
//             <span className="text-xs font-medium">Search</span>
//           </button>

//           {/* 🏨 Book Now */}
//           <button
//             aria-label="Book a stay"
//             className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
//             onClick={() => alert("Booking feature coming soon!")}
//           >
//             <FaBed className="h-6 w-6 mb-1 text-[#8B3B0F]" />
//             <span className="text-xs font-medium">Book Now</span>
//           </button>

//           {/* 🏠 Home */}
//           <Link
//             href="/"
//             aria-label="Home"
//             className={`flex flex-col items-center justify-center py-3 transition ${
//               pathname === "/"
//                 ? "text-[#8B3B0F] font-semibold"
//                 : "text-gray-600 hover:text-[#8B3B0F]"
//             }`}
//           >
//             <FaHome className="h-6 w-6 mb-1" />
//             <span className="text-xs font-medium">Home</span>
//           </Link>
//         </div>
//       </div>

//       {/* 🔎 Floating Search Bar (opens on click) */}
//       {searchOpen && (
//         <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-xl shadow-lg p-4 z-[60] transition-all duration-300">
//           {/* ❌ Close button */}
//           <button
//             onClick={() => {
//               setSearchOpen(false);
//               setQuery("");
//             }}
//             className="absolute -top-3 -right-3 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700"
//           >
//             <XMarkIcon className="h-4 w-4" />
//           </button>

//           {/* ✏️ Input Field */}
//           <div className="relative w-full">
//             <input
//               type="text"
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               placeholder="Search here..."
//               className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#8B3B0F]"
//               onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//             />
//             <button
//               onClick={handleSearch}
//               className="absolute right-2 top-1/2 transform -translate-y-1/2 brown-bg text-white hover:bg-[#8B3B0F]/90 p-2 rounded-full shadow-md transition hover:scale-110"
//               aria-label="Search"
//             >
//               <FaSearch className="h-4 w-4" />
//             </button>
//           </div>

//           {/* 💡 Suggestions */}
//           <ul className="mt-3 space-y-2">
//             {suggestions
//               .filter((item) =>
//                 item.name.toLowerCase().includes(query.toLowerCase())
//               )
//               .map((item, index) => (
//                 <li
//                   key={index}
//                   onClick={() => {
//                     router.push(item.path);
//                     setSearchOpen(false);
//                     setQuery("");
//                   }}
//                   className="px-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
//                 >
//                   {item.name}
//                 </li>
//               ))}
//           </ul>
//         </div>
//       )}
//     </>
//   );
// }





"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaSearch, FaHome, FaBed } from "react-icons/fa";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { IoMdClose } from "react-icons/io";
import AvailabilityCalendar from "../Pages/AvailabilityCalander"; // ✅ Make sure this path is correct

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showDatepicker, setShowDatepicker] = useState(false); // ✅ for modal

  const suggestions = [
    { name: "Rooms", path: "/Rooms" },
    { name: "Events", path: "/Eventss" },
    { name: "Traditions", path: "/Traditions" },
    { name: "Destinations", path: "/Blogs" },
    { name: "Blogs", path: "/Blogs" },
    { name: "Contact", path: "/Contact" },
  ];

  const handleSearch = () => {
    const match = suggestions.find((item) =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
    if (match) {
      router.push(match.path);
      setQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* 🌐 Bottom Navigation Bar */}
      <div className="md:hidden fixed h-[70px] bottom-0 left-0 w-full bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)] z-50">
        <div className="grid grid-cols-3 divide-x divide-gray-200">
          {/* 🔍 Search */}
          <button
            aria-label="Search"
            className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
            onClick={() => setSearchOpen(true)}
          >
            <FaSearch className="h-6 w-6 mb-1 text-[#8B3B0F]" />
            <span className="text-xs font-medium">Search</span>
          </button>

          {/* 🏨 Book Now */}
          <button
            aria-label="Book a stay"
            onClick={() => setShowDatepicker(true)} // ✅ Opens datepicker modal
            className="flex flex-col items-center justify-center py-3 text-gray-600 hover:text-[#8B3B0F] transition"
          >
            <FaBed className="h-6 w-6 mb-1 text-[#8B3B0F]" />
            <span className="text-xs font-medium">Book Now</span>
          </button>

          {/* 🏠 Home */}
          <Link
            href="/"
            aria-label="Home"
            className={`flex flex-col items-center justify-center py-3 transition ${
              pathname === "/"
                ? "text-[#8B3B0F] font-semibold"
                : "text-gray-600 hover:text-[#8B3B0F]"
            }`}
          >
            <FaHome className="h-6 w-6 mb-1" />
            <span className="text-xs font-medium">Home</span>
          </Link>
        </div>
      </div>

      {/* 🔎 Floating Search Bar */}
      {searchOpen && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-xl shadow-lg p-4 z-[60] transition-all duration-300">
          <button
            onClick={() => {
              setSearchOpen(false);
              setQuery("");
            }}
            className="absolute -top-3 -right-3 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>

          <div className="relative w-full">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search here..."
              className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#8B3B0F]"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 brown-bg text-white hover:bg-[#8B3B0F]/90 p-2 rounded-full shadow-md transition hover:scale-110"
              aria-label="Search"
            >
              <FaSearch className="h-4 w-4" />
            </button>
          </div>

          <ul className="mt-3 space-y-2">
            {suggestions
              .filter((item) =>
                item.name.toLowerCase().includes(query.toLowerCase())
              )
              .map((item, index) => (
                <li
                  key={index}
                  onClick={() => {
                    router.push(item.path);
                    setSearchOpen(false);
                    setQuery("");
                  }}
                  className="px-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
                >
                  {item.name}
                </li>
              ))}
          </ul>
        </div>
      )}

      {/* 🗓️ Date Picker / Room Availability Calendar Modal */}
      {showDatepicker && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[70] p-4">
          <div className="bg-[#F4E9D9] rounded-2xl p-6 w-full max-w-6xl relative shadow-xl">
            <button
              aria-label="close availability calendar"
              onClick={() => setShowDatepicker(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
            >
              <IoMdClose />
            </button>

            <h2 className="text-2xl font-bold text-[#8B3B0F] mb-6 text-center">
              Room Availability Calendar
            </h2>

            <div className="max-h-[70vh] overflow-y-auto">
              <AvailabilityCalendar
                onBookingComplete={() => setShowDatepicker(false)} user={null}              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}










// "use client";
// import { useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { FaWhatsapp, FaPhoneAlt, FaQuestionCircle } from "react-icons/fa";



// export default function BottomNav() {

//   const [showEnquiry, setShowEnquiry] = useState(false);

//   // inside BottomNav component (same place where popup exists)

//   const [formStatus, setFormStatus] = useState({ text: "", type: "" });
//   const formRef = useRef<HTMLFormElement>(null);

//   const handleEnquirySubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setFormStatus({ text: "", type: "" });

//     const result = await sendEmailService(formRef.current);
//     setFormStatus(result);

//     if (result.type === "success" && formRef.current) {
//       formRef.current.reset();
//       setTimeout(() => setShowEnquiry(false), 1300); // auto close popup after success
//     }
//   };

//   return (
//     <>
//       {/* 🌟 Bottom Sticky Contact Bar */}
//       <div className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-[100%] sm:w-[450px] bg-white shadow-xl flex items-center justify-between px-4 py-2 animate-slideUp border border-[#4b0082]/30">

//         {/* Enquire Now Button */}
//         <motion.button
//           whileHover={{ scale: 1.15, rotate: 3 }}
//           whileTap={{ scale: 0.95 }}
//           onClick={() => setShowEnquiry(true)}
//           className="flex items-center gap-2 bg-white text-[#4b0082] px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all font-semibold text-sm sm:text-base"
//         >
//           <FaQuestionCircle className="text-[1.2rem]" />
//           <span>Enquire Now</span>
//         </motion.button>

//         <AnimatePresence>
//           {showEnquiry && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black/60 flex justify-center items-center z-[60] p-4"
//             >
//               <motion.div
//                 initial={{ scale: 0.8, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.8, opacity: 0 }}
//                 transition={{ type: "spring", stiffness: 200, damping: 18 }}
//                 className="bg-white rounded-xl bottom-85 p-6 w-full max-w-md relative shadow-2xl"
//               >
//                 {/* Close Button */}
//                 <button
//                   onClick={() => setShowEnquiry(false)}
//                   className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
//                 >
//                   ✕
//                 </button>

//                 {/* Title */}
//                 <h2 className="text-2xl font-bold mb-5 text-gray-900 text-center">
//                   Enquire <span className="text-[#e6007e]">Now</span>
//                 </h2>

//                 {/* Form */}
//                 <form ref={formRef} onSubmit={handleEnquirySubmit} className="space-y-3">

//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Enter Your First Name*"
//                     className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#e6007e] outline-none"
//                     required
//                   />

//                   <div className="flex border border-gray-300 rounded-md overflow-hidden">
//                     <span className="px-3 py-2 bg-gray-100 text-gray-700 text-sm">+91</span>
//                     <input
//                       type="tel"
//                       name="contact"
//                       placeholder="Mobile number*"
//                       className="flex-1 px-3 py-2 outline-none text-sm"
//                       required
//                     />
//                   </div>

//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="Email*"
//                     className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-[#e6007e] outline-none"
//                     required
//                   />

//                   <textarea
//                     name="message"
//                     rows={4}
//                     placeholder="Your Message..."
//                     className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none"
//                     required
//                   ></textarea>

//                   {/* Submit Button */}
//                   <button
//                     type="submit"
//                     className="w-full bg-[#e6007e] text-white py-2 rounded-md font-semibold hover:bg-[#c6006c] transition-all"
//                   >
//                     Submit
//                   </button>

//                   {/* Status */}
//                   {formStatus.text && (
//                     <p
//                       className={`text-center font-semibold mt-2 ${formStatus.type === "success" ? "text-green-600" : "text-red-600"
//                         }`}
//                     >
//                       {formStatus.text}
//                     </p>
//                   )}
//                 </form>

//                 {/* WhatsApp Footer */}
//                 <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-700">
//                   <FaWhatsapp className="text-[#25D366]" />
//                   <span>
//                     Want to chat with us?{" "}
//                     <a
//                       href="https://wa.me/919365737060"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="text-[#25D366] font-semibold hover:underline"
//                     >
//                       WhatsApp now
//                     </a>
//                   </span>
//                 </div>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>




//         {/* <motion.div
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
//         <motion.a
//           href="tel:+919365737060"
//           whileHover={{ scale: 1.2, rotate: 10 }}
//           transition={{ type: "spring", stiffness: 300 }}
//           className="relative bg-white p-4 rounded-full border-[3px] border-[#4b0082] shadow-xl text-[#4b0082] flex items-center justify-center cursor-pointer"
//           aria-label="Call Ghotul Homestays"
//         >
//           {/* 🔁 Vibrating Motion Animation */}
//           <motion.div
//             animate={{
//               rotate: [0, -10, 10, -8, 8, 0],
//               y: [0, -2, 0, 2, 0],
//             }}
//             transition={{
//               duration: 1.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           >
//             <FaPhoneAlt className="text-2xl" />
//           </motion.div>

//           {/* 💫 Glowing Pulse Ring */}
//           <span className="absolute inset-0 rounded-full border-[3px] border-[#4b0082]/40 animate-ping pointer-events-none"></span>
//         </motion.a>

//         {/* WhatsApp Button */}
//         <motion.a
//           href="https://wa.me/919365737060"
//           target="_blank"
//           rel="noopener noreferrer"
//           whileHover={{ scale: 1.15, rotate: -3 }}
//           whileTap={{ scale: 0.95 }}
//           className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all font-semibold text-sm sm:text-base"
//         >
//           <FaWhatsapp className="text-[1.2rem]" />
//           <span>WhatsApp</span>
//         </motion.a>
//       </div>
//     </>
//   );
// }


// async function sendEmailService(form: HTMLFormElement | null) {
//   if (!form) return { text: "Form not found!", type: "error" };

//   const formData = new FormData(form);
//   const payload = Object.fromEntries(formData.entries());

//   try {
//     const res = await fetch("/api/sendContactEmail", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload),
//     });

//     if (!res.ok) return { text: "Server Error. Try Later", type: "error" };

//     const data = await res.json();
//     return data;
//   } catch (error) {
//     return { text: "Network Error", type: "error" };
//   }
// }
