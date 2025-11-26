// /* eslint-disable @next/next/no-img-element */
// // "use client";
// // import React, { useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/solid";

// // const Page1 = () => {
// //     const [searchOpen, setSearchOpen] = useState(false);
// //     const [query, setQuery] = useState("");
// //     const router = useRouter();

// //     const suggestions = [
// //         { name: "Rooms", path: "/Rooms" },
// //         { name: "Events", path: "/Eventss" },
// //         { name: "Traditions", path: "/Traditions" },
// //         { name: "Destinations", path: "/Blogs" },
// //         { name: "Blogs", path: "/Blogs" },
// //         { name: "Contact", path: "/Contact" },
// //     ];

// //     const handleSearch = () => {
// //         const match = suggestions.find((item) =>
// //             item.name.toLowerCase().includes(query.toLowerCase())
// //         );
// //         if (match) {
// //             router.push(match.path);
// //             setQuery("");
// //             setSearchOpen(false);
// //         }
// //     };

// //     return (
// //         <div className="w-full min-h-screen relative overflow-hidden">
// //             {/* Background video */}
// //             <video
// //                 autoPlay
// //                 loop
// //                 muted
// //                 playsInline
// //                 className="w-full h-full object-cover absolute inset-0"
// //                 controls
// //             >
// //                 {/* Video source */}
// //                 <source src="/videos/wshbtaj.mp4" type="video/mp4" />

// //                 {/* Captions for accessibility */}
// //                 <track
// //                     src="/videos/wshbtaj-captions.vtt"
// //                     kind="captions"
// //                     srcLang="en"
// //                     label="English"
// //                     default
// //                 />

// //                 {/* Fallback content for unsupported browsers */}
// //                 Your browser does not support the video tag. You can <a href="/videos/wshbtaj.mp4">download the video</a> instead.
// //             </video>


// //             {/* Overlay */}
// //             <div className="absolute inset-0 bg-black/40"></div>

// //             {/* Floating Circle Search Button */}
// //             {!searchOpen && (
// //                 <button
// //                     onClick={() => setSearchOpen(true)}
// //                     className="absolute bottom-6 left-1/2 -translate-x-1/2 brown-bg p-4 rounded-full shadow-lg hover:scale-110 transition"
// //                     aria-label="Open search"
// //                 >
// //                     <MagnifyingGlassIcon className="h-6 w-6 text-white" />
// //                 </button>
// //             )}

// //             {/* Search Bar */}
// //             {searchOpen && (
// //                 <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-xl shadow-lg p-4 transition">
// //                     {/* Close button */}
// //                     <button
// //                         onClick={() => {
// //                             setSearchOpen(false);
// //                             setQuery("");
// //                         }}
// //                         className="absolute -top-3 -right-3 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700"
// //                     >
// //                         <XMarkIcon className="h-4 w-4" />
// //                     </button>

// //                     {/* Input */}
// //                     <div className="relative w-full">
// //                         <input
// //                             type="text"
// //                             value={query}
// //                             onChange={(e) => setQuery(e.target.value)}
// //                             placeholder="Search here..."
// //                             className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
// //                             onKeyDown={(e) => e.key === "Enter" && handleSearch()}
// //                         />
// //                         <button
// //                             onClick={handleSearch}
// //                             className="absolute right-2 top-1/2 transform -translate-y-1/2 brown-bg text-white hover:bg-brown-600 p-2 rounded-full shadow-md transition hover:scale-110"
// //                             aria-label="Open search"
// //                         >
// //                             <MagnifyingGlassIcon className="h-5 w-5" />
// //                         </button>
// //                     </div>

// //                     {/* Suggestions */}
// //                     <ul className="mt-3 space-y-2">
// //                         {suggestions
// //                             .filter((item) =>
// //                                 item.name.toLowerCase().includes(query.toLowerCase())
// //                             )
// //                             .map((item, index) => (
// //                                 <li
// //                                     key={index}
// //                                     onClick={() => {
// //                                         router.push(item.path);
// //                                         setSearchOpen(false);
// //                                         setQuery("");
// //                                     }}
// //                                     className="px-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
// //                                 >
// //                                     {item.name}
// //                                 </li>
// //                             ))}
// //                     </ul>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // };

// // export default Page1;


// "use client";
// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/solid";

// const slides = [
//     "/Images/slide/1.png",
//     "/Images/slide/2.png",
//     "/Images/slide/3.png",
//     "/Images/slide/4.png",
//     "/Images/slide/5.png",
//     "/Images/slide/6.png",
//     "/Images/slide/7.png",
//     "/Images/slide/3.png",
// ];

// const Page1 = () => {
//     const [searchOpen, setSearchOpen] = useState(false);
//     const [query, setQuery] = useState("");
//     const [currentSlide, setCurrentSlide] = useState(0);
//     const router = useRouter();

//     const suggestions = [
//         { name: "Rooms", path: "/Rooms" },
//         { name: "Events", path: "/Eventss" },
//         { name: "Traditions", path: "/Traditions" },
//         { name: "Destinations", path: "/Blogs" },
//         { name: "Blogs", path: "/Blogs" },
//         { name: "Contact", path: "/Contact" },
//     ];

//     // Slideshow effect
//     useEffect(() => {
//         const interval = setInterval(() => {
//             setCurrentSlide((prev) => (prev + 1) % slides.length);
//         }, 5000); // 5 seconds per slide
//         return () => clearInterval(interval);
//     }, []);

//     const handleSearch = () => {
//         const match = suggestions.find((item) =>
//             item.name.toLowerCase().includes(query.toLowerCase())
//         );
//         if (match) {
//             router.push(match.path);
//             setQuery("");
//             setSearchOpen(false);
//         }
//     };

//     return (
//         <div className="w-full min-h-screen relative overflow-hidden">
//             {/* Slideshow */}
//             {slides.map((slide, index) => (
//                 <div
//                     key={index}
//                     className={`absolute inset-0 w-full h-full transition-opacity duration-[1200ms] ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
//                         }`}
//                 >
//                     <img
//                         src={slide}
//                         alt={`Background ${index + 1}`}
//                         className="w-full h-full object-cover filter brightness-90 saturate-125 contrast-110"
//                     />
//                     <div className="absolute inset-0 bg-black/10"></div>
//                 </div>
//             ))}

//             {/* Dark overlay */}
//             <div className="absolute inset-0 bg-black/20"></div>

//             {/* Floating Circle Search Button */}
//             {!searchOpen && (
//                 <button
//                     onClick={() => setSearchOpen(true)}
//                     className="
//     absolute 
//     bottom-20 sm:bottom-10 md:bottom-6 lg:bottom-6 
//     left-1/2 -translate-x-1/2 
//     brown-bg p-4 rounded-full 
//     shadow-lg border border-transparent border-white 
//     hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] 
//     hover:opacity-95 hover:scale-110 
//     transition-all duration-300 ease-in-out
//   "
//                     aria-label="Open search"
//                 >
//                     <MagnifyingGlassIcon className="h-6 w-6 text-white" />
//                 </button>


//             )}

//             {/* Search Bar */}
//             {searchOpen && (
//                 <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-xl shadow-lg p-4 transition">
//                     {/* Close button */}
//                     <button
//                         onClick={() => {
//                             setSearchOpen(false);
//                             setQuery("");
//                         }}
//                         className="absolute -top-3 -right-3 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700"
//                     >
//                         <XMarkIcon className="h-4 w-4" />
//                     </button>

//                     {/* Input */}
//                     <div className="relative w-full">
//                         <input
//                             type="text"
//                             value={query}
//                             onChange={(e) => setQuery(e.target.value)}
//                             placeholder="Search here..."
//                             className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//                         />
//                         <button
//                             onClick={handleSearch}
//                             className="absolute right-2 top-1/2 transform -translate-y-1/2 brown-bg text-white hover:bg-brown-600 p-2 rounded-full shadow-md transition hover:scale-110"
//                             aria-label="Open search"
//                         >
//                             <MagnifyingGlassIcon className="h-5 w-5" />
//                         </button>
//                     </div>

//                     {/* Suggestions */}
//                     <ul className="mt-3 space-y-2">
//                         {suggestions
//                             .filter((item) =>
//                                 item.name.toLowerCase().includes(query.toLowerCase())
//                             )
//                             .map((item, index) => (
//                                 <li
//                                     key={index}
//                                     onClick={() => {
//                                         router.push(item.path);
//                                         setSearchOpen(false);
//                                         setQuery("");
//                                     }}
//                                     className="px-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer"
//                                 >
//                                     {item.name}
//                                 </li>
//                             ))}
//                     </ul>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Page1;



"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/solid";

const slides = [
    "/Images/slide/1.png",
    "/Images/slide/2.png",
    "/Images/slide/3.png",
    "/Images/slide/4.png",
    "/Images/slide/5.png",
    "/Images/slide/6.png",
    "/Images/slide/7.png",
    // "/Images/slide/01.jpg",
];

const Page1 = () => {
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [currentSlide, setCurrentSlide] = useState(0);
    const router = useRouter();

    const suggestions = [
        { name: "Rooms", path: "/Rooms" },
        { name: "Traditions", path: "/Traditions" },
        { name: "Destinations", path: "/Blogs" },
        { name: "Blogs", path: "/Blogs" },
        { name: "Contact", path: "/Contact" },
    ];

    // Slideshow effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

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
        <div className="w-full min-h-screen relative overflow-hidden">
            {/* Slideshow */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-[1200ms] ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <Image
                        src={slide}
                        alt={`Background ${index + 1}`}
                        fill
                        priority={index === 0}
                        quality={85}
                        className="object-cover filter brightness-100 saturate-125 contrast-110"
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-black/5" />
                    <div className="absolute top-0 left-0 w-full h-[30%] bg-gradient-to-b from-black/80 to-transparent" />
                </div>
            ))}
            {/* {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-[1200ms] ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
                        }`}
                >
                    <Image
                        src={slide}
                        alt={`Background ${index + 1}`}
                        fill
                        priority={index === 0}
                        quality={85}
                        className="object-cover filter brightness-110 saturate-125 contrast-110"
                        sizes="100vw"
                    />

                    {/* 🔥 Top Gradient Overlay for Navbar Visibility */}
                    {/* <div className="absolute top-0 left-0 w-full h-[35%] bg-gradient-to-b from-black/80 to-transparent" />

                </div>
            ))}  */}

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/5"></div>

            {/* Floating Circle Search Button */}
            {!searchOpen && (
                <button
                    onClick={() => setSearchOpen(true)}
                    className="
            absolute bottom-20 sm:bottom-10 md:bottom-6 lg:bottom-6 
            left-1/2 -translate-x-1/2 
            brown-bg p-4 rounded-full 
            shadow-lg border border-transparent border-white 
            hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] 
            hover:opacity-95 hover:scale-110 
            transition-all duration-300 ease-in-out
          "
                    aria-label="Open search"
                >
                    <MagnifyingGlassIcon className="h-6 w-6 text-white" />
                </button>
            )}

            {/* Search Bar */}
            {searchOpen && (
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-xl shadow-lg p-4 transition">
                    {/* Close button */}
                    <button
                        onClick={() => {
                            setSearchOpen(false);
                            setQuery("");
                        }}
                        className="absolute -top-3 -right-3 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700"
                    >
                        <XMarkIcon className="h-4 w-4" />
                    </button>

                    {/* Input */}
                    <div className="relative w-full">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search here..."
                            className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        />
                        <button
                            onClick={handleSearch}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 brown-bg text-white hover:bg-brown-600 p-2 rounded-full shadow-md transition hover:scale-110"
                            aria-label="Search"
                        >
                            <MagnifyingGlassIcon className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Suggestions */}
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
        </div>
    );
};

export default Page1;
