"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface Slide {
    desktop: string;
    mobile: string;
    title: string;
    location: string;
    link: string;
}




const slides: Slide[] = [
    {
        desktop: "/Images/slide/1.png",
        mobile: "/Images/slide/1.png",
        title: "Signature Towers",
        location: "Mahadevapura, Bangalore",
        link: "/bangalore/pg-in-mahadevapura/colive-179-signature-towers/colive_179",
    },
    {
        desktop: "/Images/slide/2.png",
        mobile: "/Images/slide/2.png",
        title: "Lotus Park",
        location: "Marathahalli, Bangalore",
        link: "/bangalore/pg-in-marathahalli/colive-640-lotus-park/colive_31109",
    },
    {
        desktop: "/Images/slide/3.png",
        mobile: "/Images/slide/3.png",
        title: "Columbus",
        location: "Bellandur, Bangalore",
        link: "/bangalore/pg-in-bellandur/colive-1180-columbus/colive_ppm_53228",
    },
    {
        desktop: "/Images/slide/4.png",
        mobile: "/Images/slide/4.png",
        title: "Marion A&B",
        location: "Bannerghatta, Bangalore",
        link: "/bangalore/pg-in-bannerghatta-/colive-1144-marion-b/colive_ppm_53113",
    },
    {
        desktop: "/Images/slide/5.png",
        mobile: "/Images/slide/5.png",
        title: "Richfield",
        location: "HSR, Bangalore",
        link: "/bangalore/pg-in-hsr/colive-598-richfield/colive_ppm_31058",
    },
];

export default function HeroCarousel() {
    const [current, setCurrent] = useState(0);

    // Auto-slide every 4 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-[35vh] sm:h-[70vh] overflow-hidden">
            {/* Image Slider */}
            <AnimatePresence>
                {slides.map(
                    (slide, index) =>
                        index === current && (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.8, ease: "easeInOut" }}
                                className="absolute inset-0"
                            >
                                {/* Desktop Image */}
                                <div className="hidden sm:block w-full h-full relative">
                                    <Image
                                        src={slide.desktop}
                                        alt={slide.title}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>

                                {/* Mobile Image */}
                                <div className="block sm:hidden w-full h-full relative">
                                    <Image
                                        src={slide.mobile}
                                        alt={slide.title}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                                {/* Caption */}
                                <motion.div
                                    initial={{ y: 40, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.6 }}
                                    className="absolute bottom-16 left-8 sm:left-16 text-white"
                                >
                                    <Link
                                        href={slide.link}
                                        target="_blank"
                                        className="group transition-all"
                                    >
                                        <p className="text-3xl sm:text-5xl font-bold mb-2 drop-shadow-lg group-hover:text-[#E6007E] transition-all">
                                            {/* {slide.title} */}
                                        </p>
                                        <span className="text-lg sm:text-xl text-gray-200">
                                            {/* {slide.location} */}
                                        </span>
                                    </Link>
                                </motion.div>
                            </motion.div>
                        )
                )}
            </AnimatePresence>

            {/* Indicator Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        aria-label={`Slide ${i + 1}`}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${i === current ? "bg-[#E6007E] scale-125" : "bg-white/60 hover:bg-white/90"
                            }`}
                    ></button>
                ))}
            </div>

            {/* Floating Headline */}
            {/* <div className="absolute top-[20%] left-[5%] sm:left-[10%] text-white drop-shadow-lg">
                <h1 className="text-2xl sm:text-4xl font-semibold max-w-lg leading-snug">
                    Tech-enabled, Thoughtfully Designed,
                </h1>
                <p className="text-base sm:text-lg mt-1 text-gray-200">
                    Managed Living Spaces For Modern Tenants!
                </p>
            </div> */}
        </div>
    );
}
