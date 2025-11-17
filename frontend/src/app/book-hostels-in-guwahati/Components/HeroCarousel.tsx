// // // 1st corrected version fill optimized

// // "use client";
// // import { useState, useEffect } from "react";
// // import Image from "next/image";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { FaWifi, FaUtensils, FaTv, FaParking } from "react-icons/fa";
// // import { BsSnow } from "react-icons/bs";
// // import { GiPineTree } from "react-icons/gi";


// // const slides = [
// //     { desktop: "/Images/slide/1.png", mobile: "/Images/slide/1.png" },
// //     { desktop: "/Images/slide/2.png", mobile: "/Images/slide/2.png" },
// //     { desktop: "/Images/slide/3.png", mobile: "/Images/slide/3.png" },
// // ];



// // export default function HeroCarousel() {
// //     const [current, setCurrent] = useState(0);

// //     useEffect(() => {
// //         const timer = setInterval(() => {
// //             setCurrent((prev) => (prev + 1) % slides.length);
// //         }, 4000);
// //         return () => clearInterval(timer);
// //     }, []);

// //     return (
// //         <div className="relative w-full h-[35vh] sm:h-[55vh] overflow-hidden -mt-7 ">
// //             {/* Carousel */}
// //             <AnimatePresence>
// //                 {slides.map(
// //                     (slide, i) =>
// //                         i === current && (
// //                             <motion.div
// //                                 key={i}
// //                                 initial={{ opacity: 0 }}
// //                                 animate={{ opacity: 1 }}
// //                                 exit={{ opacity: 0 }}
// //                                 transition={{ duration: 1 }}
// //                                 className="absolute inset-0"
// //                             >
// //                                 <Image
// //                                     src={slide.desktop}
// //                                     alt="Ghotul Homestay"
// //                                     fill
// //                                     className="object-cover"
// //                                     priority
// //                                 />
// //                                 <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
// //                             </motion.div>
// //                         )
// //                 )}
// //             </AnimatePresence>

// //             <motion.div
// //                 initial={{ y: 50, opacity: 0 }}
// //                 animate={{ y: 0, opacity: 1 }}
// //                 transition={{ duration: 0.6, delay: 0.5 }}
// //                 className="
// //     absolute bottom-0 w-full h-14
// //     flex justify-around sm:justify-center gap-6 sm:gap-12 items-center
// //     backdrop-blur-lg
// //     bg-gradient-to-r from-white/35 via-[#fdf5ec]/30 to-white/35
// //     border-t border-[#8B3B0F]/20
// //     shadow-[0_-2px_15px_rgba(139,59,15,0.1)]
// //     text-[#8B3B0F] font-semibold
// //     rounded-t-2xl
// //   "
// //             >
// //                 {[
// //                     { icon: <FaTv />, label: "TV" },
// //                     { icon: <FaParking />, label: "Parking" },
// //                     { icon: <FaWifi />, label: "WiFi" },
// //                     { icon: <BsSnow />, label: "AC" },
// //                     { icon: <FaUtensils />, label: "Kitchen" },
// //                     { icon: <GiPineTree />, label: "Garden" },
// //                 ].map((item, idx) => (
// //                     <motion.div
// //                         key={idx}
// //                         whileHover={{
// //                             scale: 1.2,
// //                             y: -3,
// //                             textShadow: "0 0 10px rgba(139,59,15,0.4)",
// //                         }}
// //                         transition={{ type: "spring", stiffness: 250 }}
// //                         className="flex flex-col items-center gap-0.5 text-xs sm:text-sm relative"
// //                     >
// //                         <div className="text-xl sm:text-2xl">{item.icon}</div>
// //                         <p className="font-medium">{item.label}</p>
// //                     </motion.div>
// //                 ))}
// //             </motion.div>


// //         </div>
// //     );
// // }









// "use client";

// import { useState, useEffect, useMemo } from "react";
// import Image from "next/image";
// import dynamic from "next/dynamic";
// import { motion, AnimatePresence } from "framer-motion";

// // ✅ Lazy-load heavy icon components
// const FaWifi = dynamic(() => import("react-icons/fa").then((mod) => mod.FaWifi), { ssr: false });
// const FaUtensils = dynamic(() => import("react-icons/fa").then((mod) => mod.FaUtensils), { ssr: false });
// const FaTv = dynamic(() => import("react-icons/fa").then((mod) => mod.FaTv), { ssr: false });
// const FaParking = dynamic(() => import("react-icons/fa").then((mod) => mod.FaParking), { ssr: false });
// const BsSnow = dynamic(() => import("react-icons/bs").then((mod) => mod.BsSnow), { ssr: false });
// const GiPineTree = dynamic(() => import("react-icons/gi").then((mod) => mod.GiPineTree), { ssr: false });

// const slides = [
//     { desktop: "/Images/slide/1.jpeg", mobile: "/Images/slide/1.jpeg" },
//     { desktop: "/Images/slide/2.jpeg", mobile: "/Images/slide/2.jpeg" },
//     { desktop: "/Images/slide/7.jpeg", mobile: "/Images/slide/7.jpeg" },
// ];

// export default function HeroCarousel() {
//     const [current, setCurrent] = useState(0);

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrent((prev) => (prev + 1) % slides.length);
//         }, 4000);
//         return () => clearInterval(timer);
//     }, []);

//     // ✅ Memoize icons (prevents re-render every interval)
//     const features = useMemo(
//         () => [
//             { icon: <FaTv />, label: "TV" },
//             { icon: <FaParking />, label: "Parking" },
//             { icon: <FaWifi />, label: "WiFi" },
//             { icon: <BsSnow />, label: "AC" },
//             { icon: <FaUtensils />, label: "Kitchen" },
//             { icon: <GiPineTree />, label: "Garden" },
//         ],
//         []
//     );

//     return (
//         <div className="relative -mt-23 w-full h-[35vh] sm:h-[55vh] overflow-hidden -mt-7">
//             {/* ✅ Optimized Carousel */}
//             <AnimatePresence>
//                 {slides.map(
//                     (slide, i) =>
//                         i === current && (
//                             <motion.div
//                                 key={i}
//                                 initial={{ opacity: 0 }}
//                                 animate={{ opacity: 1 }}
//                                 exit={{ opacity: 0 }}
//                                 transition={{ duration: 0.3, ease: "easeOut" }}
//                                 className="absolute inset-0"
//                             >
//                                 <Image
//                                     src={slide.desktop}
//                                     alt="Ghotul Homestay"
//                                     fill
//                                     priority={i === 0} // 👈 first image prioritized
//                                     sizes="100vw"
//                                 />

//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
//                             </motion.div>
//                         )
//                 )}
//             </AnimatePresence>

//             {/* ✅ Feature Icons */}
//             <motion.div
//                 initial={{ y: 30, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.5, delay: 0.4 }}
//                 className="
//           absolute bottom-0 w-full h-14
//           flex justify-around sm:justify-center gap-6 sm:gap-12 items-center
//           backdrop-blur-lg bg-gradient-to-r from-white/35 via-[#fdf5ec]/30 to-white/35
//           border-t border-[#8B3B0F]/20
//           shadow-[0_-2px_15px_rgba(139,59,15,0.1)]
//           text-[#8B3B0F] font-semibold rounded-t-2xl
//         "
//             >
//                 {features.map((item, idx) => (
//                     <motion.div
//                         key={idx}
//                         whileHover={{
//                             scale: 1.1,
//                             y: -2,
//                             transition: { type: "spring", stiffness: 250 },
//                         }}
//                         className="flex flex-col items-center gap-0.5 text-xs sm:text-sm relative"
//                     >
//                         <div className="text-xl sm:text-2xl">{item.icon}</div>
//                         <p className="font-medium">{item.label}</p>
//                     </motion.div>
//                 ))}
//             </motion.div>
//         </div>
//     );
// }




"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

// Lazy-loaded icons
const FaWifi = dynamic(() => import("react-icons/fa").then((mod) => mod.FaWifi), { ssr: false });
const FaUtensils = dynamic(() => import("react-icons/fa").then((mod) => mod.FaUtensils), { ssr: false });
const FaTv = dynamic(() => import("react-icons/fa").then((mod) => mod.FaTv), { ssr: false });
const FaParking = dynamic(() => import("react-icons/fa").then((mod) => mod.FaParking), { ssr: false });
const BsSnow = dynamic(() => import("react-icons/bs").then((mod) => mod.BsSnow), { ssr: false });
const GiPineTree = dynamic(() => import("react-icons/gi").then((mod) => mod.GiPineTree), { ssr: false });

const slides = [
    { desktop: "/Images/slide/1.jpeg", mobile: "/Images/slide/1.jpeg" },
    { desktop: "/Images/slide/2.jpeg", mobile: "/Images/slide/2.jpeg" },
    { desktop: "/Images/slide/7.jpeg", mobile: "/Images/slide/7.jpeg" },
];

export default function HeroCarousel() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(
            () => setCurrent((prev) => (prev + 1) % slides.length),
            4000
        );
        return () => clearInterval(timer);
    }, []);

    const features = useMemo(
        () => [
            { icon: <FaTv />, label: "TV" },
            { icon: <FaParking />, label: "Parking" },
            { icon: <FaWifi />, label: "WiFi" },
            { icon: <BsSnow />, label: "AC" },
            { icon: <FaUtensils />, label: "Kitchen" },
            { icon: <GiPineTree />, label: "Garden" },
        ],
        []
    );

    return (
        <>

            {/* ===========================
          MOBILE VIEW (UNCHANGED)
      ============================ */}
            <div className="relative -mt-24 md:hidden w-full h-[35vh] overflow-hidden -mt-7">
                <AnimatePresence>
                    {slides.map(
                        (slide, i) =>
                            i === current && (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={slide.mobile}
                                        alt="Ghotul Homestay"
                                        fill
                                        priority={i === 0}
                                        sizes="100vw"
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                </motion.div>
                            )
                    )}
                </AnimatePresence>

                {/* Features bar */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="
            absolute bottom-0 w-full h-14 flex justify-around items-center
            backdrop-blur-lg bg-white/30 border-t border-[#8B3B0F]/20 text-[#8B3B0F]
            rounded-t-xl shadow-[0_-2px_15px_rgba(139,59,15,0.1)]
          "
                >
                    {features.map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 1.1 }}
                            className="flex flex-col items-center text-xs"
                        >
                            <div className="text-xl">{item.icon}</div>
                            <p className="font-medium">{item.label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* ===========================
          DESKTOP VIEW (NEW UI)
      ============================ */}
            <div className="relative -mt-24 hidden md:block w-full h-[70vh] lg:h-[85vh] overflow-hidden">

                {/* Background slider */}
                <AnimatePresence>
                    {slides.map(
                        (slide, i) =>
                            i === current && (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={slide.desktop}
                                        alt="Ghotul Homestay"
                                        fill
                                        priority={i === 0}
                                        className="object-cover scale-105"
                                        sizes="100vw"
                                    />

                                    {/* Gradient overlay for better text visibility */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                                </motion.div>
                            )
                    )}
                </AnimatePresence>

                {/* =====================
            FEATURE BAR (DESKTOP)
        ===================== */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="
            absolute bottom-6 left-1/2 -translate-x-1/2
            flex gap-12 lg:gap-20 px-12 py-5
            backdrop-blur-xl bg-white/50
            border border-white/40 rounded-3xl shadow-2xl
            text-[#8B3B0F] font-semibold
          "
                >
                    {features.map((item, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ scale: 1.15, y: -4 }}
                            className="flex flex-col items-center text-sm lg:text-base"
                        >
                            <div className="text-3xl lg:text-4xl mb-1">{item.icon}</div>
                            <span>{item.label}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </>
    );
}
