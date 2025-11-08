/* eslint-disable @next/next/no-img-element */
// components/MainLanding.tsx
"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaWifi, FaSnowflake, FaParking, FaUtensils, FaGamepad, FaPhoneAlt } from "react-icons/fa";
import Slider from "./HeroCarousel"
import ReviewScroller from "./StateSection";
import { motion } from "framer-motion";

export default function MainLanding() {
    // carousel state
    const slides = [
        "/Images/slide/1.png",
        "/Images/slide/2.png",
        "/Images/slide/3.png",
        "/Images/slide/4.png",
    ];
    const [index, setIndex] = useState(0);
    const autoplayRef = useRef<number | null>(null);

    useEffect(() => {
        autoplayRef.current = window.setInterval(() => {
            setIndex((i) => (i + 1) % slides.length);
        }, 3500);
        return () => {
            if (autoplayRef.current) window.clearInterval(autoplayRef.current);
        };
    }, []);

    // rooms simple swiper
    const rooms = [
        { id: "1", title: "6-bed Dorm", price: 550, image: "/Images/RoomDetails/Drom6/1.png", des: "Cozy shared dorm with 6 beds, perfect for small groups or solo travelers." },
        { id: "2", title: "8-bed Dorm", price: 450, image: "/Images/RoomDetails/Drom8/1.png", des: "Comfortable 8-bed dorm, ideal for budget-friendly stays with fellow travelers." },
        { id: "3", title: "10-bed Dorm", price: 350, image: "/Images/RoomDetails/Drom10/1.png", des: "Spacious 10-bed dorm, best for backpackers seeking the most affordable option." },
        { id: "4", title: "Private Room", price: 1500, image: "/Images/RoomDetails/PrivateRoom1/1.png", des: "Enjoy privacy and comfort in a private room designed for a peaceful stay." },
        { id: "5", title: "Suite Room", price: 2500, image: "/Images/RoomDetails/suite/1.png", des: "Spacious and premium suite with extra comfort and style for a relaxing experience." },
    ];
    const [roomIndex, setRoomIndex] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setRoomIndex((r) => (r + 1) % rooms.length), 2000);
        return () => clearInterval(t);
    }, []);

    // enquiry modal
    const [openModal, setOpenModal] = useState(false);
    const [showRoomSuggestions, setShowRoomSuggestions] = useState(false);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        roomType: "",
        persons: 1,
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    // const submitForm = async (e?: React.FormEvent) => {
    //     e?.preventDefault();
    //     // TODO: call your API / Google Sheet endpoint
    //     console.log("lead", form);
    //     setSubmitted(true);
    //     setTimeout(() => {
    //         setOpenModal(false);
    //         setSubmitted(false);
    //         setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
    //     }, 1200);
    // };
    // const submitForm = async (e?: React.FormEvent) => {
    //     e?.preventDefault();
    //     if (!form.name || !form.phone) return;

    //     setSubmitted(true);

    //     try {
    //         const res = await fetch("/landingpage/api/landingQuery", {
    //             method: "POST",
    //             headers: { "Content-Type": "application/json" },
    //             body: JSON.stringify(form),
    //         });

    //         const data = await res.json();
    //         if (data.success) {
    //             console.log("✅ Inquiry sent successfully!");
    //             setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
    //             setTimeout(() => setOpenModal(false), 1000);
    //         } else {
    //             console.error("❌ Failed to send inquiry:", data.message);
    //         }
    //     } catch (err) {
    //         console.error("Error submitting form:", err);
    //     } finally {
    //         setTimeout(() => setSubmitted(false), 1000);
    //     }
    // };
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    const submitForm = async (e?: React.FormEvent) => {
        e?.preventDefault();

        if (!form.name || !form.phone) return;

        setStatus("sending");

        try {
            const res = await fetch("/api/landingQuery", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (data.success) {
                setStatus("success");
                setTimeout(() => {
                    setOpenModal(false);
                    setForm({ name: "", phone: "", roomType: "", persons: 1, message: "" });
                    setStatus("idle");
                }, 1200);
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    const booking = (roomId: string): void => {
        if (roomId === "5") {
            roomId = "6"
        }
        window.location.href = `/rooms/${roomId}`;
    };


    return (
        <main className="pt-[86px]"> {/* offset for fixed header */}
            {/* Carousel: 35% height on mobile */}
            {/* <section className="relative w-full h-[35vh] sm:h-[40vh] md:h-[52vh] overflow-hidden">
                <div className="absolute inset-0">
                    {slides.map((src, i) => (
                        <img
                            key={i}
                            src={src}
                            alt={`slide-${i}`}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
                        />
                    ))}
                </div>

               
                <div className="absolute left-1/2 -translate-x-1/2 bottom-6 flex gap-2">
                    {slides.map((_, i) => (
                        <button key={i} onClick={() => setIndex(i)} className={`w-3 h-3 rounded-full ${i === index ? "bg-pink-500" : "bg-white/70"}`}></button>
                    ))}
                </div>

               
                <div className="absolute bottom-[-36px] left-1/2 -translate-x-1/2 w-[92%] max-w-3xl bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-3 flex justify-between items-center gap-3">
                    {[
                        { icon: <FaSnowflake />, label: "AC" },
                        { icon: <FaWifi />, label: "WiFi" },
                        { icon: <FaParking />, label: "Parking" },
                        { icon: <FaUtensils />, label: "Food" },
                        { icon: <FaGamepad />, label: "Games" },
                    ].map((a, i) => (
                        <div key={i} className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#fff0ec] text-[#8B3B0F] shadow-sm">
                                {a.icon}
                            </div>
                            <div className="text-xs text-gray-600">{a.label}</div>
                        </div>
                    ))}
                </div>
            </section> */}

            <Slider />
            {/* Logo & tagline (centered) */}
            {/* <section className="mt-16 pb-8 text-center">
                <img src="/images/ghotul-logo.png" alt="Ghotul" className="mx-auto h-14 sm:h-20" />
                <h1 className="text-[#8B3B0F] font-semibold text-lg sm:text-2xl mt-3">Premium Stays @ Affordable Prices</h1>
                <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto mt-2 px-4">
                    Experience comfort, community and curated homestay stays — safe, clean and full of local vibe.
                </p>

                <div className="mt-5 flex items-center justify-center gap-3">
                    <button
                        onClick={() => setOpenModal(true)}
                        className="px-6 py-3 rounded-full bg-[#8B3B0F] text-white shadow-lg transform hover:scale-105 transition"
                    >
                        Get a Callback
                    </button>

                    <a href="tel:+919365737060" className="px-4 py-3 rounded-full border border-[#8B3B0F] text-[#8B3B0F] shadow-sm flex items-center gap-2">
                        <FaPhoneAlt /> Call
                    </a>
                </div>
            </section> */}


            <div className="text-center py-4  bg-gradient-to-b from-[#fefcf9] to-[#fffaf3] ">
                {/* <div
                    className="
      flex items-center justify-center 
      text-4xl sm:text-6xl font-extrabold tracking-wide 
      text-[#8B3B0F] drop-shadow-[0_0_2px_rgba(255,255,255,0.8)]
    "
                >
                    
                    <span className="leading-none text-[#8B3B0F] mr-[2px]">G</span>

                    
                    <div className="relative w-[40px] h-[50px] flex items-start contrast-125">
                        <div className="w-[8px] ml-2 h-[80%] bg-[#8B3B0F] rounded-[4px]" />
                        <div className="absolute ml-4 top-[45%] left-0 w-[30px] h-[8px] bg-[#8B3B0F]" />
                        <div className="absolute top-[33%] left-[17px] w-[8px] h-[5px] bg-[#8B3B0F] rounded-t-full z-10" />
                    </div>
                    <div className="w-[8px] mr-1 left-[19px] h-[30px] bg-[#8B3B0F] rounded-[4px]" />

                    
                    <span className="leading-none mr-1">O</span>
                    <span className="leading-none mr-1">T</span>
                    <span className="leading-none mr-1">U</span>
                    <span className="leading-none">L</span>


                </div> */}
                {/* <p className="text-center text-xl sm:text-2xl font-semibold text-[#7B3A15]">
                    Your <span className="text-[#C9824A] font-bold">No.1 Stay Destination</span> in Guwahati
                </p>
                <p className="text-center text-xl sm:text-2xl font-semibold text-[#7B3A15]">
                    Starting From Just{" "}
                    <span className="text-[#C9824A] font-bold tracking-wide">
                        ₹350<span className="text-[#7B3A15] font-medium">/night</span>
                    </span>
                </p> */}
                {/* <p className="text-lg text-[#8B3B0F]/80 ">
                    Premium Stays @ Affordable Prices
                </p> */}
                <div className="text-center  px-3">
                    {/* 🌟 Main Title */}
                    <h1
                        className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight 
               bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326]
               bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(200,130,74,0.25)]
               tracking-wide animate-pulse-slow"
                    >
                        Premium Stays in Guwahati
                    </h1>

                    {/* 🏷 Subheading with highlighted price */}
                    <p
                        className="text-lg sm:text-2xl md:text-3xl mt-3 font-semibold 
               text-[#7B3A15] flex justify-center items-center gap-2"
                    >
                        Starting at{" "}
                        <span
                            className="text-[#C9824A] font-extrabold tracking-wider 
                 relative after:content-[''] after:absolute after:-bottom-1 after:left-0
                 after:w-full after:h-[3px] after:bg-gradient-to-r from-[#E6B326] to-[#C9824A]
                 after:rounded-full"
                        >
                            ₹350
                        </span>
                        <span className="text-[#7B3A15] font-medium">/night</span>
                    </p>

                    {/* ✨ Tagline (optional) */}
                    {/* <p className="text-sm sm:text-base text-[#8B3B0F]/80 mt-2 italic">
                        Experience comfort, culture & community — all under one roof.
                    </p> */}
                </div>




                <div className="mt-3 flex items-center justify-center gap-3">
                    {/* <button
                        onClick={() => setOpenModal(true)}
                        className="px-10 py-3 rounded-full bg-[#8B3B0F] text-white shadow-lg transform hover:scale-105 transition"
                    >
                        Get a Callback
                    </button> */}
                    {/* <motion.button
                        onClick={() => setOpenModal(true)}
                        whileHover={{
                            scale: 1.08,
                            backgroundColor: "#A04E1E",
                            textShadow: "0px 0px 6px rgba(255,255,255,0.8)",
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="relative flex items-center justify-center gap-2 bg-[#8B3B0F] text-white px-6 py-3 rounded-full font-semibold shadow-lg overflow-hidden"
                    >
                        
                        <span className="absolute inset-0 bg-gradient-to-r from-[#8B3B0F]/40 via-[#e6b326]/50 to-[#8B3B0F]/40 animate-pulse opacity-50 rounded-full"></span>

                       
                        <span className="relative z-10 tracking-wide text-[0.95rem] sm:text-base">
                            🎉 Unlock Exclusive Stay Deals !
                        </span>

                        
                    </motion.button> */}



                    <motion.button
                        onClick={() => setOpenModal(true)}
                        initial={{ scale: 1 }}
                        animate={{
                            scale: [1, 1.03, 1],
                            boxShadow: [
                                "0 0 15px rgba(160,78,30,0.3)",
                                "0 0 30px rgba(230,179,38,0.6)",
                                "0 0 15px rgba(160,78,30,0.3)",
                            ],
                        }}
                        whileHover={{
                            scale: 1.12,
                            backgroundColor: "#A04E1E",
                            textShadow: "0px 0px 10px rgba(255,255,255,0.9)",
                            boxShadow: "0 0 40px rgba(230,179,38,0.7)",
                        }}
                        whileTap={{ scale: 0.95 }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="relative flex items-center justify-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-semibold text-white text-[0.95rem] sm:text-base bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] shadow-lg overflow-hidden group"
                    >
                        {/* 🔥 Animated background light shimmer */}
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-[2.5s] ease-in-out rounded-full"></span>

                        {/* 💫 Outer ring pulse */}
                        <span className="absolute inset-0 rounded-full border-2 border-[#E6B326]/40 animate-[pulseRing_2s_ease-in-out_infinite]"></span>

                        {/* ✨ Glow aura */}
                        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E6B326]/20 to-transparent blur-2xl"></span>

                        {/* 🎯 CTA text */}
                        <span className="relative z-10 tracking-wide">
                            🎉 Unlock Exclusive Stay Deals !
                        </span>
                    </motion.button>

                </div>
            </div>

            {/* Ratings & Trust */}
            {/* <section className="max-w-4xl mx-auto px-4 mt-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <Card title="4.8★" subtitle="Google Rating" icon={<svg className="w-5 h-5 text-blue-500" />} />
                    <Card title="9.4/10" subtitle="Booking.com" icon={<svg className="w-5 h-5 text-sky-700" />} />
                    <Card title="YHAI" subtitle="Certified" icon={<svg className="w-5 h-5 text-green-600" />} />
                    <Card title="1,000+" subtitle="Happy Guests" icon={<svg className="w-5 h-5 text-orange-600" />} />
                </div>
            </section> */}
            <ReviewScroller />

            {/* Rooms swiper */}
            <section className=" px-4  bg-gradient-to-b pb-5 from-[#fefcf9] to-[#fffaf3] ">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-2xl font-semibold text-[#8B3B0F] mb-4">Our Rooms</h2>
                    <div className="relative">
                        {/* ✨ Outer container with custom shape + hover glow */}
                        <motion.div
                            whileHover={{
                                scale: 1.02,
                                boxShadow: "0 0 30px rgba(200,130,74,0.3)",
                            }}
                            transition={{ type: "spring", stiffness: 150, damping: 12 }}
                            className="
      overflow-hidden relative shadow-xl
      rounded-tl-[60px] rounded-br-[60px]
      bg-gradient-to-br from-[#fffaf3] to-[#fff5ea]
      border border-[#8B3B0F]/10
      transition-all duration-500 ease-in-out
    "
                        >
                            {/* ✨ Animated highlight sweep on hover */}
                            <motion.span
                                initial={{ x: "-100%" }}
                                whileHover={{ x: "100%" }}
                                transition={{ duration: 1.2, ease: "easeInOut" }}
                                className="
        absolute inset-0
        bg-gradient-to-r from-transparent via-white/30 to-transparent
        opacity-0 group-hover:opacity-100
        rounded-tl-[60px] rounded-br-[60px]
      "
                            />

                            {/* 🌄 Room Slider */}
                            <div
                                className="flex transition-transform duration-700"
                                style={{ transform: `translateX(-${roomIndex * 100}%)` }}
                            >
                                {rooms.map((r) => (
                                    <div
                                        key={r.id}
                                        className="
            min-w-full bg-white relative
            overflow-hidden
            rounded-tl-[60px] rounded-br-[60px]
            shadow-inner
          "
                                    >
                                        {/* 🖼 Room Image */}
                                        <div className="relative">
                                            <img
                                                src={r.image}
                                                alt={r.title}
                                                className="
                w-full h-48 object-cover
                rounded-tl-[60px] 
              "
                                            />
                                            {/* 🔆 Soft top gradient overlay for contrast */}
                                            <div className="
              absolute inset-0 bg-gradient-to-t
              from-[#00000040] to-transparent
              rounded-tl-[60px] rounded-br-[60px]
            " />
                                        </div>

                                        {/* 🏡 Room Info */}
                                        {/* <div className="p-4 relative z-10">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="font-semibold text-[#8B3B0F]">{r.title}</h3>

                                                </div>

                                            </div>
                                        </div> */}
                                        <div className="p-5 relative z-10 bg-gradient-to-br from-[#fffaf3] via-[#fff9f0] to-[#fff5e6] rounded-b-[30px] border-t border-[#8B3B0F]/10 shadow-inner">
                                            {/* Title + Price Row */}
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="font-semibold text-[#8B3B0F] text-lg sm:text-xl tracking-wide">
                                                    {r.title}
                                                </h3>
                                                {/* <span className="text-[#C9824A] font-bold text-base sm:text-lg">
                                                    ₹{r.price}
                                                    <span className="text-sm text-gray-500 font-medium"> /night</span>
                                                </span> */}
                                            </div>

                                            {/* Room Highlights */}
                                            <div className="flex items-center flex-wrap gap-3 text-xs sm:text-sm text-gray-600 mt-1">
                                                <div className="flex items-center gap-1">
                                                    🛏️ <span>Comfort Bed</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    🚿 <span>Attached Bath</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    🌐 <span>Free Wi-Fi</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    ❄️ <span>AC Room</span>
                                                </div>
                                            </div>

                                            {/* Divider Line */}
                                            <div className="h-[1px] bg-gradient-to-r from-[#8B3B0F]/10 via-[#C9824A]/40 to-transparent my-3"></div>

                                            {/* Short Description */}
                                            <p className="text-[0.9rem] text-gray-700 leading-relaxed italic">
                                                {r.des}
                                            </p>

                                            {/* CTA Button */}
                                            <motion.button
                                                onClick={() => booking(r.id)}
                                                whileHover={{
                                                    scale: 1.05,
                                                    backgroundColor: "#A04E1E",
                                                    boxShadow: "0 0 20px rgba(230,179,38,0.5)",
                                                }}
                                                whileTap={{ scale: 0.95 }}
                                                transition={{ type: "spring", stiffness: 300 }}
                                                className="mt-4 w-full sm:w-auto px-6 py-2 rounded-full bg-gradient-to-r from-[#8B3B0F] via-[#C9824A] to-[#E6B326] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
                                            >
                                                Book Now
                                            </motion.button>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* 🟠 Slider Dots */}
                        <div className="flex gap-2 justify-center mt-3">
                            {rooms.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setRoomIndex(i)}
                                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === roomIndex
                                        ? "bg-[#8B3B0F] scale-110"
                                        : "bg-gray-300 hover:bg-[#C9824A]/70"
                                        }`}
                                ></button>
                            ))}
                        </div>
                    </div>

                </div>
            </section>



            {/* Enquiry Modal */}
            {/* {openModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="
                 relative bg-gradient-to-br from-[#fffaf3] to-white
                 rounded-2xl shadow-2xl w-full max-w-md p-6 sm:p-8
                 border border-[#8B3B0F]/20 overflow-hidden
               "
                    >
                       
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#8B3B0F]/10 blur-3xl rounded-full"></div>
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#8B3B0F]/10 blur-3xl rounded-full"></div>

                        
                        <button
                            onClick={() => setOpenModal(false)}
                            className="absolute top-3 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
                            aria-label="Close callback form"
                        >
                            ✕
                        </button>

                       
                        <div className="text-center mb-5">
                            <h3 className="text-2xl sm:text-3xl font-bold text-[#8B3B0F] mb-2">
                                Get a <span className="text-[#d97706]">Callback</span>
                            </h3>
                            <p className="text-sm text-gray-600">
                                We’ll get back to you within <span className="font-semibold">30 minutes</span>.
                            </p>
                        </div>

                       
                        <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">

                            <div className="grid sm:grid-cols-2 gap-3">
                                Name :-
                                <input
                                    required
                                    value={form.name}
                                    onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                                    placeholder="Full Name*"
                                    className="p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all"
                                />
                                Phone :-
                                <input
                                    required
                                    value={form.phone}
                                    onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))}
                                    placeholder="Phone Number*"
                                    className="p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all"
                                />
                            </div>


                           
                            <div className="relative">
                                Room Type :-

                                <input
                                    type="text"
                                    value={form.roomType}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setForm((f) => ({ ...f, roomType: value }));
                                        setShowRoomSuggestions(value.length > 0);
                                    }}
                                    onFocus={() => setShowRoomSuggestions(true)}
                                    placeholder="Select Room Type*"
                                    className="w-full p-3 mt-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all"
                                />

                                
                                {showRoomSuggestions && (
                                    <div className="absolute z-50 w-full bg-white border border-[#8B3B0F]/20 rounded-md shadow-md mt-1 max-h-40 overflow-auto">
                                        {["Dorm", "Private", "Suite"].filter((type) =>
                                            type.toLowerCase().includes(form.roomType?.toLowerCase() || "")
                                        ).map((type) => (
                                            <div
                                                key={type}
                                                onClick={() => {
                                                    setForm((f) => ({ ...f, roomType: type }));
                                                    setShowRoomSuggestions(false);
                                                }}
                                                className="px-4 py-2 hover:bg-[#8B3B0F]/10 cursor-pointer text-sm text-gray-700"
                                            >
                                                {type}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>


                            <div className="grid sm:grid-cols-2 gap-3">
                                Number Of Guest :-
                                <input
                                    type="number"
                                    min={1}
                                    value={form.persons === 0 ? "" : form.persons}   // 👈 key fix: show empty string when 0
                                    onChange={(e) => {
                                        const value = e.target.value ? Number(e.target.value) : 0;
                                        setForm((f) => ({ ...f, persons: value }));
                                    }}
                                    placeholder="No. of Guests*"
                                    className="p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all"
                                />


                            </div>

                            <textarea
                                value={form.message}
                                onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                                rows={3}
                                placeholder="Message or query..."
                                className="w-full p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all"
                            />

                            <div className="flex flex-col sm:flex-row gap-3 mt-4">
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    whileHover={{ scale: 1.03 }}
                                    type="submit"
                                    disabled={submitted}
                                    className="
                       flex-1 bg-[#8B3B0F] hover:bg-[#a45a23]
                       text-white py-3 rounded-full font-semibold
                       transition-all shadow-md hover:shadow-lg
                     "
                                >
                                    {submitted ? "Sending..." : "Request Callback"}
                                </motion.button>

                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.3 }}
                                    className="text-center text-sm sm:text-base text-gray-700 mt-3"
                                >
                                    <p>
                                        Prefer instant query?{" "}
                                        <motion.a
                                            href="https://wa.me/919365737060"
                                            target="_blank"
                                            rel="noreferrer"
                                            whileHover={{ color: "#25D366", scale: 1.05 }}
                                            className="font-semibold text-[#8B3B0F] hover:text-[#25D366] underline underline-offset-2 transition-colors"
                                        >
                                            Chat directly with us on WhatsApp
                                        </motion.a>{" "}
                                        📱  <span className="font-medium">+91&nbsp;9365737060</span>
                                    </p>
                                </motion.div>

                            </div>
                        </form>
                    </motion.div>
                </div>
            )} */}



            {openModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-6 overflow-y-auto">
                    <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="
        relative bg-gradient-to-br from-[#fffaf3] to-white
        rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md
        p-4 sm:p-6 border border-[#8B3B0F]/20 overflow-hidden
      "
                    >
                        {/* ✨ Decorative Backgrounds */}
                        <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#8B3B0F]/10 blur-3xl rounded-full"></div>
                        <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-[#8B3B0F]/10 blur-3xl rounded-full"></div>

                        {/* ❌ Close Button */}
                        <button
                            onClick={() => setOpenModal(false)}
                            className="absolute top-2 right-3 text-gray-600 hover:text-[#8B3B0F] text-2xl transition-all"
                            aria-label="Close callback form"
                        >
                            ✕
                        </button>

                        {/* 🧭 Heading */}
                        <div className="text-center mb-4 sm:mb-5 mt-2">
                            <h3 className="text-xl sm:text-2xl font-bold text-[#8B3B0F] mb-1">
                                Get a <span className="text-[#d97706]">Callback</span>
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600">
                                We’ll get back to you within <span className="font-semibold">30 minutes</span>.
                            </p>
                        </div>

                        {/* 📝 Form */}
                        <form onSubmit={submitForm} className="space-y-3 sm:space-y-4">
                            {/* Name & Phone */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="flex flex-col text-xs sm:text-sm">
                                    <label className="mb-1 font-medium text-gray-700">Name</label>
                                    <input
                                        required
                                        value={form.name}
                                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                                        placeholder="Full Name*"
                                        className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
                                    />
                                </div>

                                <div className="flex flex-col text-xs sm:text-sm">
                                    <label className="mb-1 font-medium text-gray-700">Phone</label>
                                    <input
                                        required
                                        value={form.phone}
                                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                                        placeholder="Phone Number*"
                                        className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
                                    />
                                </div>
                            </div>

                            {/* Room Type Autocomplete */}
                            <div className="relative text-xs sm:text-sm">
                                <label className="font-medium text-gray-700">Room Type</label>
                                <input
                                    type="text"
                                    value={form.roomType}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setForm((f) => ({ ...f, roomType: value }));
                                        setShowRoomSuggestions(value.length > 0);
                                    }}
                                    onFocus={() => setShowRoomSuggestions(true)}
                                    placeholder="Select Room Type*"
                                    className="w-full p-2 sm:p-3 mt-1 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
                                />

                                {showRoomSuggestions && (
                                    <div className="absolute z-50 w-full bg-white border border-[#8B3B0F]/20 rounded-md shadow-md mt-1 max-h-36 sm:max-h-40 overflow-auto">
                                        {["Dorm", "Private", "Suite"]
                                            .filter((type) =>
                                                type.toLowerCase().includes(form.roomType?.toLowerCase() || "")
                                            )
                                            .map((type) => (
                                                <div
                                                    key={type}
                                                    onClick={() => {
                                                        setForm((f) => ({ ...f, roomType: type }));
                                                        setShowRoomSuggestions(false);
                                                    }}
                                                    className="px-3 py-2 hover:bg-[#8B3B0F]/10 cursor-pointer text-gray-700"
                                                >
                                                    {type}
                                                </div>
                                            ))}
                                    </div>
                                )}
                            </div>

                            {/* Guests */}
                            <div className="flex flex-col text-xs sm:text-sm">
                                <label className="font-medium text-gray-700">Number of Guests</label>
                                <input
                                    type="number"
                                    min={1}
                                    value={form.persons === 0 ? "" : form.persons}
                                    onChange={(e) => {
                                        const value = e.target.value ? Number(e.target.value) : 0;
                                        setForm((f) => ({ ...f, persons: value }));
                                    }}
                                    placeholder="No. of Guests*"
                                    className="p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
                                />
                            </div>

                            {/* Message */}
                            <div className="flex flex-col text-xs sm:text-sm">
                                <label className="font-medium text-gray-700">Message</label>
                                <textarea
                                    value={form.message}
                                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                                    rows={3}
                                    placeholder="Message or query..."
                                    className="w-full p-2 sm:p-3 border border-[#8B3B0F]/30 rounded-md focus:ring-2 focus:ring-[#8B3B0F]/50 outline-none transition-all text-sm"
                                />
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 mt-2 sm:mt-4">
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    whileHover={{ scale: 1.03 }}
                                    type="submit"
                                    disabled={submitted}
                                    className="
              flex-1 bg-[#8B3B0F] hover:bg-[#a45a23]
              text-white py-2 sm:py-3 rounded-full font-semibold
              text-sm sm:text-base transition-all shadow-md hover:shadow-lg
            "
                                >
                                    {submitted ? "Sending..." : "Request Callback"}
                                </motion.button>
                            </div>
                            {status === "sending" && <p className="text-sm text-yellow-600">Sending your inquiry...</p>}
                            {status === "success" && <p className="text-sm text-green-600">Inquiry sent successfully ✅</p>}
                            {status === "error" && <p className="text-sm text-red-600">Failed to send inquiry ❌</p>}

                            {/* WhatsApp Link */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="text-center text-xs sm:text-sm text-gray-700 mt-3 sm:mt-4"
                            >
                                <p>
                                    Prefer instant query?{" "}
                                    <motion.a
                                        href="https://wa.me/919365737060"
                                        target="_blank"
                                        rel="noreferrer"
                                        whileHover={{ color: "#25D366", scale: 1.05 }}
                                        className="font-semibold text-[#8B3B0F] hover:text-[#25D366] underline underline-offset-2 transition-colors"
                                    >
                                        Chat directly with us on WhatsApp <span className="font-medium">+91&nbsp;9365737060</span>
                                    </motion.a>{" "}

                                </p>
                            </motion.div>
                        </form>
                    </motion.div>
                </div>
            )}


        </main>
    );
}

function Card({ title, subtitle, icon }: { title: React.ReactNode; subtitle: string; icon: React.ReactNode }) {
    return (
        <div className="bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-white/50 flex items-center justify-center text-xl text-[#8B3B0F]">{icon}</div>
            <div>
                <div className="text-sm font-semibold text-[#8B3B0F]">{title}</div>
                <div className="text-xs text-gray-500">{subtitle}</div>
            </div>
        </div>
    );
}
