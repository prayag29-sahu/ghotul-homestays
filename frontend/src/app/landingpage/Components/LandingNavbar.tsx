// /* eslint-disable @next/next/no-img-element */






// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//     ChevronDownIcon,
//     ChevronUpIcon,
//     Bars3Icon,
//     XMarkIcon,
// } from "@heroicons/react/24/solid";
// import { IoMdClose } from "react-icons/io";
// import { User } from "firebase/auth";
// import { signOut } from "firebase/auth";
// import { auth } from "@/firebase/client"; // adjust if your firebase client is elsewhere
// import { useRouter } from "next/navigation";
// import LoginPage from "../Pages/Login";
// import Popup from "./Popup";
// import AvailabilityCalendar from "../Pages/AvailabilityCalander";
// import { FaFacebookF, FaInstagram, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
// import { motion } from "framer-motion";

// interface NavbarProps {
//     user: User | null;
// }

// export default function Navbar({ user }: NavbarProps) {
//     const [scrolled, setScrolled] = useState(false);
//     const [moreOpen, setMoreOpen] = useState(false);
//     const [menuOpen, setMenuOpen] = useState(false);
//     const [showLogin, setShowLogin] = useState(false);
//     const [showDatepicker, setShowDatepicker] = useState(false);
//     const [open, setOpen] = useState(false);
//     const [popupMessage, setPopupMessage] = useState<string | null>(null);
//     const [popupType, setPopupType] = useState<"success" | "error">("success");
//     const [showUserMenu, setShowUserMenu] = useState(false);


//     const router = useRouter();

//     useEffect(() => {
//         const handleScroll = () => setScrolled(window.scrollY > 50);
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const handleLogout = async () => {
//         try {
//             await signOut(auth);
//             setPopupMessage("Logged out successfully");
//             setPopupType("success");
//             router.push("/");
//         } catch (err) {
//             console.error(err);
//             setPopupMessage("Logout failed");
//             setPopupType("error");
//         }
//     };
//     useEffect(() => {
//         if (user) {
//             const timer = setTimeout(() => setShowUserMenu(true), 5000);
//             return () => clearTimeout(timer);
//         } else {
//             setShowUserMenu(false);
//         }
//     }, [user]);


//     const firstLetter =
//         user?.displayName?.charAt(0).toUpperCase() ||
//         user?.email?.charAt(0).toUpperCase() ||
//         "";

//     return (
//         <>
//             <header
//                 className={`group fixed brown-bg top-0 w-full z-50 transition-all duration-300 ${scrolled
//                     ? "bg-white shadow-md border-b border-slate-100"
//                     : "bg-transparent hover:bg-[#fdf9f3] hover:brown-text hover:shadow-md hover:border-b hover:border-slate-100"
//                     }`}
//             >
//                 <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-10 transition-all duration-300">
//                     {/* Left: Logo */}
//                     <Link
//                         href="/"
//                         className="text-3xl font-extrabold tracking-wide flex items-center text-[#8B3B0F] drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]"
//                     >
//                         <span className="leading-none mr-0 text-[#8B3B0F]">G</span>
//                         <div className="relative w-[40px] h-[50px] flex items-start contrast-125">
//                             <div className="w-[8px] ml-2 h-[80%] bg-[#8B3B0F] rounded-[4px]" />
//                             <div className="absolute ml-4 top-[45%] left-0 w-[30px] h-[8px] bg-[#8B3B0F]" />
//                             <div className="absolute top-[33%] left-[17px] w-[8px] h-[5px] bg-[#8B3B0F] rounded-t-full z-10" />
//                         </div>
//                         <div className="w-[8px] mr-1 left-[19px] h-[30px] bg-[#8B3B0F] rounded-[4px]" />
//                         <span className="leading-none mr-1">O</span>
//                         <span className="leading-none mr-1">T</span>
//                         <span className="leading-none mr-1">U</span>
//                         <span className="leading-none mr-1">L</span>
//                     </Link>

//                     {/* Desktop Menu */}
//                     <ul
//                         className={`hidden md:flex items-center gap-8 uppercase transition-all duration-300 ${scrolled
//                             ? "text-lg brown-text"
//                             : "text-lg text-white group-hover:text-[#A34717]"
//                             }`}
//                     >
//                         {[
//                             { label: "Home", href: "/" },
//                             { label: "Ghotul Tradition", href: "/Traditions" },
//                             { label: "Rooms", href: "/rooms" },
//                             { label: "Blogs", href: "/blogs" },
//                         ].map((item) => (
//                             <li key={item.label}>
//                                 <Link
//                                     href={item.href}
//                                     className={`relative transition-all duration-200 text-white group-hover:text-[#8B3B0F] hover:text-[#8B3B0F] hover:after:w-full after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#8B3B0F] after:transition-all after:duration-200 ${scrolled
//                                         ? "text-lg brown-text"
//                                         : "text-lg text-white group-hover:text-[#A34717]"
//                                         }`}
//                                 >
//                                     {item.label}
//                                 </Link>
//                             </li>
//                         ))}
//                     </ul>

//                     {/* More Dropdown Toggle */}
//                     <li
//                         onMouseEnter={() => setMoreOpen(true)}
//                         className={`relative cursor-pointer hidden md:flex items-center text-lg gap-1 text-white hover:text-[#8B3B0F] ${scrolled
//                             ? "text-lg brown-text"
//                             : "text-lg text-white group-hover:text-[#A34717]"
//                             }`}
//                     >
//                         MORE {moreOpen ? <ChevronUpIcon className="h-4 w-4" /> : <ChevronDownIcon className="h-4 w-4" />}
//                     </li>

//                     {/* Hover Dropdown */}
//                     {moreOpen && (
//                         <div onMouseLeave={() => setMoreOpen(false)} className="absolute left-0 right-0 top-full bg-[#fdf9f3] shadow-md border-t border-gray-200 z-50 transition-all duration-300">
//                             <div className="flex flex-col md:flex-row p-6 gap-8">
//                                 <div className="hidden md:block w-[500px]">
//                                     <div
//                                         className="relative flex items-center justify-center h-[150px] sm:h-[200px] md:h-[250px] bg-cover bg-center rounded-lg overflow-hidden"
//                                         style={{ backgroundImage: `url('/Images/NavMain.png')` }}
//                                     >
//                                         <div className="absolute inset-0 bg-black/10" />
//                                     </div>
//                                 </div>

//                                 <div className="w-full md:w-1/2 grid grid-cols-2 sm:grid-cols-2 gap-10 ml-10">
//                                     {[
//                                         { href: "/Destinations", label: "Destinations" },
//                                         { href: "/Contact", label: "Contact Us" },
//                                         { href: "/Review", label: "Ratings" },
//                                         { href: "/FAQ", label: "FAQ" },
//                                     ].map((item) => (
//                                         <Link
//                                             key={item.label}
//                                             href={item.href}
//                                             onClick={() => setMoreOpen(false)}
//                                             className="relative text-xl uppercase rounded cursor-pointer block text-black transition-colors duration-300 hover:text-[#8B3B0F] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#8B3B0F] after:transition-all after:duration-300 hover:after:w-full"
//                                         >
//                                             {item.label}
//                                         </Link>
//                                     ))}
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {/* Right (Desktop) */}
//                     <div className={`hidden md:flex items-center gap-10 transition-all duration-300 ${scrolled ? "text-lg brown-text" : "text-lg text-white"}`}>
//                         {user && showUserMenu ? (
//                             <div className="relative inline-block text-left">
//                                 <button
//                                     aria-label="User menu"
//                                     onClick={() => setOpen((prev) => !prev)}
//                                     className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]"
//                                 >
//                                     {firstLetter}
//                                 </button>

//                                 {open && (
//                                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
//                                         <div className="py-1">
//                                             <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
//                                             <hr />
//                                             <Link href="/" className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Home</Link>

//                                             <button aria-label="Logout" onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold">
//                                                 Logout
//                                             </button>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <button aria-label="Login" onClick={() => setShowLogin(true)} className={`relative cursor-pointer flex items-center text-lg gap-1 text-white hover:text-[#8B3B0F] ${scrolled ? "text-lg brown-text" : "text-lg text-white group-hover:text-[#A34717]"}`}>
//                                 Login / Join
//                             </button>
//                         )}

//                         <button aria-label="Book a stay" onClick={() => setShowDatepicker(true)} className="rounded-lg brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md transition-transform duration-200 ease-in-out hover:scale-[1.05] hover:bg-[#8B3B0F]/90 hover:text-white">
//                             Book a Stay
//                         </button>
//                     </div>

//                     {/* Mobile Right */}
//                     <div className="flex md:hidden items-center gap-4">
//                         {/* {user ? (
//                             <div className="relative inline-block text-left">
//                                 <button aria-label="User menu" onClick={() => setOpen((prev) => !prev)} className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]">
//                                     {firstLetter}
//                                 </button>

//                                 {open && (
//                                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
//                                         <div className="py-1">
//                                             <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
//                                             <hr />
//                                             <Link href="/" onClick={() => setOpen(false)} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Home</Link>
//                                             <button aria-label="Logout" onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold">Logout</button>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <button aria-label="Login" onClick={() => setShowLogin(true)} className={`font-dm hover:text-[#8B3B0F] ${scrolled ? "text-brown-700" : "text-white"}`}>
//                                 Login / Join
//                             </button>
//                         )} */}

//                         {/* <a
//                             href="https://wa.me/919365737060"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="bg-[#25D366] p-2 rounded-full text-white flex items-center justify-center"
//                         >
//                             <FaWhatsapp />
//                         </a> */}
//                         {/* <div className="flex items-center gap-4">

//                             <motion.a
//                                 href="https://wa.me/919365737060"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 whileHover={{ scale: 1.2, rotate: -8 }}
//                                 whileTap={{ scale: 0.9 }}
//                                 animate={{
//                                     y: [0, -3, 0],
//                                     rotate: [0, 2, -2, 0],
//                                     scale: [1, 1.05, 1],
//                                 }}
//                                 transition={{
//                                     repeat: Infinity,
//                                     repeatType: "loop",
//                                     duration: 3,
//                                     ease: "easeInOut",
//                                 }}
//                                 className="
//           relative bg-[#25D366] p-3 rounded-full 
//           text-white flex items-center justify-center 
//           shadow-lg hover:shadow-[#25D366]/70 transition-all duration-300
//         "
//                                 aria-label="Chat on WhatsApp"
//                             >
//                                 <FaWhatsapp className="text-[1.2rem] sm:text-[1.4rem]" />

//                                 <span className="absolute inset-0 rounded-full animate-ping bg-[#25D366]/40 pointer-events-none" />
//                             </motion.a>


//                             <motion.a
//                                 href="tel:+919365737060"
//                                 whileHover={{ scale: 1.2, rotate: 10 }}
//                                 transition={{ type: "spring", stiffness: 300 }}
//                                 className="relative brown-bg p-4 rounded-full border-[3px] border-black shadow-xl text-[#4b0082] flex items-center justify-center cursor-pointer"
//                                 aria-label="Call Ghotul Homestays"
//                             >

//                                 <motion.div
//                                     animate={{
//                                         rotate: [0, -10, 10, -8, 8, 0],
//                                         y: [0, -2, 0, 2, 0],
//                                     }}
//                                     transition={{
//                                         duration: 1.5,
//                                         repeat: Infinity,
//                                         ease: "easeInOut",
//                                     }}
//                                 >
//                                     <FaPhoneAlt className="text-sm" />
//                                 </motion.div>


//                                 <span className="absolute inset-0 rounded-full border-[3px] border-[#4b0082]/40 animate-ping pointer-events-none"></span>
//                             </motion.a>
//                         </div> */}

//                         <button aria-label="open menu" onClick={() => setMenuOpen(!menuOpen)} className="text-3xl focus:outline-none">
//                             {menuOpen ? <XMarkIcon className="h-8 w-8 brown-text rounded-full bg-white" /> : <Bars3Icon className={`h-8 w-8 ${scrolled ? "text-gray-800" : "text-black"}`} />}
//                         </button>
//                     </div>
//                 </nav>
//             </header>

//             {/* Availability calendar modal */}
//             {showDatepicker && (
//                 <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
//                     <div className="light-brown-bg rounded-2xl p-6 w-full max-w-7xl  relative shadow-xl">
//                         <button aria-label="close availibility calander" onClick={() => setShowDatepicker(false)} className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl">
//                             <IoMdClose />
//                         </button>

//                         <h2 className="text-2xl font-bold brown-text mb-6 text-center">Room Availability Calendar</h2>

//                         <div className="max-h-[80vh] overflow-y-auto">
//                             {/* Replace with your actual component */}
//                             <AvailabilityCalendar onBookingComplete={() => setShowDatepicker(false)} user={user} />
//                             {/* <div className="p-6 text-center">Availability calendar component goes here.</div> */}
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* Popups */}
//             {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

//             {/* Login Modal */}
//             {showLogin && (
//                 <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//                     <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
//                         <button aria-label="close login popup" onClick={() => setShowLogin(false)} className="absolute top-2 right-2 text-gray-600 hover:text-black">✕</button>
//                         <LoginPage onLoginSuccess={() => setShowLogin(false)} />
//                     </div>
//                 </div>
//             )}

//             {/* Mobile Menu */}
//             {/* {menuOpen && (
//                 <div className="fixed top-0 left-0 w-3/4 max-w-xs h-full bg-white z-50 shadow-lg p-6 overflow-y-auto">
//                     <ul className="flex flex-col gap-6 text-lg uppercase text-gray-800">
//                         {[
//                             { label: "Home", href: "/" },
//                             { label: "Ghotul Tradition", href: "/Traditions" },
//                             { label: "Rooms", href: "/rooms" },
//                             { label: "Blogs", href: "/blogs" },
//                             { label: "Destinations", href: "/Destinations" },
//                             { label: "Contact Us", href: "/Contact" },
//                             { label: "Ratings", href: "/Review" },
//                             { label: "FAQ", href: "/FAQ" },
//                         ].map((item) => (
//                             <li key={item.label}>
//                                 <Link href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 px-3 rounded-lg hover:bg-[#8B3B0F]/10 hover:text-[#8B3B0F] transition-all duration-200">{item.label}</Link>
//                             </li>
//                         ))}
//                     </ul>

//                     <div className="mt-6">
//                         <button aria-label="Book a stay" onClick={() => { setMenuOpen(false); setShowDatepicker(true); }} className="block text-center w-full rounded-lg brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md hover:scale-[1.05] hover:bg-[#8B3B0F]/90 hover:text-white transition">Book a Stay</button>
//                     </div>
//                 </div>
//             )} */}
//             {menuOpen && (
//                 <div className="fixed top-0 left-0 w-[80%] max-w-xs h-full bg-white z-50 shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideIn">
//                     {/* --- Header Section --- */}
//                     <div className="p-6  border-b border-gray-200">
//                         <div className="flex justify-between items-center">
//                             <div className="flex items-center gap-3">
//                                 <div className="w-10 h-10 rounded-full bg-[#8B3B0F]/10 flex items-center justify-center text-[#8B3B0F] text-xl font-semibold">
//                                     👤
//                                 </div>
//                                 <div>
//                                     <h3 className="text-lg font-semibold text-gray-800">
//                                         Hi {user ? user.displayName || user.email?.split("@")[0] : "Guest"}
//                                     </h3>
//                                     {user ? (
//                                         <div className="relative inline-block text-left">
//                                             <button aria-label="User menu" onClick={() => setOpen((prev) => !prev)} className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]">
//                                                 {firstLetter}
//                                             </button>

//                                             {open && (
//                                                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
//                                                     <div className="py-1">
//                                                         <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
//                                                         <hr />
//                                                         <Link href="/" onClick={() => setOpen(false)} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Home</Link>
//                                                         <button aria-label="Logout" onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold">Logout</button>
//                                                     </div>
//                                                 </div>
//                                             )}
//                                         </div>
//                                     ) : (
//                                         <button aria-label="Login" onClick={() => {
//                                             setMenuOpen(false);
//                                             setShowLogin(true);
//                                         }} className={`text-sm bg-[#8B3B0F] text-white rounded-full px-3 py-1 mt-1 pt-1 pb-2 font-medium hover:bg-[#A34717] transition ${scrolled ? "text-brown-700" : "text-white"}`}>
//                                             Login / Join
//                                         </button>
//                                     )}
//                                 </div>
//                             </div>
//                             {/* <button
//                                 onClick={() => setMenuOpen(false)}
//                                 className="text-gray-500 hover:text-gray-700 text-xl"
//                             >
//                                 ✕
//                             </button> */}
//                         </div>
//                     </div>

//                     {/* --- Menu Sections --- */}
//                     <div className="flex-1 p-6 overflow-y-auto">
//                         {/* Our Offerings */}
//                         {/* <details className="group mb-4"> */}
//                         <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
//                             <div className="flex items-center gap-2">
//                                 🏠 <span>Our Offerings</span>
//                             </div>
//                             {/* <span className="group-open:rotate-180 transition-transform">⌄</span> */}
//                         </summary>
//                         <ul className="ml-6 mt-2 space-y-2 text-gray-600">
//                             <li><Link href="/">Home</Link></li>
//                             <li><Link href="/rooms">Rooms</Link></li>
//                             <li><Link href="/Traditions">Ghotul Traditions</Link></li>
//                             <li><Link href="/Destinations">Destinations</Link></li>
//                             <li><Link href="/blogs">Blogs</Link></li>
//                         </ul>
//                         {/* </details> */}

//                         {/* My Activities & Payments */}
//                         {/* <details className="group mb-4">
//                             <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
//                                 <div className="flex items-center gap-2">
//                                     💳 <span>My Activities & Payments</span>
//                                 </div>
//                                 <span className="group-open:rotate-180 transition-transform">⌄</span>
//                             </summary>
//                             <ul className="ml-6 mt-2 space-y-2 text-gray-600">
//                                 <li><Link href="/bookings">Bookings</Link></li>
//                                 <li><Link href="/bookings-upgrade">Bookings Upgrade</Link></li>
//                                 <li><Link href="/co-tenant">Co-Tenant</Link></li>
//                                 <li><Link href="/dues">Dues</Link></li>
//                                 <li><Link href="/schedules">My Schedules</Link></li>
//                                 <li><Link href="/events">My Events</Link></li>
//                             </ul>
//                         </details> */}

//                         {/* Money Matters */}
//                         {/* <details className="group mb-4">
//                             <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
//                                 <div className="flex items-center gap-2">
//                                     💰 <span>Money Matters</span>
//                                 </div>
//                                 <span className="group-open:rotate-180 transition-transform">⌄</span>
//                             </summary>
//                             <ul className="ml-6 mt-2 space-y-2 text-gray-600">
//                                 <li><Link href="/rent">Rent Payment</Link></li>
//                                 <li><Link href="/refunds">Refunds</Link></li>
//                                 <li><Link href="/wallet">Wallet</Link></li>
//                             </ul>
//                         </details> */}

//                         {/* Community */}
//                         {/* <details className="group mb-4">
//                             <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
//                                 <div className="flex items-center gap-2">
//                                     👥 <span>Ghotul Community</span>
//                                 </div>
//                                 <span className="group-open:rotate-180 transition-transform">⌄</span>
//                             </summary>
//                             <ul className="ml-6 mt-2 space-y-2 text-gray-600">
//                                 <li><Link href="/stories">Guest Stories</Link></li>
//                                 <li><Link href="/events">Community Events</Link></li>
//                                 <li><Link href="/blogs">Blogs</Link></li>
//                             </ul>
//                         </details> */}

//                         {/* About Us */}
//                         {/* <details className="group mb-4"> */}
//                         <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
//                             <div className="flex items-center gap-2">
//                                 ℹ️ <span>About Us</span>
//                             </div>
//                             {/* <span className="group-open:rotate-180 transition-transform">⌄</span> */}
//                         </summary>
//                         <ul className="ml-6 mt-2 space-y-2 text-gray-600">
//                             <li><Link href="/Contact">Contact Us</Link></li>
//                             <li><Link href="/FAQ">FAQ</Link></li>
//                             <li><Link href="/Review">Ratings & Reviews</Link></li>
//                             <li><Link href="/TermsConditions">Terms & Conditions</Link></li>
//                             <li><Link href="/privacyPolicy">Privacy Policy</Link></li>
//                         </ul>
//                         {/* </details> */}
//                         <div className="px-6 pb-6 mt-5 border-t border-gray-200">
//                             <p className="text-gray-600 text-lg font-medium mt-2 mb-4">Follow us on</p>
//                             <div className="flex gap-4">
//                                 <a
//                                     href="https://www.facebook.com/share/1az82PR2Dx/"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="bg-[#3B5998] p-2 rounded-full text-white flex items-center justify-center"
//                                 >
//                                     <FaFacebookF />
//                                 </a>
//                                 <a
//                                     href="https://wa.me/919365737060"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="bg-[#25D366] p-2 rounded-full text-white flex items-center justify-center"
//                                 >
//                                     <FaWhatsapp />
//                                 </a>

//                                 <a
//                                     href="https://instagram.com/ghotulstays"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="bg-[#C13584] p-2 rounded-full text-white flex items-center justify-center"
//                                 >
//                                     <FaInstagram />
//                                 </a>
//                             </div>
//                         </div>

//                         {/* Book Stay Button */}
//                         <button
//                             onClick={() => {
//                                 setMenuOpen(false);
//                                 setShowDatepicker(true);
//                             }}
//                             className="w-full mt-1 bg-[#8B3B0F] text-white py-2 rounded-lg font-semibold hover:bg-[#A34717] transition-all"
//                         >
//                             Book a Stay
//                         </button>

//                         {/* Download App Section */}
//                         {/* <div className="mt-8 bg-[#8B3B0F] p-4 rounded-lg text-center">
//                             <p className="text-white font-semibold mb-3">Download Ghotul App on</p>
//                             <div className="flex justify-center gap-3">
//                                 <img src="/images/playstore.png" alt="Google Play" className="h-9" />
//                                 <img src="/images/appstore.png" alt="App Store" className="h-9" />
//                             </div>
//                         </div> */}
//                     </div>

//                     {/* --- Footer Section --- */}
//                     <div className="px-6 pb-6 border-t border-gray-200">
//                         <p className="text-gray-600 text-sm font-medium mb-2">Follow us on</p>
//                         <div className="flex gap-4">
//                             <a href="#" className="hover:scale-110 transition"><img src="/icons/instagram.svg" className="h-6" alt="Instagram" /></a>
//                             <a href="#" className="hover:scale-110 transition"><img src="/icons/facebook.svg" className="h-6" alt="Facebook" /></a>
//                             <a href="#" className="hover:scale-110 transition"><img src="/icons/youtube.svg" className="h-6" alt="YouTube" /></a>
//                         </div>
//                     </div>
//                 </div>
//             )}

//         </>
//     );
// }











/* eslint-disable @next/next/no-img-element */






"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
    ChevronDownIcon,
    ChevronUpIcon,
    Bars3Icon,
    XMarkIcon,
} from "@heroicons/react/24/solid";
import { IoMdClose } from "react-icons/io";
import { User } from "firebase/auth";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/client"; // adjust if your firebase client is elsewhere
import { useRouter } from "next/navigation";
import LoginPage from "@/components/Pages/Login";
import Popup from "@/components/Navbar/Popup";
import AvailabilityCalendar from "@/components/Pages/AvailabilityCalander";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";

interface NavbarProps {
    user: User | null;
}

export default function Navbar({ user }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [moreOpen, setMoreOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showDatepicker, setShowDatepicker] = useState(false);
    const [open, setOpen] = useState(false);
    const [popupMessage, setPopupMessage] = useState<string | null>(null);
    const [popupType, setPopupType] = useState<"success" | "error">("success");
    const [showUserMenu, setShowUserMenu] = useState(false);


    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setPopupMessage("Logged out successfully");
            setPopupType("success");
            router.push("/");
        } catch (err) {
            console.error(err);
            setPopupMessage("Logout failed");
            setPopupType("error");
        }
    };
    useEffect(() => {
        if (user) {
            const timer = setTimeout(() => setShowUserMenu(true), 5000);
            return () => clearTimeout(timer);
        } else {
            setShowUserMenu(false);
        }
    }, [user]);


    const firstLetter =
        user?.displayName?.charAt(0).toUpperCase() ||
        user?.email?.charAt(0).toUpperCase() ||
        "";

    return (
        <>
            <header
                className={`group  fixed h-17 -top-2 w-full z-50 transition-all duration-500 backdrop-blur-md ${scrolled
                    ? "bg-gradient-to-r from-[#fff8f1]/95 via-[#fef7ee]/90 to-[#fff5ea]/95 shadow-md border-b border-[#d8b996]/50"
                    : "bg-[length:300%_300%] animate-gradient-move bg-gradient-to-r from-[#8B3B0F] via-[#c9824a] to-[#e6b17e] text-white shadow-lg"
                    }`}
                onMouseEnter={() => document.body.classList.add('navbar-glow')}
                onMouseLeave={() => document.body.classList.remove('navbar-glow')}

            >

                <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-10 transition-all duration-300">
                    {/* Left: Logo */}
                    <Link
                        href="/"
                        className="text-3xl font-extrabold tracking-wide flex items-center text-[#8B3B0F] drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]"
                    >
                        <span className="leading-none mr-0 text-[#8B3B0F]">G</span>
                        <div className="relative w-[40px] h-[50px] flex items-start contrast-125">
                            <div className="w-[8px] ml-2 h-[80%] bg-[#8B3B0F] rounded-[4px]" />
                            <div className="absolute ml-4 top-[45%] left-0 w-[30px] h-[8px] bg-[#8B3B0F]" />
                            <div className="absolute top-[33%] left-[17px] w-[8px] h-[5px] bg-[#8B3B0F] rounded-t-full z-10" />
                        </div>
                        <div className="w-[8px] mr-1 left-[19px] h-[30px] bg-[#8B3B0F] rounded-[4px]" />
                        <span className="leading-none mr-1">O</span>
                        <span className="leading-none mr-1">T</span>
                        <span className="leading-none mr-1">U</span>
                        <span className="leading-none mr-1">L</span>
                    </Link>

                    {/* Desktop Menu */}
                    <ul
                        className={`hidden md:flex items-center gap-8 uppercase transition-all duration-300 ${scrolled
                            ? "text-lg brown-text"
                            : "text-lg text-white group-hover:text-[#A34717]"
                            }`}
                    >
                        {[
                            { label: "Home", href: "/" },
                            { label: "Ghotul Tradition", href: "/Traditions" },
                            { label: "Rooms", href: "/rooms" },
                            { label: "Blogs", href: "/blogs" },
                        ].map((item) => (
                            <li key={item.label}>
                                <Link
                                    href={item.href}
                                    className={`relative transition-all duration-200 text-white group-hover:text-[#8B3B0F] hover:text-[#8B3B0F] hover:after:w-full after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#8B3B0F] after:transition-all after:duration-200 ${scrolled
                                        ? "text-lg brown-text"
                                        : "text-lg text-white group-hover:text-[#A34717]"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* More Dropdown Toggle */}
                    <li
                        onMouseEnter={() => setMoreOpen(true)}
                        className={`relative cursor-pointer hidden md:flex items-center text-lg gap-1 text-white hover:text-[#8B3B0F] ${scrolled
                            ? "text-lg brown-text"
                            : "text-lg text-white group-hover:text-[#A34717]"
                            }`}
                    >
                        MORE {moreOpen ? <ChevronUpIcon className="h-4 w-4" /> : <ChevronDownIcon className="h-4 w-4" />}
                    </li>

                    {/* Hover Dropdown */}
                    {moreOpen && (
                        <div onMouseLeave={() => setMoreOpen(false)} className="absolute left-0 right-0 top-full bg-[#fdf9f3] shadow-md border-t border-gray-200 z-50 transition-all duration-300">
                            <div className="flex flex-col md:flex-row p-6 gap-8">
                                <div className="hidden md:block w-[500px]">
                                    <div
                                        className="relative flex items-center justify-center h-[150px] sm:h-[200px] md:h-[250px] bg-cover bg-center rounded-lg overflow-hidden"
                                        style={{ backgroundImage: `url('/Images/NavMain.png')` }}
                                    >
                                        <div className="absolute inset-0 bg-black/10" />
                                    </div>
                                </div>

                                <div className="w-full md:w-1/2 grid grid-cols-2 sm:grid-cols-2 gap-10 ml-10">
                                    {[
                                        { href: "/Destinations", label: "Destinations" },
                                        { href: "/Contact", label: "Contact Us" },
                                        { href: "/Review", label: "Ratings" },
                                        { href: "/FAQ", label: "FAQ" },
                                    ].map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            onClick={() => setMoreOpen(false)}
                                            className="relative text-xl uppercase rounded cursor-pointer block text-black transition-colors duration-300 hover:text-[#8B3B0F] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#8B3B0F] after:transition-all after:duration-300 hover:after:w-full"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Right (Desktop) */}
                    <div className={`hidden md:flex items-center gap-10 transition-all duration-300 ${scrolled ? "text-lg brown-text" : "text-lg text-white"}`}>
                        {user && showUserMenu ? (
                            <div className="relative inline-block text-left">
                                <button
                                    aria-label="User menu"
                                    onClick={() => setOpen((prev) => !prev)}
                                    className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]"
                                >
                                    {firstLetter}
                                </button>

                                {open && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                                        <div className="py-1">
                                            <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
                                            <hr />
                                            <Link href="/" className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Home</Link>

                                            <button aria-label="Logout" onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold">
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button aria-label="Login" onClick={() => setShowLogin(true)} className={`relative cursor-pointer flex items-center text-lg gap-1 text-white hover:text-[#8B3B0F] ${scrolled ? "text-lg brown-text" : "text-lg text-white group-hover:text-[#A34717]"}`}>
                                Login / Join
                            </button>
                        )}

                        <button aria-label="Book a stay" onClick={() => setShowDatepicker(true)} className="rounded-lg brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md transition-transform duration-200 ease-in-out hover:scale-[1.05] hover:bg-[#8B3B0F]/90 hover:text-white">
                            Book a Stay
                        </button>
                    </div>

                    {/* Mobile Right */}
                    <div className="flex md:hidden items-center gap-4">


                        <button aria-label="open menu" onClick={() => setMenuOpen(!menuOpen)} className="text-3xl focus:outline-none">
                            {menuOpen ? <XMarkIcon className="h-8 w-8 brown-text rounded-full bg-white" /> : <Bars3Icon className={`h-8 w-8 ${scrolled ? "text-gray-800" : "text-black"}`} />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Availability calendar modal */}
            {showDatepicker && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
                    <div className="light-brown-bg rounded-2xl p-6 w-full max-w-7xl  relative shadow-xl">
                        <button aria-label="close availibility calander" onClick={() => setShowDatepicker(false)} className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl">
                            <IoMdClose />
                        </button>

                        <h2 className="text-2xl font-bold brown-text mb-6 text-center">Room Availability Calendar</h2>

                        <div className="max-h-[80vh] overflow-y-auto">
                            {/* Replace with your actual component */}
                            <AvailabilityCalendar onBookingComplete={() => setShowDatepicker(false)} user={user} />

                        </div>
                    </div>
                </div>
            )}

            {/* Popups */}
            {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

            {/* Login Modal */}
            {showLogin && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
                        <button aria-label="close login popup" onClick={() => setShowLogin(false)} className="absolute top-2 right-2 text-gray-600 hover:text-black">✕</button>
                        <LoginPage onLoginSuccess={() => setShowLogin(false)} />
                    </div>
                </div>
            )}


            {menuOpen && (
                <div className="fixed top-0 left-0 w-[80%] max-w-xs h-full bg-white z-50 shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideIn">
                    {/* --- Header Section --- */}
                    <div className="p-6  border-b border-gray-200">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-[#8B3B0F]/10 flex items-center justify-center text-[#8B3B0F] text-xl font-semibold">
                                    👤
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800">
                                        Hi {user ? user.displayName || user.email?.split("@")[0] : "Guest"}
                                    </h3>
                                    {user ? (
                                        <div className="relative inline-block text-left">
                                            <button aria-label="User menu" onClick={() => setOpen((prev) => !prev)} className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]">
                                                {firstLetter}
                                            </button>

                                            {open && (
                                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                                                    <div className="py-1">
                                                        <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
                                                        <hr />
                                                        <Link href="/" onClick={() => setOpen(false)} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Home</Link>
                                                        <button aria-label="Logout" onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold">Logout</button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <button aria-label="Login" onClick={() => {
                                            setMenuOpen(false);
                                            setShowLogin(true);
                                        }} className={`text-sm bg-[#8B3B0F] text-white rounded-full px-3 py-1 mt-1 pt-1 pb-2 font-medium hover:bg-[#A34717] transition ${scrolled ? "text-brown-700" : "text-white"}`}>
                                            Login / Join
                                        </button>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* --- Menu Sections --- */}
                    <div className="flex-1 p-6 overflow-y-auto">

                        <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                🏠 <span>Our Offerings</span>
                            </div>

                        </summary>
                        <ul className="ml-6 mt-2 space-y-2 text-gray-600">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/rooms">Rooms</Link></li>
                            <li><Link href="/Traditions">Ghotul Traditions</Link></li>
                            <li><Link href="/Destinations">Destinations</Link></li>
                            <li><Link href="/blogs">Blogs</Link></li>
                        </ul>

                        <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
                            <div className="flex items-center gap-2">
                                ℹ️ <span>About Us</span>
                            </div>

                        </summary>
                        <ul className="ml-6 mt-2 space-y-2 text-gray-600">
                            <li><Link href="/Contact">Contact Us</Link></li>
                            <li><Link href="/FAQ">FAQ</Link></li>
                            <li><Link href="/Review">Ratings & Reviews</Link></li>
                            <li><Link href="/TermsConditions">Terms & Conditions</Link></li>
                            <li><Link href="/privacyPolicy">Privacy Policy</Link></li>
                        </ul>
                        {/* </details> */}
                        <div className="px-6 pb-6 mt-5 border-t border-gray-200">
                            <p className="text-gray-600 text-lg font-medium mt-2 mb-4">Follow us on</p>
                            <div className="flex gap-4">
                                <a
                                    href="https://www.facebook.com/share/1az82PR2Dx/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-[#3B5998] p-2 rounded-full text-white flex items-center justify-center"
                                >
                                    <FaFacebookF />
                                </a>
                                <a
                                    href="https://wa.me/919365737060"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-[#25D366] p-2 rounded-full text-white flex items-center justify-center"
                                >
                                    <FaWhatsapp />
                                </a>

                                <a
                                    href="https://instagram.com/ghotulstays"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-[#C13584] p-2 rounded-full text-white flex items-center justify-center"
                                >
                                    <FaInstagram />
                                </a>
                            </div>
                        </div>

                        {/* Book Stay Button */}
                        <button
                            onClick={() => {
                                setMenuOpen(false);
                                setShowDatepicker(true);
                            }}
                            className="w-full mt-1 bg-[#8B3B0F] text-white py-2 rounded-lg font-semibold hover:bg-[#A34717] transition-all"
                        >
                            Book a Stay
                        </button>

                    </div>


                </div>
            )}

        </>
    );
}
