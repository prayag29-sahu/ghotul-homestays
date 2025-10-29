
// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import {
//     ChevronDownIcon,
//     ChevronUpIcon,
//     Bars3Icon,
//     XMarkIcon,
// } from "@heroicons/react/24/solid";
// import { IoMdClose } from "react-icons/io";
// import AvailabilityCalendar from "../Pages/AvailabilityCalander";
// import { User } from "firebase/auth";
// import { signOut } from "firebase/auth";
// import { auth } from "../../firebase";
// import { useRouter } from "next/navigation";
// import LoginPage from "../Pages/Login";
// import Popup from "../Navbar/Popup";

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

//     const router = useRouter();

//     useEffect(() => {
//         const handleScroll = () => setScrolled(window.scrollY > 50);
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const handleLogout = async () => {
//         try {
//             router.push("/");
//             await signOut(auth);
//             setPopupMessage("Logged out successfully");
//             setPopupType("success");
//         } catch (err) {
//             console.error(err);
//             setPopupMessage("Logout failed");
//             setPopupType("error");
//         }
//     };

//     const firstLetter =
//         user?.displayName?.charAt(0).toUpperCase() ||
//         user?.email?.charAt(0).toUpperCase() ||
//         "";

//     return (
//         <>
//             {/* Navbar */}
//             <header
//                 className={`group fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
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
//                         {/* G */}
//                         <span className="leading-none mr-0 text-[#8B3B0F]">G</span>

//                         {/* Custom H as Bed */}
//                         <div className="relative w-[40px] h-[50px] flex items-start contrast-125">
//                             {/* Left Leg */}
//                             <div className="w-[8px] ml-2 h-[80%] bg-[#8B3B0F] rounded-[4px]" />
//                             {/* Horizontal Bar */}
//                             <div className="absolute ml-4 top-[45%] left-0 w-[30px] h-[8px] bg-[#8B3B0F]" />
//                             {/* Pillow */}
//                             <div className="absolute top-[33%] left-[17px] w-[8px] h-[5px] bg-[#8B3B0F] rounded-t-full z-10" />
//                         </div>

//                         {/* Right Leg of H */}
//                         <div className="w-[8px] mr-1 left-[19px] h-[30px] bg-[#8B3B0F] rounded-[4px]" />

//                         {/* O T U L */}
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
//                             // { label: "Events", href: "/Eventss" },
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
//                         className={`relative cursor-pointer hidden md:flex items-center text-lg gap-1 text-white hover:text-[#8B3B0F] ${scrolled
//                             ? "text-lg brown-text"
//                             : "text-lg text-white group-hover:text-[#A34717]"
//                             }`}
//                         onMouseEnter={() => setMoreOpen(true)}
//                     >
//                         MORE
//                         {moreOpen ? (
//                             <ChevronUpIcon className="h-4 w-4" />
//                         ) : (
//                             <ChevronDownIcon className="h-4 w-4" />
//                         )}
//                     </li>


//                     {/* Hover Dropdown */}
//                     {moreOpen && (
//                         <div
//                             onMouseLeave={() => setMoreOpen(false)} className="absolute left-0 right-0 top-full bg-[#fdf9f3] shadow-md border-t border-gray-200 z-50 transition-all duration-300">
//                             <div className="flex flex-col md:flex-row p-6 gap-8">
//                                 {/* Left Image Section */}
//                                 <div className="hidden md:block w-[500px]">
//                                     <div
//                                         className="relative flex items-center justify-center h-[150px] sm:h-[200px] md:h-[250px] bg-cover bg-center rounded-lg overflow-hidden"
//                                         style={{ backgroundImage: `url('/Images/NavMain.png')` }}
//                                     >
//                                         <div className="absolute inset-0 bg-black/10"></div>
//                                     </div>
//                                 </div>

//                                 {/* Right Links Section */}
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
//                     <div
//                         className={`hidden md:flex items-center gap-10 transition-all duration-300 ${scrolled ? "text-lg brown-text" : "text-lg text-white"
//                             }`}
//                     >
//                         {user ? (
//                             <div className="relative inline-block text-left">
//                                 {/* Circle button */}
//                                 <button
//                                     aria-label="User menu"
//                                     onClick={() => setOpen((prev) => !prev)} // toggle only on click
//                                     className="w-10 h-10 rounded-full brown-bg text-white flex items-center justify-center font-bold hover:shadow-lg transition hover:scale-[1.05]"
//                                 >
//                                     {firstLetter}
//                                 </button>

//                                 {/* Dropdown */}
//                                 {open && (
//                                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
//                                         <div className="py-1">
//                                             <p className="px-4 py-2 text-gray-800 text-sm font-semibold">
//                                                 {user.displayName || user.email}
//                                             </p>
//                                             <hr />
//                                             <Link
//                                                 href="/"
//                                                 className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm"
//                                             >
//                                                 Home
//                                             </Link>

//                                             <button
//                                                 aria-label="Logout"
//                                                 onClick={handleLogout}
//                                                 className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold"
//                                             >
//                                                 Logout
//                                             </button>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <button
//                                 aria-label="Login"
//                                 onClick={() => setShowLogin(true)}
//                                 className={`relative cursor-pointer flex items-center text-lg gap-1 text-white hover:text-[#8B3B0F] ${scrolled
//                                     ? "text-lg brown-text"
//                                     : "text-lg text-white group-hover:text-[#A34717]"
//                                     }`}
//                             >
//                                 Login / Join
//                             </button>
//                         )}

//                         <button
//                             aria-label="Book a stay"
//                             onClick={() => setShowDatepicker(true)}
//                             className="rounded-lg brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md transition-transform duration-200 ease-in-out hover:scale-[1.05] hover:bg-[#8B3B0F]/90 hover:text-white"
//                         >
//                             Book a Stay
//                         </button>
//                     </div>

//                     {/* Mobile Right */}
//                     {/* <div className="flex md:hidden items-center gap-4">
//                         <button
//                             aria-label="Login"
//                             onClick={() => setShowLogin(true)}
//                             className={`font-dm hover:text-[#8B3B0F] ${scrolled ? "text-brown-700" : "text-white"
//                                 }`}
//                         >
//                             Login / Join
//                         </button>

//                         <button
//                             aria-label="open menu"
//                             onClick={() => setMenuOpen(!menuOpen)}
//                             className="text-3xl focus:outline-none"
//                         >
//                             {menuOpen ? (
//                                 <XMarkIcon className="h-8 w-8 brown-text rounded-full bg-white" />
//                             ) : (
//                                 <Bars3Icon
//                                     className={`h-8 w-8 ${scrolled ? "text-gray-800" : "text-white"
//                                         }`}
//                                 />
//                             )}
//                         </button>
//                     </div> */}
//                     {/* Mobile Right */}
//                     <div className="flex md:hidden items-center gap-4">
//                         {user ? (
//                             // Show avatar button on mobile like desktop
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
//                                             <p className="px-4 py-2 text-gray-800 text-sm font-semibold">
//                                                 {user.displayName || user.email}
//                                             </p>
//                                             <hr />
//                                             <Link
//                                                 href="/"
//                                                 className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm"
//                                                 onClick={() => setOpen(false)}
//                                             >
//                                                 Home
//                                             </Link>
//                                             <button
//                                                 aria-label="Logout"
//                                                 onClick={() => {
//                                                     handleLogout();
//                                                     setOpen(false);
//                                                 }}
//                                                 className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold"
//                                             >
//                                                 Logout
//                                             </button>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             // Show login button if no user
//                             <button
//                                 aria-label="Login"
//                                 onClick={() => setShowLogin(true)}
//                                 className={`font-dm hover:text-[#8B3B0F] ${scrolled ? "text-brown-700" : "text-white"
//                                     }`}
//                             >
//                                 Login / Join
//                             </button>
//                         )}

//                         <button
//                             aria-label="open menu"
//                             onClick={() => setMenuOpen(!menuOpen)}
//                             className="text-3xl focus:outline-none"
//                         >
//                             {menuOpen ? (
//                                 <XMarkIcon className="h-8 w-8 brown-text rounded-full bg-white" />
//                             ) : (
//                                 <Bars3Icon
//                                     className={`h-8 w-8 ${scrolled ? "text-gray-800" : "text-white"
//                                         }`}
//                                 />
//                             )}
//                         </button>
//                     </div>

//                 </nav>
//             </header>

//             {/* Availability calendar modal */}
//             {showDatepicker && (
//                 <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
//                     <div className="light-brown-bg rounded-2xl p-6 w-full max-w-6xl relative shadow-xl">
//                         <button
//                             aria-label="close availibility calander"
//                             onClick={() => setShowDatepicker(false)}
//                             className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
//                         >
//                             <IoMdClose />
//                         </button>

//                         <h2 className="text-2xl font-bold brown-text mb-6 text-center">
//                             Room Availability Calendar
//                         </h2>

//                         <div className="max-h-[70vh] overflow-y-auto">
//                             <AvailabilityCalendar
//                                 onBookingComplete={() => setShowDatepicker(false)}
//                             // user={undefined}
//                             />
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* Mobile Menu */}
//             {menuOpen && (
//                 <div className="fixed top-0 left-0 w-3/4 max-w-xs h-full bg-white z-50 shadow-lg p-6 overflow-y-auto">
//                     <ul className="flex flex-col gap-6 text-lg uppercase text-gray-800">
//                         {[
//                             { label: "Home", href: "/" },
//                             { label: "Ghotul Tradition", href: "/Traditions" },
//                             { label: "Rooms", href: "/rooms" },
//                             { label: "Blogs", href: "/blogs" },
//                             // { label: "Events", href: "/Eventss" },
//                             { label: "Destinations", href: "/Destinations" },
//                             { label: "Contact Us", href: "/Contact" },
//                             { label: "Ratings", href: "/Review" },
//                             // { label: "About Us", href: "/Traditions" },
//                             { label: "FAQ", href: "/FAQ" },
//                         ].map((item) => (
//                             <li key={item.label}>
//                                 <Link
//                                     href={item.href}
//                                     onClick={() => setMenuOpen(false)}
//                                     className="block py-2 px-3 rounded-lg hover:bg-[#8B3B0F]/10 hover:text-[#8B3B0F] transition-all duration-200"
//                                 >
//                                     {item.label}
//                                 </Link>
//                             </li>
//                         ))}
//                     </ul>

//                     <div className="mt-6">
//                         <button
//                             aria-label="Book a stay"
//                             onClick={() => {
//                                 setMenuOpen(false);
//                                 setShowDatepicker(true);
//                             }}
//                             className="block text-center w-full rounded-lg brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md hover:scale-[1.05] hover:bg-[#8B3B0F]/90 hover:text-white transition"
//                         >
//                             Book a Stay
//                         </button>
//                     </div>
//                 </div>
//             )}

//             {/* Popups */}
//             {popupMessage && (
//                 <Popup
//                     message={popupMessage}
//                     type={popupType}
//                     onClose={() => setPopupMessage(null)}
//                 />
//             )}

//             {/* Login Modal */}
//             {showLogin && (
//                 <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//                     <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
//                         <button
//                             aria-label="close login popup"
//                             onClick={() => setShowLogin(false)}
//                             className="absolute top-2 right-2 text-gray-600 hover:text-black"
//                         >
//                             ✕
//                         </button>
//                         <LoginPage onLoginSuccess={() => setShowLogin(false)} />
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// }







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
import LoginPage from "../Pages/Login";
import Popup from "./Popup";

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

    const firstLetter =
        user?.displayName?.charAt(0).toUpperCase() ||
        user?.email?.charAt(0).toUpperCase() ||
        "";

    return (
        <>
            <header
                className={`group fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? "bg-white shadow-md border-b border-slate-100"
                    : "bg-transparent hover:bg-[#fdf9f3] hover:brown-text hover:shadow-md hover:border-b hover:border-slate-100"
                    }`}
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
                        {user ? (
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
                            <button aria-label="Login" onClick={() => setShowLogin(true)} className={`font-dm hover:text-[#8B3B0F] ${scrolled ? "text-brown-700" : "text-white"}`}>
                                Login / Join
                            </button>
                        )}

                        <button aria-label="open menu" onClick={() => setMenuOpen(!menuOpen)} className="text-3xl focus:outline-none">
                            {menuOpen ? <XMarkIcon className="h-8 w-8 brown-text rounded-full bg-white" /> : <Bars3Icon className={`h-8 w-8 ${scrolled ? "text-gray-800" : "text-white"}`} />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Availability calendar modal */}
            {showDatepicker && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
                    <div className="light-brown-bg rounded-2xl p-6 w-full max-w-6xl relative shadow-xl">
                        <button aria-label="close availibility calander" onClick={() => setShowDatepicker(false)} className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl">
                            <IoMdClose />
                        </button>

                        <h2 className="text-2xl font-bold brown-text mb-6 text-center">Room Availability Calendar</h2>

                        <div className="max-h-[70vh] overflow-y-auto">
                            {/* Replace with your actual component */}
                            {/* <AvailabilityCalendar onBookingComplete={() => setShowDatepicker(false)} /> */}
                            <div className="p-6 text-center">Availability calendar component goes here.</div>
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

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="fixed top-0 left-0 w-3/4 max-w-xs h-full bg-white z-50 shadow-lg p-6 overflow-y-auto">
                    <ul className="flex flex-col gap-6 text-lg uppercase text-gray-800">
                        {[
                            { label: "Home", href: "/" },
                            { label: "Ghotul Tradition", href: "/Traditions" },
                            { label: "Rooms", href: "/rooms" },
                            { label: "Blogs", href: "/blogs" },
                            { label: "Destinations", href: "/Destinations" },
                            { label: "Contact Us", href: "/Contact" },
                            { label: "Ratings", href: "/Review" },
                            { label: "FAQ", href: "/FAQ" },
                        ].map((item) => (
                            <li key={item.label}>
                                <Link href={item.href} onClick={() => setMenuOpen(false)} className="block py-2 px-3 rounded-lg hover:bg-[#8B3B0F]/10 hover:text-[#8B3B0F] transition-all duration-200">{item.label}</Link>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-6">
                        <button aria-label="Book a stay" onClick={() => { setMenuOpen(false); setShowDatepicker(true); }} className="block text-center w-full rounded-lg brown-bg px-6 py-2 font-dm text-lg font-bold brown-text shadow-md hover:scale-[1.05] hover:bg-[#8B3B0F]/90 hover:text-white transition">Book a Stay</button>
                    </div>
                </div>
            )}
        </>
    );
}












// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import {
//     ChevronDownIcon,
//     ChevronUpIcon,
//     Bars3Icon,
//     XMarkIcon,
// } from "@heroicons/react/24/solid";
// import { IoMdClose } from "react-icons/io";
// import AvailabilityCalendar from "../Pages/AvailabilityCalander";
// import { User } from "firebase/auth";
// import { signOut } from "firebase/auth";
// import { auth } from "../../firebase";
// import { useRouter } from "next/navigation";
// import LoginPage from "@/components/Pages/Login";
// import Popup from "../Navbar/Popup";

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

//     const router = useRouter();

//     useEffect(() => {
//         const handleScroll = () => setScrolled(window.scrollY > 50);
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const handleLogout = async () => {
//         try {
//             router.push("/");
//             await signOut(auth);
//             setPopupMessage("Logged out successfully");
//             setPopupType("success");
//         } catch (err) {
//             console.error(err);
//             setPopupMessage("Logout failed");
//             setPopupType("error");
//         }
//     };

//     const firstLetter =
//         user?.displayName?.charAt(0).toUpperCase() ||
//         user?.email?.charAt(0).toUpperCase() ||
//         "";

//     return (
//         <>
//             {/* Navbar */}
//             <header
//                 className={`group fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
//                         ? "bg-white shadow-md border-b border-slate-100"
//                         : "bg-transparent hover:bg-[#fdf9f3] hover:shadow-md hover:border-b hover:border-slate-100"
//                     }`}
//             >
//                 <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-10 transition-all duration-300">
//                     {/* Left: Logo */}
//                     <Link
//                         href="/"
//                         className="text-3xl font-extrabold tracking-wide flex items-center text-[#8B3B0F]"
//                     >
//                         <span className="mr-0">G</span>
//                         <div className="relative w-[40px] h-[50px] flex items-start contrast-125">
//                             <div className="w-[8px] ml-2 h-[80%] bg-[#8B3B0F] rounded-[4px]" />
//                             <div className="absolute ml-4 top-[45%] left-0 w-[30px] h-[8px] bg-[#8B3B0F]" />
//                             <div className="absolute top-[33%] left-[17px] w-[8px] h-[5px] bg-[#8B3B0F] rounded-t-full z-10" />
//                         </div>
//                         <div className="w-[8px] mr-1 left-[19px] h-[30px] bg-[#8B3B0F] rounded-[4px]" />
//                         <span className="mr-1">O</span>
//                         <span className="mr-1">T</span>
//                         <span className="mr-1">U</span>
//                         <span className="mr-1">L</span>
//                     </Link>

//                     {/* Desktop Menu */}
//                     <ul
//                         className={`hidden md:flex items-center gap-8 uppercase transition-all duration-300 ${scrolled
//                                 ? "text-lg text-[#8B3B0F]"
//                                 : "text-lg text-white group-hover:text-[#A34717]"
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
//                                     className="relative hover:text-[#8B3B0F] hover:after:w-full after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#8B3B0F] after:transition-all after:duration-200"
//                                 >
//                                     {item.label}
//                                 </Link>
//                             </li>
//                         ))}

//                         {/* More Dropdown (Desktop Only) */}
//                         <li
//                             className="relative cursor-pointer flex items-center gap-1"
//                             onMouseEnter={() => setMoreOpen(true)}
//                             onMouseLeave={() => setMoreOpen(false)}
//                         >
//                             MORE
//                             {moreOpen ? (
//                                 <ChevronUpIcon className="h-4 w-4" />
//                             ) : (
//                                 <ChevronDownIcon className="h-4 w-4" />
//                             )}

//                             {moreOpen && (
//                                 <div className="absolute left-0 top-full bg-[#fdf9f3] shadow-md border-t border-gray-200 z-50 mt-2 rounded-md p-4 grid grid-cols-2 gap-4">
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
//                                             className="text-gray-800 hover:text-[#8B3B0F] text-base transition"
//                                         >
//                                             {item.label}
//                                         </Link>
//                                     ))}
//                                 </div>
//                             )}
//                         </li>
//                     </ul>

//                     {/* Right (Desktop) */}
//                     <div className="hidden md:flex items-center gap-6">
//                         {user ? (
//                             <div className="relative inline-block text-left">
//                                 <button
//                                     onClick={() => setOpen((prev) => !prev)}
//                                     className="w-10 h-10 rounded-full bg-[#8B3B0F] text-white flex items-center justify-center font-bold hover:shadow-lg transition"
//                                 >
//                                     {firstLetter}
//                                 </button>
//                                 {open && (
//                                     <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
//                                         <div className="py-1">
//                                             <p className="px-4 py-2 text-gray-800 text-sm font-semibold">
//                                                 {user.displayName || user.email}
//                                             </p>
//                                             <hr />
//                                             <Link
//                                                 href="/"
//                                                 className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm"
//                                             >
//                                                 Home
//                                             </Link>
//                                             <button
//                                                 onClick={handleLogout}
//                                                 className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm font-semibold"
//                                             >
//                                                 Logout
//                                             </button>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <button
//                                 onClick={() => setShowLogin(true)}
//                                 className={`text-lg hover:text-[#8B3B0F] ${scrolled ? "text-[#8B3B0F]" : "text-white"
//                                     }`}
//                             >
//                                 Login / Join
//                             </button>
//                         )}

//                         <button
//                             onClick={() => setShowDatepicker(true)}
//                             className="rounded-lg bg-[#8B3B0F] text-white px-6 py-2 font-semibold hover:bg-[#A34717]"
//                         >
//                             Book a Stay
//                         </button>
//                     </div>

//                     {/* Mobile Right */}
//                     <div className="flex md:hidden items-center gap-3">
//                         <button
//                             onClick={() => setShowLogin(true)}
//                             className={`font-dm hover:text-[#8B3B0F] ${scrolled ? "text-[#8B3B0F]" : "text-white"
//                                 }`}
//                         >
//                             Login / Join
//                         </button>
//                         <button onClick={() => setMenuOpen(!menuOpen)}>
//                             {menuOpen ? (
//                                 <XMarkIcon className="h-8 w-8 text-[#8B3B0F]" />
//                             ) : (
//                                 <Bars3Icon
//                                     className={`h-8 w-8 ${scrolled ? "text-gray-800" : "text-white"
//                                         }`}
//                                 />
//                             )}
//                         </button>
//                     </div>
//                 </nav>
//             </header>

//             {/* Mobile Sidebar Menu */}
//             {menuOpen && (
//                 <div className="fixed top-0 left-0 w-[80%] max-w-xs h-full bg-[#faf6f2] z-50 shadow-lg p-6 overflow-y-auto transition-transform duration-300">
//                     <ul className="flex flex-col gap-5 text-gray-800 text-base">
//                         {[
//                             { label: "Home", href: "/" },
//                             { label: "Ghotul Tradition", href: "/Traditions" },
//                             { label: "Rooms", href: "/rooms" },
//                             { label: "Blogs", href: "/blogs" },
//                             { label: "Events", href: "/Eventss" },
//                             { label: "Destinations", href: "/Destinations" },
//                             { label: "Contact Us", href: "/Contact" },
//                             { label: "Ratings", href: "/Review" },
//                             { label: "FAQ", href: "/FAQ" },
//                         ].map((item) => (
//                             <li key={item.label}>
//                                 <Link
//                                     href={item.href}
//                                     onClick={() => setMenuOpen(false)}
//                                     className="block py-2 px-3 rounded-md hover:bg-[#8B3B0F]/10 hover:text-[#8B3B0F] transition"
//                                 >
//                                     {item.label}
//                                 </Link>
//                             </li>
//                         ))}
//                     </ul>

//                     <div className="mt-6">
//                         <button
//                             onClick={() => {
//                                 setMenuOpen(false);
//                                 setShowDatepicker(true);
//                             }}
//                             className="block text-center w-full rounded-lg bg-[#8B3B0F] text-white px-6 py-2 font-semibold hover:bg-[#A34717]"
//                         >
//                             BOOK
//                         </button>
//                     </div>
//                 </div>
//             )}

//             {/* Availability Calendar */}
//             {showDatepicker && (
//                 <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
//                     <div className="bg-white rounded-2xl p-6 w-full max-w-6xl relative shadow-xl">
//                         <button
//                             onClick={() => setShowDatepicker(false)}
//                             className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
//                         >
//                             <IoMdClose />
//                         </button>
//                         <h2 className="text-2xl font-bold text-[#8B3B0F] mb-6 text-center">
//                             Room Availability Calendar
//                         </h2>
//                         <div className="max-h-[70vh] overflow-y-auto">
//                             <AvailabilityCalendar
//                                 onBookingComplete={() => setShowDatepicker(false)}
//                             />
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* Login Modal */}
//             {showLogin && (
//                 <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//                     <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
//                         <button
//                             onClick={() => setShowLogin(false)}
//                             className="absolute top-2 right-2 text-gray-600 hover:text-black"
//                         >
//                             ✕
//                         </button>
//                         <LoginPage onLoginSuccess={() => setShowLogin(false)} />
//                     </div>
//                 </div>
//             )}

//             {/* Popup Messages */}
//             {popupMessage && (
//                 <Popup
//                     message={popupMessage}
//                     type={popupType}
//                     onClose={() => setPopupMessage(null)}
//                 />
//             )}
//         </>
//     );
// }
