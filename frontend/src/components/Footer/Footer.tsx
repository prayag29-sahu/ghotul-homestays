
// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React from "react";
// import Link from "next/link";
// import { FaFacebookF, FaTwitter, FaGoogle, FaInstagram } from "react-icons/fa";


// const Footer: React.FC = () => {
//   return (
//     <footer className="bg-[#151414] pb-16 text-gray-300 relative">
//       <div className="max-w-[1540px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
//         {/* Logo & Contact */}
//         <div>
//           <img
//             src="/Images/ghotul-logo.png"
//             alt="Ghotul Logo"
//             loading="lazy"
//             width={50}
//             height={50}
//             className="mb-4"
//           />
//           <address className="not-italic text-gray-400 text-sm mb-6 space-y-2">
//             <p>
//               <span className="text-white font-semibold">
//                 Ghotul Backpackers Hostel
//               </span>
//             </p>
//             <p>Ganeshguri, Zoo Road, Guwahati - 781005, Assam, India</p>
//             <p>
//               <a href="tel:9365737060" className="hover:text-yellow-600">
//                 9365737060
//               </a>
//             </p>
//             <p>
//               Instagram:{" "}
//               <a
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 href="https://instagram.com/ghotulstays"
//                 className="hover:text-yellow-600"
//               >
//                 @ghotulstays
//               </a>
//             </p>
//             <p>
//               <a
//                 href="mailto:ghotulind@gmail.com"
//                 className="hover:text-yellow-600"
//               >
//                 ghotulind@gmail.com
//               </a>
//             </p>
//             <p>
//               <a
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 href="https://maps.app.goo.gl/pNPDa8DojKjz1EZm6?g_st=aw"
//                 className="hover:text-yellow-600"
//               >
//                 View on Google Maps
//               </a>
//             </p>
//             <p>Front Desk Hours: 9:00 AM - 10:00 PM</p>
//           </address>

//           {/* Social Icons */}
//           <div className="flex space-x-4 mt-4">
//             <a
//               href="#"
//               className="bg-[#3B5998] p-2 rounded-full text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
//             >
//               <FaFacebookF />
//             </a>
//             <a
//               href="#"
//               className="bg-[#55ACEE] p-2 rounded-full text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
//             >
//               <FaTwitter />
//             </a>
//             <a
//               href="#"
//               className="bg-[#DD4B39] p-2 rounded-full text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
//             >
//               <FaGoogle />
//             </a>
//             <a
//               href="https://instagram.com/ghotulstays"
//               className="bg-[#C13584] p-2 rounded-full text-white flex items-center justify-center hover:scale-110 transition-transform duration-300"
//             >
//               <FaInstagram />
//             </a>
//           </div>

//           <p className="mt-4 text-gray-400 text-sm">
//             Check-in: 1:00 PM | Check-out: 11:00 AM
//           </p>
//         </div>

//         {/* Useful Links */}
//         <div>
//           <h3 className="text-white font-semibold text-xl mb-6 relative after:block after:w-12 after:h-[2px] after:bg-[#A34717] after:mt-2">
//             Useful Links
//           </h3>
//           <ul className="grid grid-cols-2 gap-3 text-sm">
//             <li>
//               <Link href="/">Home</Link>
//             </li>
//             <li>
//               <Link href="/Traditions">Ghotul Tradition</Link>
//             </li>
//             <li>
//               <Link href="/rooms">Rooms</Link>
//             </li>
//             <li>
//               <Link href="/blogs">Blogs</Link>
//             </li>
//             <li>
//               <Link href="/Eventss">Events</Link>
//             </li>
//             <li>
//               <Link href="/Destinations">Destinations</Link>
//             </li>
//             <li>
//               <Link href="/Contact">Contact Us</Link>
//             </li>
//             <li>
//               <Link href="/Review">Ratings</Link>
//             </li>
//             <li>
//               <Link href="/About">About Us</Link>
//             </li>
//             <li>
//               <Link href="/blog">Blog</Link>
//             </li>
//             <li>
//               <Link href="/FAQ">FAQ</Link>
//             </li>
//           </ul>
//         </div>

//         {/* Subscribe & Policies */}
//         <div className="space-y-6">
//           <div>
//             <h3 className="text-white font-semibold text-xl mb-4 relative after:block after:w-12 after:h-[2px] after:bg-[#A34717] after:mt-2">
//               Join Us
//             </h3>
//             <p className="text-sm text-gray-400 mb-2">
//               Do not miss to subscribe to our new feeds. Kindly fill the form
//               below.
//             </p>
//             <form className="flex w-full max-w-md mx-auto">
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 required
//                 className="flex-1 px-4 py-3 bg-[#2E2E2E] text-white text-sm rounded-l focus:outline-none"
//               />
//               <button
//                 type="submit"
//                 className="bg-[#A34717] px-4 flex items-center justify-center rounded-r hover:bg-[#8d3b13] transition"
//               >
//                 <svg
//                   stroke="currentColor"
//                   fill="currentColor"
//                   strokeWidth="0"
//                   viewBox="0 0 448 512"
//                   className="text-white text-xl -rotate-6"
//                   height="1em"
//                   width="1em"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path d="M446.7 98.61-67.6 318.8 ..."></path>
//                 </svg>
//               </button>
//             </form>
//           </div>

//           {/* Policies */}
//           <details className="text-gray-400 text-sm">
//             <summary className="cursor-pointer text-white font-semibold">
//               Terms & Conditions
//             </summary>
//             <ul className="mt-2 space-y-1 list-disc list-inside">
//               <li>Valid government ID is mandatory for all guests at check-in.</li>
//               <li>Full payment to be made at check-in unless prepaid.</li>
//               <li>Smoking is permitted only in designated smoking zones.</li>
//               <li>Visitors allowed only in café area or smoking zone.</li>
//               <li>
//                 Ghotul reserves the right to admission and cancellation in case
//                 of violations.
//               </li>
//             </ul>
//             <Link
//               href="https://www.termsfeed.com/live/54c7cb64-3d26-472d-975c-0d086b72e19d"
//               target="_blank"
//               className="text-yellow-600 hover:text-yellow-500 transition-colors"
//             >
//               Click
//             </Link>
//           </details>

//           <details className="text-gray-400 text-sm">
//             <summary className="cursor-pointer text-white font-semibold">
//               Cancellation Policy
//             </summary>
//             <ul className="mt-2 space-y-1 list-disc list-inside">
//               <li>Free cancellations up to 48 hours before check-in.</li>
//               <li>Within 48 hours: 1st night charged.</li>
//               <li>No-show: Full booking amount charged.</li>
//               <li>Early check-out: No refund.</li>
//               <li>
//                 Group bookings (5+ guests): Free cancellation up to 7 days
//                 before check-in, else 1 night per guest charged.
//               </li>
//             </ul>
//           </details>

//           <details className="text-gray-400 text-sm">
//             <summary className="cursor-pointer text-white font-semibold">
//               Privacy Policy
//             </summary>
//             <p className="mt-2">
//               Your privacy matters to us. We collect only necessary information
//               for bookings and legal verification. Data is never shared with
//               third parties except as required by law. For queries, write to{" "}
//               <a
//                 href="mailto:ghotulind@gmail.com"
//                 className="hover:text-white"
//               >
//                 ghotulind@gmail.com
//               </a>
//               <br />
//               <Link
//                 href="https://www.termsfeed.com/live/4af7cfce-fc81-4246-b39f-2ee32bd1e9ce"
//                 target="_blank"
//                 className="text-yellow-600 hover:text-yellow-500 transition-colors"
//               >
//                 Click
//               </Link>
//             </p>
//           </details>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="bg-[#202020] py-6">
//         <div className="max-w-[1540px] mx-auto flex flex-col md:flex-row justify-between items-center px-6 text-sm text-gray-200">
//           <p className="text-center md:text-left">
//             &copy; 2025 Ghotul Backpackers Hostel & Hangout Space | Guwahati,
//             Assam | Designed with{" "}
//             <Link
//               href="https://www.termsfeed.com/live/54c7cb64-3d26-472d-975c-0d086b72e19d"
//               target="_blank"
//               className="hover:text-yellow-500 ml-1 transition-colors"
//             >
//               Terms & Conditions
//             </Link>{" "}
//             |{" "}
//             <Link
//               href="https://www.termsfeed.com/live/4af7cfce-fc81-4246-b39f-2ee32bd1e9ce"
//               target="_blank"
//               className="hover:text-yellow-500 ml-1 transition-colors"
//             >
//               Privacy Policy
//             </Link>
//           </p>

//           <ul className="flex space-x-6 mt-4 md:mt-0 justify-center md:justify-start">
//             <li>
//               <Link href="/" className="hover:text-yellow-500">
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link href="/Contact" className="hover:text-yellow-500">
//                 Contact
//               </Link>
//             </li>
//             <li>
//               <Link href="/Traditions" className="hover:text-yellow-500">
//                 About
//               </Link>
//             </li>
//           </ul>
//         </div>
//       </div>

//       {/* Scroll to top button */}
//       <button
//         className="fixed bottom-6 right-6 z-50 w-10 h-10 brown-bg text-white rounded-full flex items-center justify-center shadow-lg hover:bg-yellow-700 hover:scale-110 transition-all duration-300"
//         aria-label="Scroll to top"
//         onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//       >
//         ↑
//       </button>
//     </footer>
//   );
// };

// export default Footer;








// 1st working version without optimized

// "use client";
// import React, { useEffect, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaTelegramPlane,
//   FaWhatsapp,
// } from "react-icons/fa";

// export default function Footer() {
//   // 📩 Email Subscription Logic
//   const [email, setEmail] = useState("");
//   const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!email) return;

//     setStatus("sending");

//     try {
//       const res = await fetch("/api/notifyOwner", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email }),
//       });

//       const data = await res.json();
//       if (data.success) {
//         setStatus("success");
//         setEmail("");
//       } else {
//         setStatus("error");
//       }
//     } catch {
//       setStatus("error");
//     }
//   };

//   const [showButton, setShowButton] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollTop = window.scrollY;
//       const docHeight = document.documentElement.scrollHeight - window.innerHeight;
//       const scrollPercent = (scrollTop / docHeight) * 100;

//       // ✅ Show button when scrolled more than 50%
//       setShowButton(scrollPercent > 10);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <footer className="bg-[#151414] pb-16 text-gray-300">
//       {/* Contact / Info Section */}
//       <div className="max-w-[1540px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
//         {/* Address & Socials */}
//         <div>
//           <Image
//             src="/Images/ghotul-logo.png"
//             alt="Ghotul Logo"
//             width={50}
//             height={50}
//             className="mb-4"
//           />
//           <address className="not-italic text-gray-400 text-sm mb-6 space-y-2">
//             <p>
//               <span className="text-white font-semibold">
//                 Ghotul Backpackers Hostel
//               </span>
//             </p>
//             <p>House Number 6A, Alokpur Path, Sundarpur, Guwahati,<br />Assam 781005</p>
//             <p>
//               📞
//               9365737060

//             </p>
//             <p>
//               ✉️
//               ghotulind@gmail.com

//             </p>
//             <p>
//               📸 Instagram:{" "}
//               <Link
//                 href="https://instagram.com/ghotulstays"
//                 target="_blank"
//                 className="hover:brown-text"
//               >
//                 @ghotulstays
//               </Link>
//             </p>
//             <p>
//               📍{" "}
//               <Link
//                 href="https://maps.app.goo.gl/pNPDa8DojKjz1EZm6?g_st=aw"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:brown-text"
//               >
//                 View on Google Maps
//               </Link>

//             </p>
//             <p>🕐 Check-in: 1:00 PM | 🕛 Check-out: 11:00 AM</p>
//             <p>👩‍💼 Front Desk Hours: 9:00 AM – 10:00 PM</p>
//           </address>
//           <div className="flex space-x-4 mt-4">
//             {/* <Link
//               href="https://www.facebook.com/share/1az82PR2Dx/ "
//               className="bg-[#3B5998] p-2 rounded-full text-white flex items-center justify-center"
//             >
//               <FaFacebookF />
//             </Link>

//             <Link
//               href="https://wa.me/919365737060"
//               className="bg-[#25D366] p-2 rounded-full text-white flex items-center justify-center"
//             >
//               <FaWhatsapp />
//             </Link>
//             <Link
//               href="https://instagram.com/ghotulstays"
//               className="bg-[#C13584] p-2 rounded-full text-white flex items-center justify-center"
//             >
//               <FaInstagram />
//             </Link> */}
//             <a
//               href="https://www.facebook.com/share/1az82PR2Dx/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="bg-[#3B5998] p-2 rounded-full text-white flex items-center justify-center"
//             >
//               <FaFacebookF />
//             </a>

//             <a
//               href="https://wa.me/919365737060"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="bg-[#25D366] p-2 rounded-full text-white flex items-center justify-center"
//             >
//               <FaWhatsapp />
//             </a>

//             <a
//               href="https://instagram.com/ghotulstays"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="bg-[#C13584] p-2 rounded-full text-white flex items-center justify-center"
//             >
//               <FaInstagram />
//             </a>

//           </div>
//         </div>

//         {/* Useful Links */}
//         <div>
//           <h3 className="text-white font-semibold text-xl mb-6 relative after:content-[''] after:block after:w-12 after:h-[2px] after:bg-[#A34717] after:mt-2">
//             Useful Links
//           </h3>
//           <ul className="grid grid-cols-2 gap-3 text-sm hover">
//             <li>
//               <Link href="/">Home</Link>
//             </li>
//             <li>
//               <Link href="/Traditions">Ghotul Tradition</Link>
//             </li>
//             <li>
//               <Link href="/rooms">Rooms</Link>
//             </li>
//             <li>
//               <Link href="/blogs">Blogs</Link>
//             </li>
//             {/* <li>
//               <Link href="/Eventss">Events</Link>
//             </li> */}
//             <Link
//               href="/Destinations"


//             >
//               Destinations
//             </Link>
//             <Link
//               href="/Contact"


//             >
//               Contact Us
//             </Link>
//             <Link
//               href="/Review"


//             >
//               Ratings
//             </Link>
//             <Link
//               href="/Traditions"


//             >
//               About Us
//             </Link>


//             <Link
//               href="/FAQ"


//             >
//               FAQ
//             </Link>
//           </ul>
//         </div>

//         {/* Policies & Subscription */}
//         <div className="space-y-6">
//           {/* Subscribe */}
//           <div>
//             <h3 className="text-white font-semibold text-xl mb-4 relative after:content-[''] after:block after:w-12 after:h-[2px] after:bg-[#A34717] after:mt-2">
//               Join Us
//             </h3>
//             <p className="text-sm text-gray-400 mb-2">
//               Do not miss to subscribe to our new feeds. Kindly fill the form below.
//             </p>

//             {/* ✅ Working Email Notify Form */}
//             {/* <form onSubmit={handleSubmit} className="flex w-full max-w-md mx-auto">
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 className="flex-1 px-4 py-3 bg-[#2E2E2E] text-white text-sm rounded-l focus:outline-none"
//               />
//               <button
//                 aria-label="Email send"
//                 type="submit"
//                 disabled={status === "sending"}
//                 className="bg-[#A34717] px-4 flex items-center justify-center rounded-r hover:bg-[#8d3b13] transition"
//               >
//                 <FaTelegramPlane className="text-white text-xl -rotate-6" />
//               </button>
//             </form> */}
//             <form
//               onSubmit={handleSubmit}
//               className="flex w-full max-w-md mx-auto"
//             >
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 className="flex-1 px-4 py-3 bg-[#2E2E2E] text-white text-sm rounded-l focus:outline-none"
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter") {
//                     e.preventDefault(); // optional, prevent default enter behavior
//                     handleSubmit(e as any);
//                   }
//                 }}
//               />
//               <button
//                 aria-label="Email send"
//                 type="submit"
//                 disabled={status === "sending"}
//                 className="bg-[#A34717] px-4 flex items-center justify-center rounded-r hover:bg-[#8d3b13] transition"
//               >
//                 <FaTelegramPlane className="text-white text-xl -rotate-6" />
//               </button>
//             </form>

//             {/* ✅ Status Messages */}
//             {status === "success" && (
//               <p className="text-green-400 text-sm mt-2 w-full text-center">
//                 Email sent to owner ✅
//               </p>
//             )}
//             {status === "error" && (
//               <p className="text-red-400 text-sm mt-2 w-full text-center">
//                 Failed to send email ❌
//               </p>
//             )}
//           </div>

//           {/* Terms & Policies */}
//           <details className="text-gray-400 text-sm">
//             <summary className="cursor-pointer text-white font-semibold">
//               Terms & Conditions
//             </summary>
//             <ul className="mt-2 space-y-1 list-disc list-inside">
//               <li>Valid government ID is mandatory for all guests at check-in.</li>
//               <li>Full payment to be made at check-in unless prepaid.</li>
//               <li>Smoking is permitted only in designated smoking zones.</li>
//               <li>Visitors allowed only in café area or smoking zone.</li>
//               <li>Ghotul reserves the right to admission and cancellation in case of violations.</li>
//             </ul>
//             <Link
//               href="/TermsConditions"
//               className="brown-text hover:text-brown-500 transition-colors duration-300"
//             >
//               click
//             </Link>

//           </details>

//           <details className="text-gray-400 text-sm">
//             <summary className="cursor-pointer text-white font-semibold">Cancellation Policy</summary>
//             <ul className="mt-2 space-y-1 list-disc list-inside">
//               <li>Free cancellations up to 48 hours before check-in.</li>
//               <li>Within 48 hours: 1st night charged.</li>
//               <li>No-show: Full booking amount charged.</li>
//               <li>Early check-out: No refund.</li>
//               <li>
//                 Group bookings (5+ guests): Free cancellation up to 7 days before check-in, else 1
//                 night per guest charged.
//               </li>
//             </ul>
//           </details>

//           <details className="text-gray-400 text-sm">
//             <summary className="cursor-pointer text-white font-semibold">Privacy Policy</summary>
//             <p className="mt-2">
//               Your privacy matters to us. We collect only necessary information for bookings and
//               legal verification. Data is never shared with third parties except as required by law.
//               For queries, write to ghotulind@gmail.com
//               <br />

//               <Link
//                 href="/privacyPolicy"
//                 className="brown-text hover:text-brown-500 transition-colors duration-300"
//               >
//                 click
//               </Link>
//             </p>
//           </details>
//         </div>
//       </div>

//       {/* Copyright */}
//       <div className="bg-[#202020] py-6">
//         <div className="max-w-[1540px] mx-auto flex flex-col md:flex-row justify-between items-center px-6 text-sm text-gray-200">
//           <p className="text-center md:text-left">
//             © 2025 Ghotul Backpackers Hostel  | Guwahati, Assam | Designed with ❤️ by
//             Team Ghotul | <span> </span>
//             <Link
//               href="/TermsConditions"
//               className="hover:text-brown-500 transition-colors duration-300"
//             >
//               Terms & Conditions
//             </Link>
//             <span> </span>  | <span> </span>
//             <Link
//               href="/privacyPolicy"
//               className="hover:text-brown-500 transition-colors duration-300"
//             >
//               Privacy Policy
//             </Link>
//           </p>

//           <ul className="flex space-x-6 mt-4 md:mt-0 justify-center md:justify-start">
//             <li>
//               <Link href="/" className="hover:brown-text">
//                 Home
//               </Link>
//             </li>
//             <li>
//               <Link href="/Contact" className="hover:brown-text">
//                 Contact
//               </Link>
//             </li>
//             <li>
//               <Link href="/Traditions" className="hover:brown-text">
//                 About
//               </Link>
//             </li>
//           </ul>
//         </div>
//       </div>


//       {/* Scroll to top button */}
//       {showButton && (
//         <button
//           className="fixed bottom-20 sm:bottom-10 right-4 z-50 w-10 h-10 
//                      bg-[#8B3B0F] text-white rounded-full flex items-center justify-center
//                      shadow-lg hover:bg-[#C9824A] hover:scale-110 
//                      transition-all duration-300 ease-in-out backdrop-blur-sm"
//           aria-label="Scroll to top"
//           onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//         >
//           ↑
//         </button>
//       )}

//     </footer>
//   );
// }







"use client";

import React, { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  FaTelegramPlane,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEnvelope,
} from "react-icons/fa";
import { motion } from "framer-motion";

// 🌐 Lazy-load heavy social icons for faster initial render
const FaFacebookF = dynamic(() => import("react-icons/fa").then((mod) => mod.FaFacebookF), { ssr: false });
const FaInstagram = dynamic(() => import("react-icons/fa").then((mod) => mod.FaInstagram), { ssr: false });
const FaWhatsapp = dynamic(() => import("react-icons/fa").then((mod) => mod.FaWhatsapp), { ssr: false });

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [showButton, setShowButton] = useState(false);

  // 📩 Email form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/notifyOwner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setEmail("");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  // 🔼 Scroll-to-top visibility logic (optimized passive listener)
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setShowButton(scrollTop / docHeight > 0.1);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
      aria-label="Ghotul Hostel Footer"
      className="bg-[#1a1817] text-gray-300 min-h-[450px] pb-16 overflow-hidden"
    >
      <div className="max-w-[1540px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* 1️⃣ Address & Contact */}
        <div>

          <address className="not-italic text-sm text-gray-300 space-y-2 leading-relaxed">
            <p className="text-white font-semibold text-base">
              Ghotul Backpackers Hostel
            </p>
            <p className="flex items-start gap-2">
              <FaMapMarkerAlt className="text-[#E6B326] mt-[2px]" />
              House No. 6A, Alokpur Path, Sundarpur, Guwahati, Assam 781005
            </p>
            <p className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#E6B326]" />
              <a href="tel:+919365737060" className="hover:text-[#FFD36A] transition">
                +91 93657 37060
              </a>
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope className="text-[#E6B326]" />
              <a href="mailto:ghotulind@gmail.com" className="hover:text-[#FFD36A] transition">
                ghotulind@gmail.com
              </a>
            </p>
            <p>
              <span className="text-[#E6B326]">Instagram:</span>{" "}
              <Link
                href="https://instagram.com/ghotulstays"
                target="_blank"
                className="text-[#FFD36A] hover:underline"
              >
                @ghotulstays
              </Link>
            </p>
            <p>
              <Link
                href="https://maps.app.goo.gl/pNPDa8DojKjz1EZm6?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFD36A] hover:underline flex items-center gap-2"
              >
                <FaMapMarkerAlt className="text-[#FFD36A]" /> View on Google Maps
              </Link>
            </p>
            <p>
              🕐 <span className="font-semibold">Check-in:</span> 1:00 PM |{" "}
              <span className="font-semibold">Check-out:</span> 11:00 AM
            </p>
            <p className="font-semibold text-[#FFD36A]">
              👩‍💼 Front Desk: 9:00 AM – 10:00 PM
            </p>
          </address>

          {/* 🌐 Socials (lazy loaded icons) */}
          <Suspense fallback={<div className="h-8" />}>
            <div className="flex space-x-4 mt-5">
              {[
                {
                  href: "https://www.facebook.com/share/1az82PR2Dx/",
                  icon: <FaFacebookF />,
                  color: "#1877F2",
                },
                {
                  href: "https://wa.me/919365737060",
                  icon: <FaWhatsapp />,
                  color: "#25D366",
                },
                {
                  href: "https://instagram.com/ghotulstays",
                  icon: <FaInstagram />,
                  color: "#E1306C",
                },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15 }}
                  className="text-white p-2 rounded-full"
                  style={{
                    backgroundColor: social.color,
                    boxShadow: `0 0 12px ${social.color}50`,
                  }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </Suspense>
        </div>

        {/* 2️⃣ Useful Links */}
        <nav aria-label="Useful Links">
          <h3 className="text-white font-semibold text-xl mb-6 relative after:block after:w-12 after:h-[2px] after:bg-[#E6B326] after:mt-2">
            Useful Links
          </h3>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {[
              { name: "Home", href: "/" },
              { name: "Rooms", href: "/rooms" },
              { name: "Destinations", href: "/Destinations" },
              { name: "Blogs", href: "/blogs" },
              { name: "About Us", href: "/Traditions" },
              { name: "Contact Us", href: "/Contact" },
              { name: "Ratings", href: "/Review" },
              { name: "FAQ", href: "/FAQ" },
            ].map((link, i) => (
              <li key={i}>
                <Link
                  href={link.href}
                  className="text-gray-300 hover:text-[#FFD36A] transition duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 3️⃣ Subscription + Policies */}
        <div>
          <h3 className="text-white font-semibold text-xl mb-4 relative after:block after:w-12 after:h-[2px] after:bg-[#E6B326] after:mt-2">
            Join Us
          </h3>
          <p className="text-sm text-gray-400 mb-3">
            Subscribe to get exclusive updates and deals.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md mx-auto mb-3"
          >
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 bg-[#2E2E2E] text-white text-sm rounded-l focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              aria-label="Subscribe"
              className="bg-[#E6B326] px-4 rounded-r flex items-center justify-center text-[#141313] hover:bg-[#FFD36A] transition"
            >
              <FaTelegramPlane className="text-lg -rotate-6" />
            </button>
          </form>

          <div className="h-[20px] flex items-center justify-center">
            {status === "success" && (
              <p className="text-green-400 text-sm">Email sent ✅</p>
            )}
            {status === "error" && (
              <p className="text-red-400 text-sm">Failed ❌</p>
            )}
          </div>

          {/* Policies */}
          <details className="text-gray-400 text-sm mt-5">
            <summary className="cursor-pointer text-white font-semibold">
              Terms & Conditions
            </summary>
            <ul className="mt-2 list-disc list-inside space-y-1">
              <li>Valid government ID required for all guests.</li>
              <li>Full payment due at check-in unless prepaid.</li>
              <li>Smoking only in designated zones.</li>
              <li>Visitors allowed only in common areas.</li>
              <li>Right to admission reserved.</li>
            </ul>
          </details>

          <details className="text-gray-400 text-sm mt-3">
            <summary className="cursor-pointer text-white font-semibold">
              Cancellation Policy
            </summary>
            <ul className="mt-2 list-disc list-inside space-y-1">
              <li>Free cancellation up to 48 hrs before check-in.</li>
              <li>Within 48 hrs: 1 night charged.</li>
              <li>No-show: full booking charged.</li>
            </ul>
          </details>
        </div>
      </div>

      {/* 🧱 Footer Bottom */}
      <div className="bg-[#22201e] py-5 border-t border-[#E6B326]/10">
        <div className="max-w-[1540px] mx-auto flex flex-col md:flex-row justify-between items-center px-6 text-sm text-gray-300">
          <p className="text-center md:text-left mb-3 md:mb-0">
            © 2025{" "}
            <span className="text-[#FFD36A] font-semibold">
              Ghotul Backpackers Hostel
            </span>{" "}
            | Designed with ❤️ by Team Ghotul |{" "}
            <Link href="/TermsConditions" className="text-[#FFD36A] hover:underline">
              Terms
            </Link>{" "}
            &{" "}
            <Link href="/privacyPolicy" className="text-[#FFD36A] hover:underline">
              Privacy
            </Link>
          </p>

          <ul className="flex space-x-6">
            {["Home", "Contact", "About"].map((name, i) => (
              <li key={i}>
                <Link
                  href={
                    name === "Home"
                      ? "/"
                      : name === "Contact"
                        ? "/Contact"
                        : "/Traditions"
                  }
                  className="hover:text-[#FFD36A] transition"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 🔝 Scroll To Top */}
      {showButton && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-20 sm:bottom-10 right-4 z-50 w-10 h-10 
                     bg-[#E6B326] text-[#141313] rounded-full flex items-center justify-center
                     shadow-[0_0_20px_rgba(230,179,38,0.5)] hover:scale-110 
                     transition-all duration-300 ease-in-out"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </motion.button>
      )}
    </motion.footer>
  );
}
