// // 1st corrected version without optimized 


// // "use client";

// // import React, { useEffect, useState } from "react";
// // import Link from "next/link";
// // import {
// //     ChevronDownIcon,
// //     ChevronUpIcon,
// //     Bars3Icon,
// //     XMarkIcon,
// // } from "@heroicons/react/24/solid";
// // import { IoMdClose } from "react-icons/io";
// // import { User } from "firebase/auth";
// // import { signOut } from "firebase/auth";
// // import { auth } from "@/firebase/client"; 
// // import { useRouter } from "next/navigation";
// // import LoginPage from "@/components/Pages/Login";
// // import Popup from "@/components/Navbar/Popup";
// // import AvailabilityCalendar from "@/components/Pages/AvailabilityCalander";
// // import { FaFacebookF, FaInstagram, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
// // import { motion } from "framer-motion";

// // interface NavbarProps {
// //     user: User | null;
// // }

// // export default function Navbar({ user }: NavbarProps) {
// //     const [scrolled, setScrolled] = useState(false);
// //     const [moreOpen, setMoreOpen] = useState(false);
// //     const [menuOpen, setMenuOpen] = useState(false);
// //     const [showLogin, setShowLogin] = useState(false);
// //     const [showDatepicker, setShowDatepicker] = useState(false);
// //     const [open, setOpen] = useState(false);
// //     const [popupMessage, setPopupMessage] = useState<string | null>(null);
// //     const [popupType, setPopupType] = useState<"success" | "error">("success");
// //     const [showUserMenu, setShowUserMenu] = useState(false);


// //     const router = useRouter();

// //     useEffect(() => {
// //         const handleScroll = () => setScrolled(window.scrollY > 50);
// //         window.addEventListener("scroll", handleScroll);
// //         return () => window.removeEventListener("scroll", handleScroll);
// //     }, []);

// //     const handleLogout = async () => {
// //         try {
// //             await signOut(auth);
// //             setPopupMessage("Logged out successfully");
// //             setPopupType("success");
// //             router.push("/");
// //         } catch (err) {
// //             console.error(err);
// //             setPopupMessage("Logout failed");
// //             setPopupType("error");
// //         }
// //     };
// //     useEffect(() => {
// //         if (user) {
// //             const timer = setTimeout(() => setShowUserMenu(true), 5000);
// //             return () => clearTimeout(timer);
// //         } else {
// //             setShowUserMenu(false);
// //         }
// //     }, [user]);


// //     const firstLetter =
// //         user?.displayName?.charAt(0).toUpperCase() ||
// //         user?.email?.charAt(0).toUpperCase() ||
// //         "";

// //     return (
// //         <>
// //             <header
// //                 className={`group fixed h-17 -mb-18 -top-2 w-full z-50 transition-all duration-500 backdrop-blur-md ${scrolled
// //                     ? "bg-gradient-to-r from-[#fff8f1]/95 via-[#fef7ee]/90 to-[#fff5ea]/95 shadow-md border-b border-[#d8b996]/50"
// //                     : "relative overflow-hidden bg-ghotul-gradient text-white shadow-[0_4px_20px_rgba(123,58,21,0.35)] before:absolute before:inset-0 before:bg-gradient-to-tr before:from-white/10 before:to-transparent before:opacity-2 transition-all duration-500 backdrop-blur-sm" }`}
// //             onMouseEnter={() => document.body.classList.add("navbar-glow")}
// //             onMouseLeave={() => document.body.classList.remove("navbar-glow")}
// //             >


// //             <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-10 transition-all duration-300">
// //                 {/* Left: Logo */}
// //                 <Link
// //                     href="/"
// //                     className="text-3xl font-extrabold tracking-wide flex items-center text-[#8B3B0F] drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]"
// //                 >
// //                     <span className="leading-none mr-0 text-[#8B3B0F]">G</span>
// //                     <div className="relative w-[40px] h-[50px] flex items-start contrast-125">
// //                         <div className="w-[8px] ml-2 h-[80%] bg-[#8B3B0F] rounded-[4px]" />
// //                         <div className="absolute ml-4 top-[45%] left-0 w-[30px] h-[8px] bg-[#8B3B0F]" />
// //                         <div className="absolute top-[33%] left-[17px] w-[8px] h-[5px] bg-[#8B3B0F] rounded-t-full z-10" />
// //                     </div>
// //                     <div className="w-[8px] mr-1 left-[19px] h-[30px] bg-[#8B3B0F] rounded-[4px]" />
// //                     <span className="leading-none mr-1">O</span>
// //                     <span className="leading-none mr-1">T</span>
// //                     <span className="leading-none mr-1">U</span>
// //                     <span className="leading-none mr-1">L</span>
// //                 </Link>

// //                 {/* Desktop Menu */}
// //                 <ul
// //                     className={`hidden md:flex items-center gap-8 uppercase transition-all duration-300 ${scrolled
// //                         ? "text-lg brown-text"
// //                         : "text-lg text-white group-hover:text-[#A34717]"
// //                         }`}
// //                 >
// //                     {[
// //                         { label: "Home", href: "/" },
// //                         { label: "Ghotul Tradition", href: "/Traditions" },
// //                         { label: "Rooms", href: "/rooms" },
// //                         { label: "Blogs", href: "/blogs" },
// //                     ].map((item) => (
// //                         <li key={item.label}>
// //                             <Link
// //                                 href={item.href}
// //                                 className={`relative transition-all duration-200 text-white group-hover:text-[#8B3B0F] hover:text-[#8B3B0F] hover:after:w-full after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#8B3B0F] after:transition-all after:duration-200 ${scrolled
// //                                     ? "text-lg brown-text"
// //                                     : "text-lg text-white group-hover:text-[#A34717]"
// //                                     }`}
// //                             >
// //                                 {item.label}
// //                             </Link>
// //                         </li>
// //                     ))}
// //                 </ul>

// //                 {/* More Dropdown Toggle */}
// //                 <li
// //                     onMouseEnter={() => setMoreOpen(true)}
// //                     className={`relative cursor-pointer hidden md:flex items-center text-lg gap-1 text-white hover:text-[#8B3B0F] ${scrolled
// //                         ? "text-lg brown-text"
// //                         : "text-lg text-white group-hover:text-[#A34717]"
// //                         }`}
// //                 >
// //                     MORE {moreOpen ? <ChevronUpIcon className="h-4 w-4" /> : <ChevronDownIcon className="h-4 w-4" />}
// //                 </li>

// //                 {/* Hover Dropdown */}
// //                 {moreOpen && (
// //                     <div onMouseLeave={() => setMoreOpen(false)} className="absolute left-0 right-0 top-full bg-[#fdf9f3] shadow-md border-t border-gray-200 z-50 transition-all duration-300">
// //                         <div className="flex flex-col md:flex-row p-6 gap-8">
// //                             <div className="hidden md:block w-[500px]">
// //                                 <div
// //                                     className="relative flex items-center justify-center h-[150px] sm:h-[200px] md:h-[250px] bg-cover bg-center rounded-lg overflow-hidden"
// //                                     style={{ backgroundImage: `url('/Images/NavMain.png')` }}
// //                                 >
// //                                     <div className="absolute inset-0 bg-black/10" />
// //                                 </div>
// //                             </div>

// //                             <div className="w-full md:w-1/2 grid grid-cols-2 sm:grid-cols-2 gap-10 ml-10">
// //                                 {[
// //                                     { href: "/Destinations", label: "Destinations" },
// //                                     { href: "/Contact", label: "Contact Us" },
// //                                     { href: "/Review", label: "Ratings" },
// //                                     { href: "/FAQ", label: "FAQ" },
// //                                 ].map((item) => (
// //                                     <Link
// //                                         key={item.label}
// //                                         href={item.href}
// //                                         onClick={() => setMoreOpen(false)}
// //                                         className="relative text-xl uppercase rounded cursor-pointer block text-black transition-colors duration-300 hover:text-[#8B3B0F] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#8B3B0F] after:transition-all after:duration-300 hover:after:w-full"
// //                                     >
// //                                         {item.label}
// //                                     </Link>
// //                                 ))}
// //                             </div>
// //                         </div>
// //                     </div>
// //                 )}

// //                 {/* Right (Desktop) */}
// //                 <div className={`hidden md:flex items-center gap-10 transition-all duration-300 ${scrolled ? "text-lg brown-text" : "text-lg text-white"}`}>
// //                     {user && showUserMenu ? (
// //                         <div className="relative inline-block text-left">
// //                             <button
// //                                 aria-label="User menu"
// //                                 onClick={() => setOpen((prev) => !prev)}
// //                                 className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]"
// //                             >
// //                                 {firstLetter}
// //                             </button>

// //                             {open && (
// //                                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
// //                                     <div className="py-1">
// //                                         <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
// //                                         <hr />
// //                                         <Link href="/" className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Home</Link>

// //                                         <button aria-label="Logout" onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold">
// //                                             Logout
// //                                         </button>
// //                                     </div>
// //                                 </div>
// //                             )}
// //                         </div>
// //                     ) : (
// //                         <button aria-label="Login" onClick={() => setShowLogin(true)} className={`relative cursor-pointer flex items-center text-lg gap-1 text-white hover:text-[#8B3B0F] ${scrolled ? "text-lg brown-text" : "text-lg text-white group-hover:text-[#A34717]"}`}>
// //                             Login / Join
// //                         </button>
// //                     )}

// //                     <button aria-label="Book a stay" onClick={() => setShowDatepicker(true)} className="rounded-lg brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md transition-transform duration-200 ease-in-out hover:scale-[1.05] hover:bg-[#8B3B0F]/90 hover:text-white">
// //                         Book a Stay
// //                     </button>
// //                 </div>

// //                 {/* Mobile Right */}
// //                 <div className="flex md:hidden items-center gap-4">


// //                     <button aria-label="open menu" onClick={() => setMenuOpen(!menuOpen)} className="text-3xl focus:outline-none">
// //                         {menuOpen ? <XMarkIcon className="h-8 w-8 brown-text rounded-full bg-white" /> : <Bars3Icon className={`h-8 w-8 ${scrolled ? "text-gray-800" : "text-black"}`} />}
// //                     </button>
// //                 </div>
// //             </nav>
// //         </header >

// //             {/* Availability calendar modal */ }
// //     {
// //         showDatepicker && (
// //             <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
// //                 <div className="light-brown-bg rounded-2xl p-6 w-full max-w-7xl  relative shadow-xl">
// //                     <button aria-label="close availibility calander" onClick={() => setShowDatepicker(false)} className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl">
// //                         <IoMdClose />
// //                     </button>

// //                     <h2 className="text-2xl font-bold brown-text mb-6 text-center">Room Availability Calendar</h2>

// //                     <div className="max-h-[80vh] overflow-y-auto">
// //                         {/* Replace with your actual component */}
// //                         <AvailabilityCalendar onBookingComplete={() => setShowDatepicker(false)} user={user} />

// //                     </div>
// //                 </div>
// //             </div>
// //         )
// //     }

// //     {/* Popups */ }
// //     { popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} /> }

// //     {/* Login Modal */ }
// //     {
// //         showLogin && (
// //             <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
// //                 <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
// //                     <button aria-label="close login popup" onClick={() => setShowLogin(false)} className="absolute top-2 right-2 text-gray-600 hover:text-black">✕</button>
// //                     <LoginPage onLoginSuccess={() => setShowLogin(false)} />
// //                 </div>
// //             </div>
// //         )
// //     }


// //     {
// //         menuOpen && (
// //             <div className="fixed top-0 left-0 w-[80%] max-w-xs h-full bg-white z-50 shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideIn">
// //                 {/* --- Header Section --- */}
// //                 <div className="p-6  border-b border-gray-200">
// //                     <div className="flex justify-between items-center">
// //                         <div className="flex items-center gap-3">
// //                             <div className="w-10 h-10 rounded-full bg-[#8B3B0F]/10 flex items-center justify-center text-[#8B3B0F] text-xl font-semibold">
// //                                 👤
// //                             </div>
// //                             <div>
// //                                 <h3 className="text-lg font-semibold text-gray-800">
// //                                     Hi {user ? user.displayName || user.email?.split("@")[0] : "Guest"}
// //                                 </h3>
// //                                 {user ? (
// //                                     <div className="relative inline-block text-left">
// //                                         <button aria-label="User menu" onClick={() => setOpen((prev) => !prev)} className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]">
// //                                             {firstLetter}
// //                                         </button>

// //                                         {open && (
// //                                             <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
// //                                                 <div className="py-1">
// //                                                     <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
// //                                                     <hr />
// //                                                     <Link href="/" onClick={() => setOpen(false)} className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">Home</Link>
// //                                                     <button aria-label="Logout" onClick={() => { handleLogout(); setOpen(false); }} className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold">Logout</button>
// //                                                 </div>
// //                                             </div>
// //                                         )}
// //                                     </div>
// //                                 ) : (
// //                                     <button aria-label="Login" onClick={() => {
// //                                         setMenuOpen(false);
// //                                         setShowLogin(true);
// //                                     }} className={`text-sm bg-[#8B3B0F] text-white rounded-full px-3 py-1 mt-1 pt-1 pb-2 font-medium hover:bg-[#A34717] transition ${scrolled ? "text-brown-700" : "text-white"}`}>
// //                                         Login / Join
// //                                     </button>
// //                                 )}
// //                             </div>
// //                         </div>

// //                     </div>
// //                 </div>

// //                 {/* --- Menu Sections --- */}
// //                 <div className="flex-1 p-6 overflow-y-auto">

// //                     <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
// //                         <div className="flex items-center gap-2">
// //                             🏠 <span>Our Offerings</span>
// //                         </div>

// //                     </summary>
// //                     <ul className="ml-6 mt-2 space-y-2 text-gray-600">
// //                         <li><Link href="/">Home</Link></li>
// //                         <li><Link href="/rooms">Rooms</Link></li>
// //                         <li><Link href="/Traditions">Ghotul Traditions</Link></li>
// //                         <li><Link href="/Destinations">Destinations</Link></li>
// //                         <li><Link href="/blogs">Blogs</Link></li>
// //                     </ul>

// //                     <summary className="flex items-center justify-between cursor-pointer text-gray-800 font-semibold text-base py-2 border-b border-gray-100">
// //                         <div className="flex items-center gap-2">
// //                             ℹ️ <span>About Us</span>
// //                         </div>

// //                     </summary>
// //                     <ul className="ml-6 mt-2 space-y-2 text-gray-600">
// //                         <li><Link href="/Contact">Contact Us</Link></li>
// //                         <li><Link href="/FAQ">FAQ</Link></li>
// //                         <li><Link href="/Review">Ratings & Reviews</Link></li>
// //                         <li><Link href="/TermsConditions">Terms & Conditions</Link></li>
// //                         <li><Link href="/privacyPolicy">Privacy Policy</Link></li>
// //                     </ul>
// //                     {/* </details> */}
// //                     <div className="px-6 pb-6 mt-5 border-t border-gray-200">
// //                         <p className="text-gray-600 text-lg font-medium mt-2 mb-4">Follow us on</p>
// //                         <div className="flex gap-4">
// //                             <a
// //                                 href="https://www.facebook.com/share/1az82PR2Dx/"
// //                                 target="_blank"
// //                                 rel="noopener noreferrer"
// //                                 className="bg-[#3B5998] p-2 rounded-full text-white flex items-center justify-center"
// //                             >
// //                                 <FaFacebookF />
// //                             </a>
// //                             <a
// //                                 href="https://wa.me/919365737060"
// //                                 target="_blank"
// //                                 rel="noopener noreferrer"
// //                                 className="bg-[#25D366] p-2 rounded-full text-white flex items-center justify-center"
// //                             >
// //                                 <FaWhatsapp />
// //                             </a>

// //                             <a
// //                                 href="https://instagram.com/ghotulstays"
// //                                 target="_blank"
// //                                 rel="noopener noreferrer"
// //                                 className="bg-[#C13584] p-2 rounded-full text-white flex items-center justify-center"
// //                             >
// //                                 <FaInstagram />
// //                             </a>
// //                         </div>
// //                     </div>

// //                     {/* Book Stay Button */}
// //                     <button
// //                         onClick={() => {
// //                             setMenuOpen(false);
// //                             setShowDatepicker(true);
// //                         }}
// //                         className="w-full mt-1 bg-[#8B3B0F] text-white py-2 rounded-lg font-semibold hover:bg-[#A34717] transition-all"
// //                     >
// //                         Book a Stay
// //                     </button>

// //                 </div>


// //             </div>
// //         )
// //     }

// //         </>
// //     );
// // }
































// // 2nd corrected version fill optimized


// "use client";

// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import Link from "next/link";
// import dynamic from "next/dynamic";
// import {
//     ChevronDownIcon,
//     ChevronUpIcon,
//     Bars3Icon,
//     XMarkIcon,
// } from "@heroicons/react/24/solid";
// import { IoMdClose } from "react-icons/io";
// import { User } from "firebase/auth";
// import { signOut } from "firebase/auth";
// import { auth } from "@/firebase/client";
// import { useRouter } from "next/navigation";
// import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

// // Lazy load big components to improve performance
// const LoginPage = dynamic(() => import("@/components/Pages/Login"), { ssr: false });
// const Popup = dynamic(() => import("@/components/Navbar/Popup"), { ssr: false });
// const AvailabilityCalendar = dynamic(
//     () => import("@/components/Pages/AvailabilityCalander"),
//     { ssr: false }
// );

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
//     const userMenuRef = useRef<HTMLDivElement | null>(null);
//     const moreRef = useRef<HTMLDivElement | null>(null);

//     const mainLinks = useMemo(
//         () => [
//             { label: "Home", href: "/" },
//             { label: "Ghotul Tradition", href: "/Traditions" },
//             { label: "Rooms", href: "/rooms" },
//             { label: "Blogs", href: "/blogs" },
//         ],
//         []
//     );

//     const moreLinks = useMemo(
//         () => [
//             { href: "/Destinations", label: "Destinations" },
//             { href: "/Contact", label: "Contact Us" },
//             { href: "/Review", label: "Ratings" },
//             { href: "/FAQ", label: "FAQ" },
//         ],
//         []
//     );

//     // Scroll behavior (optimized)
//     useEffect(() => {
//         const onScroll = () => setScrolled(window.scrollY > 50);
//         window.addEventListener("scroll", onScroll, { passive: true });
//         return () => window.removeEventListener("scroll", onScroll);
//     }, []);

//     // Logout
//     const handleLogout = useCallback(async () => {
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
//     }, [router]);

//     // Delay user menu visibility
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

//     // Close dropdowns if clicked outside
//     useEffect(() => {
//         const handleClickOutside = (e: MouseEvent) => {
//             const el = e.target as Node;
//             if (userMenuRef.current && !userMenuRef.current.contains(el)) setOpen(false);
//             if (moreRef.current && !moreRef.current.contains(el)) setMoreOpen(false);
//         };
//         document.addEventListener("mousedown", handleClickOutside);
//         return () => document.removeEventListener("mousedown", handleClickOutside);
//     }, []);

//     // ESC key closes menus
//     useEffect(() => {
//         const handleEsc = (e: KeyboardEvent) => {
//             if (e.key === "Escape") {
//                 setMoreOpen(false);
//                 setOpen(false);
//                 setShowLogin(false);
//                 setShowDatepicker(false);
//                 setMenuOpen(false);
//             }
//         };
//         document.addEventListener("keydown", handleEsc);
//         return () => document.removeEventListener("keydown", handleEsc);
//     }, []);

//     return (
//         <>
//             <header
//                 className={`group fixed -mb-20 top-0 w-full z-50 transition-all duration-500 backdrop-blur-md ${scrolled
//                         ? "bg-gradient-to-r from-[#fff8f1]/95 via-[#fef7ee]/90 to-[#fff5ea]/95 shadow-md border-b border-[#d8b996]/50"
//                         : "relative overflow-hidden bg-ghotul-gradient text-white shadow-[0_4px_20px_rgba(123,58,21,0.35)] before:absolute before:inset-0 before:bg-gradient-to-tr before:from-white/10 before:to-transparent before:opacity-20 before:pointer-events-none transition-all duration-500 backdrop-blur-sm"
//                     }`}
//             >
//                 <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-2 lg:px-10 transition-all duration-300">
//                     {/* Logo */}
//                     <Link
//                         href="/"
//                         aria-label="Ghotul Home"
//                         className="text-3xl font-extrabold tracking-wide flex items-center text-[#8B3B0F] drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]"
//                     >
//                         <span className="leading-none mr-0 text-[#8B3B0F]">G</span>
//                         <div className="relative w-[40px] h-[50px] flex items-start contrast-125" aria-hidden>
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
//                         className={`hidden md:flex items-center gap-8 uppercase transition-all duration-300 ${scrolled ? "text-lg brown-text" : "text-lg text-white"
//                             }`}
//                     >
//                         {mainLinks.map((item) => (
//                             <li key={item.label}>
//                                 <Link
//                                     href={item.href}
//                                     className="relative transition-all duration-200 hover:text-[#8B3B0F] hover:after:w-full after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#8B3B0F] after:transition-all after:duration-200"
//                                 >
//                                     {item.label}
//                                 </Link>
//                             </li>
//                         ))}
//                     </ul>

//                     {/* More Dropdown */}
//                     <div ref={moreRef} className="relative hidden md:block">
//                         <button
//                             type="button"
//                             aria-haspopup="true"
//                             aria-expanded={moreOpen}
//                             onClick={() => setMoreOpen((prev) => !prev)}
//                             className={`flex items-center gap-1 text-lg ${scrolled ? "brown-text" : "text-white"
//                                 } hover:text-[#8B3B0F]`}
//                         >
//                             MORE {moreOpen ? <ChevronUpIcon className="h-4 w-4" /> : <ChevronDownIcon className="h-4 w-4" />}
//                         </button>

//             {moreOpen && (
//                 <div className="absolute left-0 right-0 top-full bg-[#fdf9f3] shadow-md border-t border-gray-200 z-50 transition-all duration-300">
//                     <div className="flex flex-col md:flex-row p-6 gap-8">
//                         <div className="hidden md:block w-[500px]">
//                             <div
//                                 className="relative flex items-center justify-center h-[150px] sm:h-[200px] md:h-[250px] bg-cover bg-center rounded-lg overflow-hidden"
//                                 style={{ backgroundImage: `url('/Images/NavMain.png')` }}
//                             >
//                                 <div className="absolute inset-0 bg-black/10" />
//                             </div>
//                         </div>

//                         <div className="w-full md:w-1/2 grid grid-cols-2 gap-10 ml-10">
//                             {moreLinks.map((link) => (
//                                 <Link
//                                     key={link.label}
//                                     href={link.href}
//                                     onClick={() => setMoreOpen(false)}
//                                     className="relative text-xl uppercase text-black hover:text-[#8B3B0F] transition-all duration-300 after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#8B3B0F] hover:after:w-full"
//                                 >
//                                     {link.label}
//                                 </Link>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>

//         {/* Desktop Right */}
//         <div
//             className={`hidden md:flex items-center gap-10 transition-all duration-300 ${scrolled ? "text-lg brown-text" : "text-lg text-white"
//                 }`}
//         >
//             {user && showUserMenu ? (
//                 <div ref={userMenuRef} className="relative inline-block text-left">
//                     <button
//                         aria-label="User menu"
//                         onClick={() => setOpen((prev) => !prev)}
//                         className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]"
//                     >
//                         {firstLetter}
//                     </button>

//                     {open && (
//                         <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
//                             <div className="py-1">
//                                 <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
//                                 <hr />
//                                 <Link href="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm">
//                                     Home
//                                 </Link>
//                                 <button
//                                     aria-label="Logout"
//                                     onClick={handleLogout}
//                                     className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold"
//                                 >
//                                     Logout
//                                 </button>
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             ) : (
//                 <button
//                     aria-label="Login or Join"
//                     onClick={() => setShowLogin(true)}
//                     className={`relative cursor-pointer flex items-center text-lg gap-1 ${scrolled ? "brown-text" : "text-white"
//                         } hover:text-[#8B3B0F]`}
//                 >
//                     Login / Join
//                 </button>
//             )}

//             <button
//                 aria-label="Book a stay"
//                 onClick={() => setShowDatepicker(true)}
//                 className="rounded-lg brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md transition-transform duration-200 ease-in-out hover:scale-[1.05] hover:bg-[#8B3B0F]/90 hover:text-white"
//             >
//                 Book a Stay
//             </button>
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="flex md:hidden items-center gap-4">
//             <button
//                 aria-label="Toggle Menu"
//                 onClick={() => setMenuOpen((p) => !p)}
//                 className="text-3xl focus:outline-none relative z-50"
//             >
//                 {menuOpen ? (
//                     <XMarkIcon className="h-8 w-8 brown-text rounded-full bg-white" />
//                 ) : (
//                     <Bars3Icon className={`h-8 w-8 ${scrolled ? "text-[#8B3B0F]" : "text-white drop-shadow-md"}`} />
//                 )}
//             </button>
//         </div>
//     </nav>
// </header>

// {/* ✅ MODALS & MENUS (same logic) */}

// {showDatepicker && (
//     <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
//         <div className="light-brown-bg rounded-2xl p-6 w-full max-w-7xl relative shadow-xl">
//             <button
//                 aria-label="close availability calendar"
//                 onClick={() => setShowDatepicker(false)}
//                 className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
//             >
//                 <IoMdClose />
//             </button>

//             <h2 className="text-2xl font-bold brown-text mb-6 text-center">Room Availability Calendar</h2>
//             <div className="max-h-[80vh] overflow-y-auto">
//                 <AvailabilityCalendar onBookingComplete={() => setShowDatepicker(false)} user={user} />
//             </div>
//         </div>
//     </div>
// )}

// {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

// {showLogin && (
//     <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//         <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
//             <button
//                 aria-label="close login popup"
//                 onClick={() => setShowLogin(false)}
//                 className="absolute top-2 right-2 text-gray-600 hover:text-black"
//             >
//                 ✕
//             </button>
//             <LoginPage onLoginSuccess={() => setShowLogin(false)} />
//         </div>
//     </div>
// )}

// {menuOpen && (
//     <div className="fixed top-0 left-0 w-[80%] max-w-xs h-full bg-white z-50 shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideIn">
//         <div className="p-6 border-b border-gray-200">
//             <div className="flex justify-between items-center">
//                 <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 rounded-full bg-[#8B3B0F]/10 flex items-center justify-center text-[#8B3B0F] text-xl font-semibold">
//                         👤
//                     </div>
//                     <div>
//                         <h3 className="text-lg font-semibold text-gray-800">
//                             Hi {user ? user.displayName || user.email?.split("@")[0] : "Guest"}
//                         </h3>
//                         {user ? (
//                             <button
//                                 aria-label="Logout"
//                                 onClick={handleLogout}
//                                 className="text-sm bg-[#8B3B0F] text-white rounded-full px-3 py-1 mt-1 hover:bg-[#A34717] transition"
//                             >
//                                 Logout
//                             </button>
//                         ) : (
//                             <button
//                                 aria-label="Login / Join"
//                                 onClick={() => {
//                                     setMenuOpen(false);
//                                     setShowLogin(true);
//                                 }}
//                                 className="text-sm bg-[#8B3B0F] text-white rounded-full px-3 py-1 mt-1 hover:bg-[#A34717] transition"
//                             >
//                                 Login / Join
//                             </button>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </div>

//         <div className="flex-1 p-6 overflow-y-auto">
//             <p className="font-semibold text-gray-700 mb-2 border-b border-gray-100 pb-1">🏠 Our Offerings</p>
//             <ul className="ml-6 mt-2 space-y-2 text-gray-600">
//                 <li><Link href="/">Home</Link></li>
//                 <li><Link href="/rooms">Rooms</Link></li>
//                 <li><Link href="/Traditions">Ghotul Traditions</Link></li>
//                 <li><Link href="/Destinations">Destinations</Link></li>
//                 <li><Link href="/blogs">Blogs</Link></li>
//             </ul>

//             <p className="font-semibold text-gray-700 mt-6 mb-2 border-b border-gray-100 pb-1">ℹ️ About Us</p>
//             <ul className="ml-6 mt-2 space-y-2 text-gray-600">
//                 <li><Link href="/Contact">Contact Us</Link></li>
//                 <li><Link href="/FAQ">FAQ</Link></li>
//                 <li><Link href="/Review">Ratings & Reviews</Link></li>
//                 <li><Link href="/TermsConditions">Terms & Conditions</Link></li>
//                 <li><Link href="/privacyPolicy">Privacy Policy</Link></li>
//             </ul>

//             <div className="px-6 pb-6 mt-5 border-t border-gray-200">
//                 <p className="text-gray-600 text-lg font-medium mt-2 mb-4">Follow us on</p>
//                 <div className="flex gap-4">
//                     <a
//                         href="https://www.facebook.com/share/1az82PR2Dx/"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="bg-[#3B5998] p-2 rounded-full text-white flex items-center justify-center"
//                     >
//                         <FaFacebookF />
//                     </a>
//                     <a
//                         href="https://wa.me/919365737060"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="bg-[#25D366] p-2 rounded-full text-white flex items-center justify-center"
//                     >
//                         <FaWhatsapp />
//                     </a>
//                     <a
//                         href="https://instagram.com/ghotulstays"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="bg-[#C13584] p-2 rounded-full text-white flex items-center justify-center"
//                     >
//                         <FaInstagram />
//                     </a>
//                 </div>
//             </div>

//             <button
//                 onClick={() => {
//                     setMenuOpen(false);
//                     setShowDatepicker(true);
//                 }}
//                 className="w-full mt-3 bg-[#8B3B0F] text-white py-2 rounded-lg font-semibold hover:bg-[#A34717] transition-all"
//             >
//                 Book a Stay
//             </button>
//         </div>
//     </div>
// )}
//         </>
//     );
// }






"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { User, signOut } from "firebase/auth";
import { auth } from "@/firebase/client";
import "./landing.css"
import { useRouter } from "next/navigation";
import {
    ChevronDownIcon,
    ChevronUpIcon,
    Bars3Icon,
    XMarkIcon,
} from "@heroicons/react/24/solid";
import { IoMdClose } from "react-icons/io";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

// ✅ Lazy load modals for performance
const LoginPage = dynamic(() => import("@/components/Pages/Login"), { ssr: false });
const Popup = dynamic(() => import("@/components/Navbar/Popup"), { ssr: false });
const AvailabilityCalendar = dynamic(() => import("@/components/Pages/AvailabilityCalander"), { ssr: false });

interface NavbarProps {
    user: User | null;
}

export default function Navbar({ user }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);
    const [moreOpen, setMoreOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showDatepicker, setShowDatepicker] = useState(false);
    const [popupMessage, setPopupMessage] = useState<string | null>(null);
    const [popupType, setPopupType] = useState<"success" | "error">("success");
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [open, setOpen] = useState(false);

    const router = useRouter();
    const userMenuRef = useRef<HTMLDivElement | null>(null);
    const moreRef = useRef<HTMLDivElement | null>(null);

    // ✅ Precomputed links
    const mainLinks = useMemo(
        () => [
            { label: "Home", href: "/" },
            { label: "Ghotul Tradition", href: "/Traditions" },
            { label: "Rooms", href: "/rooms" },
            { label: "Blogs", href: "/blogs" },
        ],
        []
    );

    const moreLinks = useMemo(
        () => [
            { href: "/Destinations", label: "Destinations" },
            { href: "/Contact", label: "Contact Us" },
            { href: "/Review", label: "Ratings" },
            { href: "/FAQ", label: "FAQ" },
        ],
        []
    );

    // ✅ Optimized scroll listener
    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrolled(window.scrollY > 50);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // ✅ Logout
    const handleLogout = useCallback(async () => {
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
    }, [router]);

    // ✅ Delay user menu rendering
    useEffect(() => {
        if (user) {
            const timer = setTimeout(() => setShowUserMenu(true), 2000);
            return () => clearTimeout(timer);
        }
        setShowUserMenu(false);
    }, [user]);

    // ✅ Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const el = e.target as Node;
            if (userMenuRef.current && !userMenuRef.current.contains(el)) setOpen(false);
            if (moreRef.current && !moreRef.current.contains(el)) setMoreOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // ✅ ESC key handler
    useEffect(() => {
        const esc = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
                setShowLogin(false);
                setShowDatepicker(false);
            }
        };
        document.addEventListener("keydown", esc);
        return () => document.removeEventListener("keydown", esc);
    }, []);

    const firstLetter =
        user?.displayName?.charAt(0).toUpperCase() ||
        user?.email?.charAt(0).toUpperCase() ||
        "";

    return (
        <>
            {/* 🟤 NAVBAR SECTION */}
            <header
                className={`group fixed top-0 w-full z-50 transition-all duration-500 backdrop-blur-md ${scrolled
                    ? "bg-[#fff8f1]/95 shadow-md border-b border-[#d8b996]/50"
                    : "relative bg-ghotul-gradient text-white shadow-[0_4px_20px_rgba(123,58,21,0.35)]"
                    }`}
            >
                <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-2 lg:px-10">
                    {/* ✅ Logo */}
                    <Link
                        href="/"
                        aria-label="Ghotul Home"
                        className="text-3xl font-extrabold tracking-wide flex items-center text-[#8B3B0F]"
                    >
                        <span className="mr-0">G</span>
                        <div className="relative w-[40px] h-[50px] flex items-start contrast-125" aria-hidden>
                            <div className="w-[8px] ml-2 h-[80%] bg-[#8B3B0F] rounded-[4px]" />
                            <div className="absolute ml-4 top-[45%] left-0 w-[30px] h-[8px] bg-[#8B3B0F]" />
                            <div className="absolute top-[33%] left-[17px] w-[8px] h-[5px] bg-[#8B3B0F] rounded-t-full z-10" />
                        </div>
                        <div className="w-[8px] mr-1 left-[19px] h-[30px] bg-[#8B3B0F] rounded-[4px]" />
                        <span className="mr-1">O</span>
                        <span className="mr-1">T</span>
                        <span className="mr-1">U</span>
                        <span className="mr-1">L</span>
                    </Link>

                    {/* ✅ Desktop Menu */}
                    <ul
                        className={`hidden md:flex items-center gap-8 uppercase transition-all duration-300 ${scrolled ? "text-[#8B3B0F]" : "text-white"
                            }`}
                    >
                        {mainLinks.map((item) => (
                            <li key={item.label}>
                                <Link
                                    href={item.href}
                                    className="relative hover:text-[#8B3B0F] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#8B3B0F] hover:after:w-full after:transition-all after:duration-200"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* ✅ More Dropdown */}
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


                    {/* ✅ Desktop Right Side */}
                    <div className={`hidden md:flex items-center gap-10 ${scrolled ? "text-[#8B3B0F]" : "text-white"}`}>
                        {user && showUserMenu ? (
                            <div ref={userMenuRef} className="relative">
                                <button
                                    onClick={() => setOpen((prev) => !prev)}
                                    className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:scale-[1.05]"
                                >
                                    {firstLetter}
                                </button>
                                {open && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                                        <p className="px-4 py-2 text-gray-800 text-sm font-semibold">{user.displayName || user.email}</p>
                                        <hr />
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button onClick={() => setShowLogin(true)} className="hover:text-[#8B3B0F]">
                                Login / Join
                            </button>
                        )}

                        <button
                            onClick={() => setShowDatepicker(true)}
                            className="rounded-lg brown-bg px-6 py-2 font-bold text-white shadow-md hover:scale-[1.05] transition"
                        >
                            Book a Stay
                        </button>
                    </div>

                    {/* ✅ Mobile Menu Button */}
                    <div className="flex md:hidden items-center gap-4">
                        <button onClick={() => setMenuOpen((p) => !p)} className="text-3xl focus:outline-none z-50">
                            {menuOpen ? (
                                <XMarkIcon className="h-8 w-8 text-[#8B3B0F] bg-white rounded-full" />
                            ) : (
                                <Bars3Icon className={`h-8 w-8 ${scrolled ? "text-[#8B3B0F]" : "text-white"}`} />
                            )}
                        </button>
                    </div>
                </nav>
            </header>

            {/* ✅ Modals */}
            {showDatepicker && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
                    <div className="light-brown-bg rounded-2xl p-6 w-full max-w-7xl relative shadow-xl">
                        <button onClick={() => setShowDatepicker(false)} className="absolute top-4 right-4 text-2xl text-gray-600">
                            <IoMdClose />
                        </button>
                        <h2 className="text-2xl font-bold brown-text mb-6 text-center">Room Availability Calendar</h2>
                        <div className="max-h-[80vh] overflow-y-auto">
                            <AvailabilityCalendar onBookingComplete={() => setShowDatepicker(false)} user={user} />
                        </div>
                    </div>
                </div>
            )}

            {popupMessage && <Popup message={popupMessage} type={popupType} onClose={() => setPopupMessage(null)} />}

            {showLogin && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

                    {/* FULLSCREEN LOGIN WRAPPER */}
                    <div className="bg-white w-full h-full relative shadow-xl overflow-hidden">

                        {/* RIGHT BACK BUTTON */}
                        <button
                            onClick={() => setShowLogin(false)}
                            className="absolute top-4 right-4 flex items-center gap-2 text-[#7b4b2a] font-semibold
                           bg-white/80 backdrop-blur-sm border border-[#d7c3ad] px-4 py-2 rounded-full 
                           shadow-sm hover:bg-[#f4ece5] transition-all z-50"
                        >
                            Back →
                        </button>

                        {/* LOGIN COMPONENT */}
                        <LoginPage onLoginSuccess={() => setShowLogin(false)} />
                    </div>

                </div>
            )}


            {/* ✅ MOBILE MENU */}
            {menuOpen && (
                <div className="fixed top-0 left-0 w-[80%] max-w-xs h-full bg-white z-50 shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideIn">
                    <div className="p-6 border-b border-gray-200">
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
                                        <button
                                            onClick={handleLogout}
                                            className="text-sm bg-[#8B3B0F] text-white rounded-full px-3 py-1 mt-1 hover:bg-[#A34717] transition"
                                        >
                                            Logout
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => {
                                                setMenuOpen(false);
                                                setShowLogin(true);
                                            }}
                                            className="text-sm bg-[#8B3B0F] text-white rounded-full px-3 py-1 mt-2 hover:bg-[#A34717] transition"
                                        >
                                            Login / Join
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 p-6 overflow-y-auto">
                        <p className="font-semibold text-gray-700 mb-2 border-b border-gray-100 pb-1">🏠 Our Offerings</p>
                        <ul className="ml-6 mt-2 space-y-2 text-gray-600">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/rooms">Rooms</Link></li>
                            <li><Link href="/Traditions">Ghotul Traditions</Link></li>
                            <li><Link href="/Destinations">Destinations</Link></li>
                            <li><Link href="/blogs">Blogs</Link></li>
                        </ul>

                        <p className="font-semibold text-gray-700 mt-6 mb-2 border-b border-gray-100 pb-1">ℹ️ About Us</p>
                        <ul className="ml-6 mt-2 space-y-2 text-gray-600">
                            <li><Link href="/Contact">Contact Us</Link></li>
                            <li><Link href="/FAQ">FAQ</Link></li>
                            <li><Link href="/Review">Ratings & Reviews</Link></li>
                            <li><Link href="/TermsConditions">Terms & Conditions</Link></li>
                            <li><Link href="/privacyPolicy">Privacy Policy</Link></li>
                        </ul>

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

                        <button
                            onClick={() => {
                                setMenuOpen(false);
                                setShowDatepicker(true);
                            }}
                            className="w-full mt-3 bg-[#8B3B0F] text-white py-2 rounded-lg font-semibold hover:bg-[#A34717] transition-all"
                        >
                            Book a Stay
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}


