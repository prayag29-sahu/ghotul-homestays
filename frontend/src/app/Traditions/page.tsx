// /* eslint-disable @next/next/no-img-element */
// "use client";

// import Link from "next/link";
// import Taj from "../../../public/Images/NavMain.png"
// import CountUp from 'react-countup'
// import { UsersIcon, GlobeAltIcon } from "@heroicons/react/24/solid";
// import {
//     FaBed, FaHome,
//     FaSmileBeam,
// } from "react-icons/fa";
// import { GiPartyPopper } from "react-icons/gi";
// import {
//     QuestionMarkCircleIcon,
//     LightBulbIcon,
//     StarIcon,
//     HomeIcon,
// } from "@heroicons/react/24/solid";

// const TraditionsPage = () => {
//     const stats = [
//         {
//             icon: <UsersIcon className="w-10 h-10 brown-text" />,
//             value: 3000,
//             suffix: "+",
//             label: "Travellers Welcomed with Warmth & Stories",
//         },
//         {
//             icon: <GlobeAltIcon className="w-10 h-10 brown-text" />,
//             value: 50,
//             suffix: "+",
//             label: "International Guests Experienced Ghotul Spirit",
//         },
//         {
//             icon: <FaHome className="w-10 h-10 brown-text" />,
//             value: 2000,
//             suffix: "+",
//             label: "Solo Explorers Found Companionship & Comfort",
//         },
//         {
//             icon: <FaSmileBeam className="w-10 h-10 brown-text" />,
//             value: 71,
//             suffix: "%",
//             label: "Guests Return — One Stay is Never Enough",
//         },
//         {
//             icon: <StarIcon className="w-10 h-10 brown-text" />,
//             value: 4.9,
//             suffix: "★",
//             label: "Average Rating Across Platforms",
//         },
//         {
//             icon: <FaBed className="w-10 h-10 brown-text" />,
//             value: 90,
//             suffix: "%",
//             label: "Guests Call Ghotul Their 'Home Away from Home'",
//         },
//         {
//             icon: <GiPartyPopper className="w-10 h-10 brown-text" />,
//             value: 0,
//             suffix: "∞",
//             label: "Countless Memories Created — and Many More to Come",
//         },
//     ];
//     return (
//         <>
//             {/* Home/Traditions */}
//             <div
//                 className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
//                 style={{
//                     backgroundImage: `url(${Taj.src})`,
//                 }}
//             >
//                 {/* Overlay */}
//                 <div className="absolute inset-0 bg-black/25"></div>

//                 {/* Content */}
//                 {/* <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-10 pb-6">

//                     <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 w-full">

//                         <h1 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl cinzel-text text-white leading-snug">
//                             🌾 About Ghotul <br />“Learn about our mission, values, and the tribal roots of Ghotul.”
//                         </h1>


//                         <div className="mt-4 sm:mt-0 ml-auto w-fit px-3 sm:px-4 py-2 light-brown-bg text-gray-800 rounded shadow text-sm sm:text-lg">
//                             <Link href="/" className="text-gray-700 hover:text-black">
//                                 Home
//                             </Link>{" "}
//                             &nbsp;/&nbsp;
//                             <span className="brown-text">Traditions</span>
//                         </div>
//                     </div>
//                 </div> */}
//             </div>


//             {/* Visitors */}
//             <div className="bg-[#F9FEFE] w-full mt-20 mb-5">
//                 <div className="w-full lg:w-[90%] h-[240px] pt-5 pb-5 mx-auto px-6 bg-white rounded-[20px] shadow-2xl relative z-[10]">
//                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-5 text-center">
//                         {stats.map((item, i) => (
//                             <div
//                                 key={i}
//                                 className="flex flex-col items-center transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-lg p-2"
//                             >
//                                 {/* Icon */}
//                                 <div className="mb-2 w-16 h-16 rounded-full bg-[#F4E1D2] hover:bg-[#E6C9A8] transition-all duration-300 flex items-center justify-center">
//                                     {item.icon}
//                                 </div>



//                                 {/* Number */}
//                                 <h3 className="text-2xl sm:text-3xl font-bold text-[#A34717]">
//                                     {item.suffix === "∞" ? (
//                                         "∞"
//                                     ) : (
//                                         <CountUp
//                                             end={item.value}
//                                             duration={2.5}
//                                             separator=","
//                                             decimals={item.value % 1 !== 0 ? 1 : 0}
//                                         />
//                                     )}
//                                     {item.suffix !== "∞" && item.suffix}
//                                 </h3>

//                                 {/* Label */}
//                                 <p className="text-xs sm:text-sm text-gray-600 font-medium">
//                                     {item.label}
//                                 </p>

//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>

//             {/* story1 */}
//             <div className="bg-[#f9fefe] py-16 px-[5%] w-full">
//                 <div className="w-full p-6 sm:p-10 lg:p-20 bg-white rounded-[20px] shadow-2xl relative z-[10]">
//                     <div className="mx-auto max-w-4xl text-center">

//                         {/* Section 1 */}
//                         <h2 className="inline-block text-white font-bold text-sm sm:text-base md:text-lg px-4 py-2 rounded-md brown-bg mb-6">
//                             GHOTUL TRADITION
//                         </h2>
//                         <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-16">
//                             Ghotul is the Muria-Gond community house designed for the youths — an autonomous,
//                             residential classroom where young people imbibe the knowledge of collective traditional
//                             wisdom and value systems, passed down generations through diverse forms of creative
//                             expression and shared experiences.
//                         </p>

//                         {/* Section 2 */}
//                         <h2 className="inline-block text-white font-bold text-sm sm:text-base md:text-lg px-4 py-2 rounded-md brown-bg mb-6">
//                             OUR INSPIRATION
//                         </h2>
//                         <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
//                             Carrying this legacy of shared knowledge into contemporary times,
//                             Ghotul Stays acts as a hub for fostering a society that promotes
//                             sensitivity towards cultures through creative expressions such as
//                             art, music, storytelling, and experience-sharing.
//                         </p>
//                     </div>
//                 </div>
//             </div>

//             {/* Story2 */}
//             <div className="bg-[#f9fefe] py-16 px-[5%] w-full">
//                 <div className="w-full p-6 sm:p-10 lg:p-20 bg-white rounded-[20px] shadow-2xl relative z-[10]">
//                     <div className="mx-auto">
//                         {/* Heading */}
//                         <div className="mb-12 text-center">
//                             <span className="brown-bg text-sm sm:text-base md:text-lg px-4 py-1 rounded-full uppercase tracking-widest text-gray-600">
//                                 About Us
//                             </span>
//                             <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mt-4 text-[#1d2b3a]">
//                                 Story About Us
//                             </h2>
//                         </div>

//                         {/* Content Grid */}
//                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-[#1d2b3a] leading-relaxed text-[15px]">
//                             {/* Left column */}
//                             <div>
//                                 <p className="mb-5 text-gray-700">
//                                     <span className="font-semibold">Ghotul</span> takes its name from the <span className="font-semibold">Muria–Gond </span>tradition of Bastar —
//                                     an autonomous, residential space where young people came together
//                                     to live, learn, and grow. Knowledge was passed down through
//                                     generations in the form of music, dance, storytelling, and
//                                     celebration — always as shared experiences.
//                                 </p>
//                                 <p className="mb-5 text-gray-700">
//                                     A Ghotul was never just a structure. It was a{" "}
//                                     <span className="font-semibold">living community</span>, alive with
//                                     rhythm, laughter, and belonging. Friendships blossomed here,
//                                     cultures were celebrated, and every voice found space to be heard.
//                                 </p>
//                                 <p className="mb-5 text-gray-700">
//                                     Inspired by this spirit,{" "}
//                                     <span className="font-semibold">
//                                         Ghotul Backpackers Hostel is reimagined
//                                     </span>{" "}
//                                     as a modern-day home for travellers. At Ghotul, you don’t just
//                                     stay — you belong.
//                                 </p>

//                                 {/* Highlighted Q-style lines */}
//                                 <p className="mb-5 flex items-center gap-2 text-gray-700 font-semibold">
//                                     <HomeIcon className="w-5 h-5 text-brown-600" />
//                                     A Home Where Every Journey Begins -
//                                 </p>
//                                 <p className="mb-5 text-gray-700">
//                                     At Ghotul, we believe every traveler deserves more than just a bed
//                                     — they deserve a home, a community, and a story to carry forward.
//                                 </p>
//                                 <p className="mb-5 flex items-center gap-2 text-gray-700 font-semibold">
//                                     <QuestionMarkCircleIcon className="w-5 h-5 text-brown-600" />
//                                     The Problem We Saw -
//                                 </p>
//                                 <p className="mb-5 text-gray-700">
//                                     When Shivani (B.Tech & M.Tech., IIT Kharagpur) and Rahul
//                                     (Development Sector Practioner) first came to Guwahati in 2024,
//                                     they fell in love with the culture & simplicity of life. But they
//                                     faced a struggle — finding a stay that was{" "}
//                                     <span className="font-semibold">
//                                         safe, affordable, central, and welcoming.
//                                     </span>
//                                 </p>
//                                 <p className="mb-5 text-gray-700">
//                                     For travelers, students, visitors, and families, most options were
//                                     either too expensive, too impersonal, or lacked hygiene and
//                                     comfort. Most importantly,{" "}
//                                     <span className="font-semibold">
//                                         none offered a sense of community and belonging.
//                                     </span>
//                                 </p>
//                                 <p className="mb-5 text-gray-700">
//                                     This wasn’t just their struggle — it was the silent gap experienced
//                                     by countless people arriving in Guwahati. And that gap sparked the
//                                     idea of creating something new: a{" "}
//                                     <span className="font-semibold">
//                                         space where comfort meets affordability
//                                     </span>
//                                     .
//                                 </p>
//                             </div>

//                             {/* Right column */}
//                             <div>
//                                 <p className="mb-5 flex items-center gap-2 text-gray-700 font-semibold">
//                                     <LightBulbIcon className="w-5 h-5 text-brown-600" />
//                                     The Roots That Inspire Us -
//                                 </p>
//                                 <p className="mb-5 text-gray-700">
//                                     Shivani grew up in Navodaya Vidyalaya where hostel life shaped her
//                                     values — community, sharing, and collective growth. Influenced by
//                                     the Muria-Gond tradition, she reimagined a modern Ghotul in
//                                     Guwahati.
//                                 </p>

//                                 <p className="mb-5 text-gray-700">
//                                     That dream became{" "}
//                                     <span className="font-semibold">Ghotul Backpackers Hostel</span> —
//                                     a youth-centric, affordable, safe, and welcoming space in the heart
//                                     of Guwahati. A place where :-
//                                 </p>

//                                 {/* Bullet list with icons */}
//                                 <ul className="mb-8 space-y-3 text-gray-700">
//                                     <li className="flex items-center gap-2">
//                                         <UsersIcon className="w-5 h-5 text-brown-600" />
//                                         Backpackers and explorers launch their North-East journeys.
//                                     </li>
//                                     <li className="flex items-center gap-2">
//                                         <UsersIcon className="w-5 h-5 text-brown-600" />
//                                         Students and young professionals find comfort for short/long
//                                         stays.
//                                     </li>
//                                     <li className="flex items-center gap-2">
//                                         <UsersIcon className="w-5 h-5 text-brown-600" />
//                                         Business travelers and daily visitors recharge in the city center.
//                                     </li>
//                                     <li className="flex items-center gap-2">
//                                         <UsersIcon className="w-5 h-5 text-brown-600" />
//                                         Families and medical visitors find reliable, hygienic
//                                         accommodation.
//                                     </li>
//                                 </ul>

//                                 <p className="mb-5 flex items-center gap-2 text-gray-700 font-semibold">
//                                     <StarIcon className="w-5 h-5 text-brown-600" />
//                                     What You’ll Experience :-
//                                 </p>
//                                 <p className="mb-8 text-gray-700">
//                                     At Ghotul, community is at the heart of everything. Swap stories
//                                     over chai, share meals, play music, or enjoy a quiet evening.
//                                     It’s a space where{" "}
//                                     <span className="font-semibold">strangers become friends</span>,
//                                     cultures are celebrated, and every journey feels like home.
//                                 </p>

//                                 <p className="mb-5 flex items-center gap-2 text-gray-700 font-semibold">
//                                     <StarIcon className="w-5 h-5 text-brown-600" />
//                                     Why Guests Trust Us :-
//                                 </p>
//                                 <p className="mb-8 text-gray-700">
//                                     With a{" "}
//                                     <span className="font-semibold">4.9★ rating and 70% repeat visitors</span>
//                                     , Ghotul has become more than just a hostel — it’s a movement of
//                                     young people finding connection, comfort, and purpose.
//                                 </p>

//                                 <p className="mb-5 flex items-center gap-2 text-gray-700 font-semibold">
//                                     <LightBulbIcon className="w-5 h-5 text-brown-600" />
//                                     An Invitation :-
//                                 </p>
//                                 <p className="mb-5 text-gray-700">
//                                     Whether you’re here to explore the North-East, seek services in
//                                     Guwahati, or need a place that feels like home —{" "}
//                                     <span className="font-semibold">Ghotul is your space.</span>
//                                 </p>

//                                 {/* Author Info */}
//                                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-8">
//                                     <div className="flex items-center gap-4">
//                                         <div>
//                                             <h4 className="font-semibold text-[#1d2b3a]">Shivani Sahu</h4>
//                                             <span className="text-sm text-gray-500">( Ghotul ) Owner</span>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* story3 */}
//             {/* <section className="bg-white py-16 px-[5%]">

//                 <div className="text-center mb-12">
//                     <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-gray-800 relative inline-block">
//                         <span className="relative z-10">OUR STORY</span>
//                         <span className="absolute left-[-80px] top-1/2 w-16 h-[1px] bg-gray-400 hidden sm:block"></span>
//                         <span className="absolute right-[-80px] top-1/2 w-16 h-[1px] bg-gray-400 hidden sm:block"></span>
//                     </h2>
//                 </div>


//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">

//                     <div className="w-full">
//                         <img
//                             src="/Images/Blog/Cover.jpg"
//                             alt="Travel Inspiration"
//                             className="w-full h-[300px] sm:h-[400px] object-cover rounded-lg shadow-lg"
//                         />
//                     </div>

//                     <div className="text-left">
//                         <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-4 leading-snug">
//                             — BEST PLACES TO VISIT IN OCTOBER IN INDIA FOR A RELAXING ESCAPE
//                         </h3>
//                         <p className="text-gray-600 mb-3 text-sm sm:text-base">
//                             Theme: <span className="font-semibold">Travel Inspiration</span>
//                         </p>
//                         <p className="text-gray-700 mb-6 text-sm sm:text-base leading-relaxed">
//                             October is one of the best times to slow down. With pleasant weather
//                             and fewer crowds, it is perfect for planning a quiet vacation to one
//                             of the best October travel destinations in India. From the coastlines
//                             to the mountains, explore hidden gems and enjoy a peaceful getaway.
//                         </p>

//                         <button aria-label="Read now " className="bg-yellow-700 hover:bg-yellow-800 text-white px-6 py-3 rounded-md text-sm sm:text-base font-semibold shadow-md transition">
//                             READ NOW
//                         </button>
//                     </div>
//                 </div>
//             </section> */}

//         </>
//     )
// }


// export default TraditionsPage;





/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import Image from "next/image";
import CountUp from "react-countup";
import Taj from "../../../public/Images/NavMain.png";
import {
    UsersIcon,
    GlobeAltIcon,
    QuestionMarkCircleIcon,
    LightBulbIcon,
    StarIcon,
    HomeIcon,

} from "@heroicons/react/24/solid";
// import { FaBed, FaHome, FaSmileBeam } from "react-icons/fa";
import { GiPartyPopper, GiFeather, GiCrystalBall } from "react-icons/gi";

const TraditionsPage = () => {
    // const stats = [
    //     {
    //         icon: <UsersIcon className="w-8 sm:w-10 h-8 sm:h-10 brown-text" />,
    //         value: 3000,
    //         suffix: "+",
    //         label: "Travellers Welcomed with Warmth & Stories",
    //     },
    //     {
    //         icon: <GlobeAltIcon className="w-8 sm:w-10 h-8 sm:h-10 brown-text" />,
    //         value: 50,
    //         suffix: "+",
    //         label: "International Guests Experienced Ghotul Spirit",
    //     },
    //     {
    //         icon: <FaHome className="w-8 sm:w-10 h-8 sm:h-10 brown-text" />,
    //         value: 2000,
    //         suffix: "+",
    //         label: "Solo Explorers Found Companionship & Comfort",
    //     },
    //     {
    //         icon: <FaSmileBeam className="w-8 sm:w-10 h-8 sm:h-10 brown-text" />,
    //         value: 71,
    //         suffix: "%",
    //         label: "Guests Return — One Stay is Never Enough",
    //     },
    //     {
    //         icon: <StarIcon className="w-8 sm:w-10 h-8 sm:h-10 brown-text" />,
    //         value: 4.9,
    //         suffix: "★",
    //         label: "Average Rating Across Platforms",
    //     },
    //     {
    //         icon: <FaBed className="w-8 sm:w-10 h-8 sm:h-10 brown-text" />,
    //         value: 90,
    //         suffix: "%",
    //         label: "Guests Call Ghotul Their 'Home Away from Home'",
    //     },
    //     {
    //         icon: <GiPartyPopper className="w-8 sm:w-10 h-8 sm:h-10 brown-text" />,
    //         value: 0,
    //         suffix: "∞",
    //         label: "Countless Memories Created — and Many More to Come",
    //     },
    // ];

    return (
        <>
            {/* 🌿 Hero Section */}
            <section
                className="relative h-[300px] sm:h-[450px] md:h-[550px] lg:h-[600px] bg-cover bg-center"
                style={{ backgroundImage: `url(${Taj.src})` }}
            >
                <div className="absolute inset-0 bg-black/25"></div>
            </section>

            {/* 🌍 Visitor Stats */}
            {/* <section className="bg-[#F9FEFE] w-full mt-10 sm:mt-16 mb-8 px-3 sm:px-6 md:px-10">
                <div className="w-full max-w-7xl mx-auto bg-white rounded-[20px] shadow-2xl py-8 sm:py-10 px-3 sm:px-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 sm:gap-8 text-center">
                        {stats.map((item, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center transition-all duration-300 hover:scale-105 hover:shadow-lg rounded-lg p-2 sm:p-3"
                            >
                                <div className="mb-2 w-14 sm:w-16 h-14 sm:h-16 rounded-full bg-[#F4E1D2] hover:bg-[#E6C9A8] flex items-center justify-center transition-all duration-300">
                                    {item.icon}
                                </div>

                                <h3 className="text-xl sm:text-2xl font-bold text-[#A34717]">
                                    {item.suffix === "∞" ? (
                                        "∞"
                                    ) : (
                                        <CountUp
                                            end={item.value}
                                            duration={2.5}
                                            separator=","
                                            decimals={item.value % 1 !== 0 ? 1 : 0}
                                        />
                                    )}
                                    {item.suffix !== "∞" && item.suffix}
                                </h3>

                                <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* 🪶 Ghotul Tradition */}
            {/* <section className="bg-[#f9fefe] py-10 sm:py-16 px-4 sm:px-[5%]">
                <div className="max-w-5xl mx-auto bg-white rounded-[20px] shadow-2xl p-6 sm:p-10 md:p-14">
                    <div className="text-center">
                        <h2 className="inline-block text-white font-semibold text-sm sm:text-base md:text-lg px-4 py-2 rounded-md brown-bg mb-6">
                            GHOTUL TRADITION
                        </h2>
                        <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-10 sm:mb-16">
                            Ghotul is the Muria-Gond community house designed for the youths —
                            an autonomous, residential classroom where young people imbibe the
                            knowledge of collective traditional wisdom and value systems,
                            passed down generations through diverse forms of creative
                            expression and shared experiences.
                        </p>

                        <h2 className="inline-block text-white font-semibold text-sm sm:text-base md:text-lg px-4 py-2 rounded-md brown-bg mb-6">
                            OUR INSPIRATION
                        </h2>
                        <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                            Carrying this legacy of shared knowledge into contemporary times,
                            Ghotul Stays acts as a hub for fostering a society that promotes
                            sensitivity towards cultures through creative expressions such as
                            art, music, storytelling, and experience-sharing.
                        </p>
                    </div>
                </div>
            </section> */}

            {/* 🏡 Story About Us */}
            <section className="bg-[#f9fefe] py-10 sm:py-16 px-4 sm:px-[5%]">
                <div className="max-w-6xl mx-auto bg-white rounded-[20px] shadow-2xl p-6 sm:p-10 md:p-16">
                    {/* Heading */}
                    <div className="text-center mb-10 sm:mb-12">
                        <span className="brown-bg text-xs sm:text-sm md:text-base px-4 py-1 rounded-full uppercase tracking-widest text-gray-700">
                            About Us
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mt-4 text-[#1d2b3a]">
                            Story Behind Ghotul
                        </h2>
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 text-gray-700 text-sm sm:text-base leading-relaxed">
                        {/* Left Column */}
                        <div>

                            <p className="mb-3 flex items-center gap-2 font-semibold">
                                <GiFeather className="w-5 h-5 text-[#A34717]" />
                                Meaning Of Ghotul -
                            </p>
                            <p className="mb-5">
                                <span className="font-semibold">Ghotul</span> takes its name
                                from the <span className="font-semibold">Muria–Gond</span>{" "}
                                tradition of Bastar — an autonomous, residential space where
                                young people came together to live, learn, and grow. Knowledge
                                was passed down through generations in the form of music, dance,
                                storytelling, and celebration — always as shared experiences.
                            </p>
                            <p className="mb-5">
                                A Ghotul was never just a structure. It was a{" "}
                                <span className="font-semibold">living community</span>, alive
                                with rhythm, laughter, and belonging.
                            </p>
                            <p className="mb-5">
                                Inspired by this spirit,{" "}
                                <span className="font-semibold">
                                    Ghotul Backpackers Hostel is reimagined
                                </span>{" "}
                                as a modern-day home for travellers. At Ghotul, you don’t just
                                stay — you belong.
                            </p>

                            <p className="mb-3 flex items-center gap-2 font-semibold">
                                <HomeIcon className="w-5 h-5 text-[#A34717]" />
                                A Home Where Every Journey Begins -
                            </p>
                            <p className="mb-5">
                                At Ghotul, we believe every traveler deserves more than just a
                                bed — they deserve a home, a community, and a story to carry
                                forward.
                            </p>

                            <p className="mb-3 flex items-center gap-2 font-semibold">
                                <QuestionMarkCircleIcon className="w-5 h-5 text-[#A34717]" />
                                The Problem We Saw -
                            </p>
                            <p className="mb-5 leading-relaxed text-gray-800">
                                When Shivani and Rahul came to Guwahati in 2024, they struggled to find a{" "}
                                <span className="font-semibold text-black">
                                    safe, respectful, and community-driven hostel
                                </span>
                                . Most existing options were either{" "}
                                <span className="font-semibold text-black">
                                    unaffordable
                                </span>{" "}
                                or lacked the{" "}
                                <span className="font-semibold text-black">
                                    sense of safety and decency travellers deserve
                                </span>{" "}
                                — with issues like{" "}
                                <span className="italic font-medium text-black">
                                    misconduct, poor hygiene, and the open tolerance of illegal substances
                                </span>{" "}
                                making them unfit for those seeking a{" "}
                                <span className="font-semibold text-black">
                                    supportive and comfortable environment
                                </span>
                                . <br /><br /> That’s where the idea of{" "}
                                <span className="font-bold text-black">Ghotul</span>{" "}
                                was born — a space that{" "}
                                <span className="font-semibold text-black">
                                    redefines travel stays by combining comfort with community
                                </span>
                                , where travellers feel{" "}
                                <span className="font-bold text-black">secure</span>,{" "}
                                <span className="font-bold text-black">respected</span>, and{" "}
                                <span className="font-bold text-black">truly at home</span>.

                            </p>

                        </div>

                        {/* Right Column */}
                        <div>
                         

                            <p className="mb-3 flex items-center gap-2 font-semibold">
                                <LightBulbIcon className="w-5 h-5 text-[#A34717]" />
                                The Roots That Inspire Us -
                            </p>
                            <p className="mb-5">
                                Shivani grew up in hostel life at Navodaya Vidyalaya, where
                                community and sharing shaped her values — inspired by
                                Muria-Gond tradition, she reimagined it in Guwahati.
                            </p>
                            <p className="mb-6">
                                That dream became{" "}
                                <span className="font-semibold">Ghotul Backpackers Hostel</span>
                            </p>
                            <p className="mb-5 flex items-center gap-2 font-semibold">
                                <GiCrystalBall className="w-5 h-5 text-[#A34717]" />
                                We image Ghotul to be space where -
                            </p>
                            <ul className="space-y-2 mb-4">
                                {[
                                    {
                                        title: "Backpackers & Explorers",
                                        desc: " Plan their North-East adventures here — finding co-travelers, sharing routes, and creating memories that last a lifetime."
                                    },
                                    {
                                        title: "Students & Professionals",
                                        desc: "Enjoy comfortable, affordable, and secure stays — right at the city’s center for easy connectivity and travel."
                                    },
                                    {
                                        title: "Business Travellers",
                                        desc: "Discover a reliable base they return to — every visit as convenient and welcoming as the last."
                                    },
                                    {
                                        title: "Families & Medical Visitors",
                                        desc: "Experience clean, hygienic, and caring stays they can trust during their time in the city."
                                    },
                                ].map((item, idx) => (
                                    <li key={idx} className="flex gap-2 items-start">
                                        <UsersIcon className="w-6 h-6 text-[#A34717] flex-shrink-0" />
                                        <div>
                                            <p className="font-semibold text-black text-[15px]">{item.title}</p>
                                            <p className="text-[14px] leading-relaxed text-gray-700">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>


                            <p className="mb-3 flex items-center gap-2 font-semibold">
                                <StarIcon className="w-5 h-5 text-[#A34717]" />
                                Why Guests Trust Us -
                            </p>
                            <p className="mb-5 leading-relaxed">
                                Rated <span className="font-semibold">4.9★</span> with{" "}
                                <span className="font-semibold">70% guests returning</span>, Ghotul stands for{" "}
                                <span className="font-semibold">safety, hygiene, comfort, and belonging</span> —
                                redefining and reimagining what a hostel experience can be for any traveler
                                exploring <span className="font-semibold">Guwahati</span> or
                                <span className="font-semibold"> Northeast India</span>!
                            </p>


                            {/* <p className="mb-3 flex items-center gap-2 font-semibold">
                                <LightBulbIcon className="w-5 h-5 text-[#A34717]" />
                                An Invitation -
                            </p>
                            <p>
                                Whether exploring North-East or visiting Guwahati —{" "}
                                <span className="font-semibold">
                                    Ghotul is your home away from home.
                                </span>
                            </p>

                            <div className="mt-8">
                                <h4 className="font-semibold text-[#1d2b3a]">
                                    Shivani Sahu <span className="text-gray-500 text-sm">(Owner)</span>
                                </h4>
                            </div> */}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default TraditionsPage;
