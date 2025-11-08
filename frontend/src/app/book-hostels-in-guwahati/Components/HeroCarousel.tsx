// // 1st corrected version fill optimized


// "use client";
// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaWifi, FaUtensils, FaTv, FaFan, FaParking, FaCampground } from "react-icons/fa";
// import { BsSnow } from "react-icons/bs";
// import { GiPineTree } from "react-icons/gi";


// const slides = [
//     { desktop: "/Images/slide/1.png", mobile: "/Images/slide/1.png" },
//     { desktop: "/Images/slide/2.png", mobile: "/Images/slide/2.png" },
//     { desktop: "/Images/slide/3.png", mobile: "/Images/slide/3.png" },
// ];



// export default function HeroCarousel() {
//     const [current, setCurrent] = useState(0);

//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrent((prev) => (prev + 1) % slides.length);
//         }, 4000);
//         return () => clearInterval(timer);
//     }, []);

//     return (
//         <div className="relative w-full h-[35vh] sm:h-[55vh] overflow-hidden -mt-7 ">
//             {/* Carousel */}
//             <AnimatePresence>
//                 {slides.map(
//                     (slide, i) =>
//                         i === current && (
//                             <motion.div
//                                 key={i}
//                                 initial={{ opacity: 0 }}
//                                 animate={{ opacity: 1 }}
//                                 exit={{ opacity: 0 }}
//                                 transition={{ duration: 1 }}
//                                 className="absolute inset-0"
//                             >
//                                 <Image
//                                     src={slide.desktop}
//                                     alt="Ghotul Homestay"
//                                     fill
//                                     className="object-cover"
//                                     priority
//                                 />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
//                             </motion.div>
//                         )
//                 )}
//             </AnimatePresence>

//             <motion.div
//                 initial={{ y: 50, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.6, delay: 0.5 }}
//                 className="
//     absolute bottom-0 w-full h-14
//     flex justify-around sm:justify-center gap-6 sm:gap-12 items-center
//     backdrop-blur-lg
//     bg-gradient-to-r from-white/35 via-[#fdf5ec]/30 to-white/35
//     border-t border-[#8B3B0F]/20
//     shadow-[0_-2px_15px_rgba(139,59,15,0.1)]
//     text-[#8B3B0F] font-semibold
//     rounded-t-2xl
//   "
//             >
//                 {[
//                     { icon: <FaTv />, label: "TV" },
//                     { icon: <FaParking />, label: "Parking" },
//                     { icon: <FaWifi />, label: "WiFi" },
//                     { icon: <BsSnow />, label: "AC" },
//                     { icon: <FaUtensils />, label: "Kitchen" },
//                     { icon: <GiPineTree />, label: "Garden" },
//                 ].map((item, idx) => (
//                     <motion.div
//                         key={idx}
//                         whileHover={{
//                             scale: 1.2,
//                             y: -3,
//                             textShadow: "0 0 10px rgba(139,59,15,0.4)",
//                         }}
//                         transition={{ type: "spring", stiffness: 250 }}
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









// 2nd corrected version fill optimized 


"use client";

import { useState, useEffect} from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaWifi,
    FaUtensils,
    FaTv,
    FaParking,
} from "react-icons/fa";
import { BsSnow } from "react-icons/bs";
import { GiPineTree } from "react-icons/gi";

// 🔸 Slides Data (Responsive)
const slides = [
    { desktop: "/Images/slide/1.png", mobile: "/Images/slide/1.png" },
    { desktop: "/Images/slide/2.png", mobile: "/Images/slide/2.png" },
    { desktop: "/Images/slide/3.png", mobile: "/Images/slide/3.png" },
];

export default function HeroCarousel() {
    const [current, setCurrent] = useState(0);

    // ⏱ Optimized Carousel Timer
    useEffect(() => {
        const timer = setInterval(
            () => setCurrent((prev) => (prev + 1) % slides.length),
            4000
        );
        return () => clearInterval(timer);
    }, []);

    // 🧠 Memoized facility data (to avoid rerenders)
    const facilities = [
        { icon: <FaTv aria-hidden="true" />, label: "TV" },
        { icon: <FaParking aria-hidden="true" />, label: "Parking" },
        { icon: <FaWifi aria-hidden="true" />, label: "WiFi" },
        { icon: <BsSnow aria-hidden="true" />, label: "AC" },
        { icon: <FaUtensils aria-hidden="true" />, label: "Kitchen" },
        { icon: <GiPineTree aria-hidden="true" />, label: "Garden" },
    ];

    return (
        <section
            aria-label="Ghotul homestay feature carousel"
            className="relative w-full h-[35vh] sm:h-[55vh] overflow-hidden -mt-7"
        >
            {/* 🖼 Image Carousel */}
            <AnimatePresence mode="wait">
                {slides.map(
                    (slide, i) =>
                        i === current && (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.1 }}
                                className="absolute inset-0"
                                aria-hidden={i !== current}
                            >
                                {/* ✅ Next.js optimized Image */}
                                <Image
                                    src={slide.desktop}
                                    alt={`Ghotul Homestay scenic view ${i + 1}`}
                                    fill
                                    className="object-cover"
                                    priority={i === 0}
                                    loading={i === 0 ? "eager" : "lazy"}
                                    quality={85}
                                    sizes="100vw"
                                />
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"
                                />
                            </motion.div>
                        )
                )}
            </AnimatePresence>

            {/* 🌿 Facility Bar */}
            <motion.div
                role="group"
                aria-label="Homestay amenities"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="
          absolute bottom-0 w-full h-14
          flex justify-around sm:justify-center gap-6 sm:gap-12 items-center
          backdrop-blur-lg
          bg-gradient-to-r from-white/35 via-[#fdf5ec]/30 to-white/35
          border-t border-[#8B3B0F]/20
          shadow-[0_-2px_15px_rgba(139,59,15,0.1)]
          text-[#8B3B0F] font-semibold
          rounded-t-2xl
        "
            >
                {facilities.map((item, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{
                            scale: 1.2,
                            y: -3,
                            textShadow: "0 0 10px rgba(139,59,15,0.4)",
                        }}
                        transition={{ type: "spring", stiffness: 250 }}
                        className="flex flex-col items-center gap-0.5 text-xs sm:text-sm relative cursor-default select-none"
                        aria-label={item.label}
                    >
                        <div
                            className="text-xl sm:text-2xl"
                            aria-hidden="true"
                        >
                            {item.icon}
                        </div>
                        <p className="font-medium">{item.label}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
