// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { motion, AnimatePresence } from "framer-motion";
// import Link from "next/link";

// interface Slide {
//     desktop: string;
//     mobile: string;
//     title: string;
//     location: string;
//     link: string;
// }




// const slides: Slide[] = [
//     {
//         desktop: "/Images/slide/1.png",
//         mobile: "/Images/slide/1.png",
//         title: "Signature Towers",
//         location: "Mahadevapura, Bangalore",
//         link: "/bangalore/pg-in-mahadevapura/colive-179-signature-towers/colive_179",
//     },
//     {
//         desktop: "/Images/slide/2.png",
//         mobile: "/Images/slide/2.png",
//         title: "Lotus Park",
//         location: "Marathahalli, Bangalore",
//         link: "/bangalore/pg-in-marathahalli/colive-640-lotus-park/colive_31109",
//     },
//     {
//         desktop: "/Images/slide/3.png",
//         mobile: "/Images/slide/3.png",
//         title: "Columbus",
//         location: "Bellandur, Bangalore",
//         link: "/bangalore/pg-in-bellandur/colive-1180-columbus/colive_ppm_53228",
//     },
//     {
//         desktop: "/Images/slide/4.png",
//         mobile: "/Images/slide/4.png",
//         title: "Marion A&B",
//         location: "Bannerghatta, Bangalore",
//         link: "/bangalore/pg-in-bannerghatta-/colive-1144-marion-b/colive_ppm_53113",
//     },
//     {
//         desktop: "/Images/slide/5.png",
//         mobile: "/Images/slide/5.png",
//         title: "Richfield",
//         location: "HSR, Bangalore",
//         link: "/bangalore/pg-in-hsr/colive-598-richfield/colive_ppm_31058",
//     },
// ];

// export default function HeroCarousel() {
//     const [current, setCurrent] = useState(0);

//     // Auto-slide every 4 seconds
//     useEffect(() => {
//         const timer = setInterval(() => {
//             setCurrent((prev) => (prev + 1) % slides.length);
//         }, 4000);
//         return () => clearInterval(timer);
//     }, []);

//     return (
//         <div className="relative mt-20 w-full h-[35vh] sm:h-[70vh] overflow-hidden">
//             {/* Image Slider */}
//             <AnimatePresence>
//                 {slides.map(
//                     (slide, index) =>
//                         index === current && (
//                             <motion.div
//                                 key={index}
//                                 initial={{ opacity: 0, scale: 1.05 }}
//                                 animate={{ opacity: 1, scale: 1 }}
//                                 exit={{ opacity: 0 }}
//                                 transition={{ duration: 0.8, ease: "easeInOut" }}
//                                 className="absolute inset-0"
//                             >
//                                 {/* Desktop Image */}
//                                 <div className="hidden sm:block w-full h-full relative">
//                                     <Image
//                                         src={slide.desktop}
//                                         alt={slide.title}
//                                         fill
//                                         className="object-cover"
//                                         priority
//                                     />
//                                 </div>

//                                 {/* Mobile Image */}
//                                 <div className="block sm:hidden w-full h-full relative">
//                                     <Image
//                                         src={slide.mobile}
//                                         alt={slide.title}
//                                         fill
//                                         className="object-cover"
//                                         priority
//                                     />
//                                 </div>

//                                 {/* Overlay */}
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

//                                 {/* Caption */}
//                                 <motion.div
//                                     initial={{ y: 40, opacity: 0 }}
//                                     animate={{ y: 0, opacity: 1 }}
//                                     transition={{ delay: 0.3, duration: 0.6 }}
//                                     className="absolute bottom-16 left-8 sm:left-16 text-white"
//                                 >
//                                     <Link
//                                         href={slide.link}
//                                         target="_blank"
//                                         className="group transition-all"
//                                     >
//                                         <p className="text-3xl sm:text-5xl font-bold mb-2 drop-shadow-lg group-hover:text-[#E6007E] transition-all">
//                                             {/* {slide.title} */}
//                                         </p>
//                                         <span className="text-lg sm:text-xl text-gray-200">
//                                             {/* {slide.location} */}
//                                         </span>
//                                     </Link>
//                                 </motion.div>
//                             </motion.div>
//                         )
//                 )}
//             </AnimatePresence>

//             {/* Indicator Dots */}
//             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
//                 {slides.map((_, i) => (
//                     <button
//                         key={i}
//                         onClick={() => setCurrent(i)}
//                         aria-label={`Slide ${i + 1}`}
//                         className={`w-3 h-3 rounded-full transition-all duration-300 ${i === current ? "bg-[#E6007E] scale-125" : "bg-white/60 hover:bg-white/90"
//                             }`}
//                     ></button>
//                 ))}
//             </div>


//         </div>
//     );
// }










"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaWifi, FaUtensils, FaTv, FaFan, FaParking, FaCampground } from "react-icons/fa";
import { BsSnow } from "react-icons/bs";
import { GiPineTree } from "react-icons/gi";


const slides = [
    { desktop: "/Images/slide/1.png", mobile: "/Images/slide/1.png" },
    { desktop: "/Images/slide/2.png", mobile: "/Images/slide/2.png" },
    { desktop: "/Images/slide/3.png", mobile: "/Images/slide/3.png" },
];



export default function HeroCarousel() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-[35vh] sm:h-[55vh] overflow-hidden -mt-7 ">
            {/* Carousel */}
            <AnimatePresence>
                {slides.map(
                    (slide, i) =>
                        i === current && (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1 }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={slide.desktop}
                                    alt="Ghotul Homestay"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                            </motion.div>
                        )
                )}
            </AnimatePresence>
            {/* <motion.div
                initial={{ scale: 0, rotate: -45, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5, type: "spring", stiffness: 120 }}
                className="relative z-10"
            >
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                        rotate: [0, 3, -3, 0],
                        boxShadow: [
                            "0 0 15px rgba(255,107,0,0.3)",
                            "0 0 30px rgba(255,180,50,0.6)",
                            "0 0 15px rgba(255,107,0,0.3)",
                        ],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2.8,
                        ease: "easeInOut",
                    }}
                    className="relative mt-7 left-80 flex items-center justify-center text-center
                  w-18 h-14 sm:w-24 sm:h-18
                  text-white font-extrabold
                  bg-gradient-to-r from-[#FF4E00] via-[#FF8C00] to-[#FFD700]
                  rounded-full shadow-[0_0_25px_rgba(255,140,0,0.5)]
                  before:absolute before:inset-0 before:rounded-full before:bg-white/10 before:blur-xl
                  overflow-hidden"
                >
                   
                    <div className="absolute inset-0 rounded-full bg-gradient-to-t from-[#ffffff1a] to-transparent" />

                    
                    <div className="absolute inset-0 rounded-full border-2 border-white/20 shadow-[inset_0_2px_8px_rgba(255,255,255,0.3)]" />

                    <span className="text-sm sm:text-base leading-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)] relative z-10">
                        <span className="block text-[1rem] sm:text-[1.2rem] leading-none">10%</span>
                        OFF
                    </span>
                </motion.div>
            </motion.div> */}

            {/* Amenities Bar */}
            {/* <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute h-14 bottom-0 w-full  backdrop-blur-md py-2 sm:py-2 flex justify-around sm:justify-center gap-6 sm:gap-12 text-white font-semibold shadow-md"
            >
                {[
                    { icon: <FaTv />, label: "TV" },
                    { icon: <FaParking />, label: "Parking" },
                    { icon: <FaWifi />, label: "WiFi" },
                    { icon: <BsSnow />, label: "AC" },
                    { icon: <FaUtensils />, label: "Kitchen" },
                    { icon: <FaCampground />, label: "Tarace" },
                    
                ].map((item, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ scale: 1.1 }}
                        className="flex flex-col items-center gap-1 text-sm sm:text-base"
                    >
                        <div className="text-xl sm:text-2xl brown-text">{item.icon}</div>
                        <p className="brown-text">{item.label}</p>
                        
                    </motion.div>
                ))}
            </motion.div> */}
            <motion.div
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
                {[
                    { icon: <FaTv />, label: "TV" },
                    { icon: <FaParking />, label: "Parking" },
                    { icon: <FaWifi />, label: "WiFi" },
                    { icon: <BsSnow />, label: "AC" },
                    { icon: <FaUtensils />, label: "Kitchen" },
                    { icon: <GiPineTree />, label: "Garden" },
                ].map((item, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{
                            scale: 1.2,
                            y: -3,
                            textShadow: "0 0 10px rgba(139,59,15,0.4)",
                        }}
                        transition={{ type: "spring", stiffness: 250 }}
                        className="flex flex-col items-center gap-0.5 text-xs sm:text-sm relative"
                    >
                        <div className="text-xl sm:text-2xl">{item.icon}</div>
                        <p className="font-medium">{item.label}</p>
                    </motion.div>
                ))}
            </motion.div>


        </div>
    );
}







