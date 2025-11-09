
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { FaMapMarkerAlt } from "react-icons/fa";

// Images import

import Img1 from "../../../public/Images/Destinations/Kamakhya_Temple_-_DEV_8829.jpg"
import Img2 from "../../../public/Images/Destinations/unmada island.webp"
import Img3 from "../../../public/Images/Destinations/cruz.jpg"
import Img4 from "../../../public/Images/Destinations/Assam_State_Museum.jpg"
import Img5 from "../../../public/Images/Destinations/zoo.avif"
import Img6 from "../../../public/Images/Destinations/lake.jpg"
import Img7 from "../../../public/Images/Destinations/bazar.jpg"
import Img8 from "../../../public/Images/Destinations/Apollo-Hospitals-Rourkela.png"
import Img9 from "../../../public/Images/Destinations/madex.jpg"
import Img10 from "../../../public/Images/Destinations/market.avif"
import Img11 from "../../../public/Images/Destinations/railway.jpg"
import Img12 from "../../../public/Images/Destinations/bus.jpg"
import Img13 from "../../../public/Images/Destinations/airpoart.avif"
import Img14 from "../../../public/Images/Destinations/sillong.jpg"

const images = [
    {
        src: Img1,
        title: "Kamakhya Temple",
        desc: "One of India's oldest Shakti Peethas, Kamakhya Temple sits atop Nilachal Hill and is a major spiritual landmark of Guwahati.",
        link: "https://en.wikipedia.org/wiki/Kamakhya_Temple",
        maps: "https://www.google.com/maps/place/Kamakhya+Temple,+Guwahati",
        distance: "8 km",
    },
    {
        src: Img2,
        title: "Umananda Island / Temple",
        desc: "A peaceful island on the Brahmaputra River, home to the Umananda Temple dedicated to Lord Shiva, accessible via ferry.",
        link: "https://en.wikipedia.org/wiki/Umananda_Island",
        maps: "https://www.google.com/maps/place/Umananda+Island,+Guwahati",
        distance: "6 km",
    },
    {
        src: Img3,
        title: "Brahmaputra River Cruise (Alfresco)",
        desc: "Enjoy a serene sunset or dinner cruise on the majestic Brahmaputra River, offering city views and cultural entertainment.",
        link: "https://en.wikipedia.org/wiki/Brahmaputra_River",
        maps: "https://www.google.com/maps/place/Brahmaputra+River,+Guwahati",
        distance: "5 km",
    },
    {
        src: Img4,
        title: "Assam State Museum",
        desc: "Cultural museum exhibiting ancient sculptures, textiles, tribal artifacts, and manuscripts showcasing Assamese heritage.",
        link: "https://en.wikipedia.org/wiki/Assam_State_Museum",
        maps: "https://www.google.com/maps/place/Assam+State+Museum,+Guwahati",
        distance: "4.5 km",
    },
    {
        src: Img5,
        title: "Assam State Zoo cum Botanical Garden",
        desc: "Home to diverse flora and fauna, this urban sanctuary blends wildlife preservation with scenic botanical landscapes.",
        link: "https://en.wikipedia.org/wiki/Assam_State_Zoo_cum_Botanical_Garden",
        maps: "https://www.google.com/maps/place/Assam+Zoo+cum+Botanical+Garden,+Guwahati",
        distance: "800 m",
    },
    {
        src: Img6,
        title: "Dighalipukhuri Lake & Boating",
        desc: "A historic lake in central Guwahati offering boating facilities and peaceful surroundings for relaxation and photography.",
        link: "https://www.lonelyplanet.com/india/northeast-states/guwahati/attractions/dighalipukhuri-park/a/poi-sig/1150478/356415",
        maps: "https://www.google.com/maps/place/Dighalipukhuri,+Guwahati",
        distance: "6 km",
    },
    {
        src: Img7,
        title: "Fancy Bazaar (Guwahati)",
        desc: "A vibrant market known for traditional clothes, jewelry, and delicious Assamese street food — Guwahati’s shopping hub.",
        link: "https://wikimapia.org/30898038/Fancy-Bazar",
        maps: "https://www.google.com/maps/place/Fancy+Bazar,+Guwahati",
        distance: "7.5 km",
    },
    {
        src: Img8,
        title: "Apollo Hospital (Guwahati)",
        desc: "A multi-specialty hospital offering advanced medical facilities, diagnostics, and emergency care in the city center.",
        link: "https://www.apollohospitals.com/locations/india/guwahati/",
        maps: "https://www.google.com/maps/place/Apollo+Hospitals,+Guwahati",
        distance: "500 m",
    },
    {
        src: Img9,
        title: "MedX Medicos (Medical Store)",
        desc: "A reliable pharmacy near Ghotul Homestays providing quick access to medicines and health essentials.",
        link: "https://www.justdial.com/Guwahati/Medx-Medicos-Behind-City-CenterGaneshguri-Ganeshguri/9999PX361-X361-220608203955-Y1U2_BZDET",
        maps: "https://www.google.com/maps/place/MedX+Medicos,+Guwahati",
        distance: "500 m",
    },
    {
        src: Img10,
        title: "Ganeshguri Market",
        desc: "A lively marketplace for local shopping, cafes, and eateries — a must-visit spot for city vibes and food lovers.",
        link: "https://en.wikipedia.org/wiki/Ganeshguri",
        maps: "https://www.google.com/maps/place/Ganeshguri+Market,+Guwahati",
        distance: "1 km",
    },
    {
        src: Img11,
        title: "Guwahati Railway Station",
        desc: "Major railway hub of Northeast India connecting Guwahati to cities like Delhi, Kolkata, and Mumbai.",
        link: "https://en.wikipedia.org/wiki/Guwahati_railway_station",
        maps: "https://www.google.com/maps/place/Guwahati+Railway+Station",
        distance: "4.5 km",
    },
    {
        src: Img12,
        title: "Khanapara (Bus Stand to Shillong)",
        desc: "A key transportation hub toward Shillong and Upper Assam, also known for its cultural events and exhibitions.",
        link: "https://en.wikipedia.org/wiki/Khanapara",
        maps: "https://www.google.com/maps/place/Khanapara,+Guwahati",
        distance: "5.5 km",
    },
    {
        src: Img13,
        title: "Guwahati Airport (LGBI)",
        desc: "Lokpriya Gopinath Bordoloi International Airport — gateway to Northeast India, handling both domestic and international flights.",
        link: "https://en.wikipedia.org/wiki/Lokpriya_Gopinath_Bordoloi_International_Airport",
        maps: "https://www.google.com/maps/place/Lokpriya+Gopinath+Bordoloi+International+Airport,+Guwahati",
        distance: "21 km",
    },
    {
        src: Img14,
        title: "Shillong",
        desc: "Known as the Scotland of the East, Shillong offers lush hills, waterfalls, caves, and a rich local culture.",
        link: "https://en.wikipedia.org/wiki/Shillong",
        maps: "https://www.google.com/maps/place/Shillong",
        distance: "95 km",
    },
];


// --- Types ---
// interface DestinationPoint {
//     id: number;
//     name: string;
//     distance: string;
//     icon: Element;
//     angle: number;
//     radius: number;
// }

// --- Utility: Position on circle ---
// const getPositionOnCircle = (angle: number, radius: number) => {
//     const rad = (angle * Math.PI) / 180;
//     const x = radius * Math.cos(rad);
//     const y = radius * Math.sin(rad);
//     return { x, y };
// };

// --- Swiper Custom Nav ---
const CustomNav = () => {
    const swiper = useSwiper();
    return (
        <div className="flex justify-between items-center absolute top-1/2 w-full px-4 -translate-y-1/2 z-20">
            <button
                onClick={() => swiper.slidePrev()}
                className="w-10 h-10 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center"
                aria-label="Previous Slide"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 rotate-180"
                    viewBox="0 0 56.898 91"
                >
                    <path
                        d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z"
                        transform="translate(56.898) rotate(90)"
                        fill="#fff"
                    />
                </svg>
            </button>
            <button
                onClick={() => swiper.slideNext()}
                className="w-10 h-10 bg-white/30 hover:bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center"
                aria-label="Next Slide"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    viewBox="0 0 56.898 91"
                >
                    <path
                        d="M45.5,0,91,56.9,48.452,24.068,0,56.9Z"
                        transform="translate(56.898) rotate(90)"
                        fill="#fff"
                    />
                </svg>
            </button>
        </div>
    );
};

// --- Radius groups (px) ---
// const radiusGroups = [90, 180, 270, 340, 450, 1000];

// Assign radius group based on km distance
// const getRadiusGroup = (kmDistance: number) => {
//     if (kmDistance < 1) return radiusGroups[0];
//     if (kmDistance < 5) return radiusGroups[1];
//     if (kmDistance < 10) return radiusGroups[2];
//     if (kmDistance > 20) return radiusGroups[3];
//     return radiusGroups[5];
// };

// --- Page Component ---
const Page = () => {
    // Group destinations by radius
    // const groupedByRadius: Record<number, DestinationPoint[]> = {};
    // images.forEach((item, index) => {
    //     const [name, rawDistance] = item.title.split(" - ");
    //     let kmDistance = 1;
    //     if (rawDistance.includes("km")) {
    //         kmDistance = parseFloat(rawDistance.replace("km", "").trim());
    //     } else if (rawDistance.includes("m")) {
    //         kmDistance = parseFloat(rawDistance.replace("m", "").trim()) / 1000;
    //     }
    //     const radius = getRadiusGroup(kmDistance);
    //     const dest: DestinationPoint = {
    //         id: index + 1,
    //         name,
    //         distance: rawDistance,
    //         icon: <FaMapMarkerAlt className="text-lg" />,
    //         angle: 0,
    //         radius,
    //     };
    //     if (!groupedByRadius[radius]) groupedByRadius[radius] = [];
    //     groupedByRadius[radius].push(dest);
    // });

    // Assign angles evenly
    // Object.values(groupedByRadius).forEach((group) => {
    //     const groupCount = group.length;
    //     group.forEach((dest, i) => {
    //         dest.angle = (360 / groupCount) * i;
    //     });
    // });

    // const destinations = Object.values(groupedByRadius).flat();
    // const MAP_SIZE = 600;
    // const CENTER = MAP_SIZE / 2;

    return (
        <div className="light-brown-bg">
            {/* Banner Section */}
            <div
                className="relative flex items-center justify-center h-[300px] sm:h-[400px] md:h-[500px] bg-cover bg-center"
                style={{ backgroundImage: `url(${Img14.src})` }}
            >
                <div className="absolute inset-0 bg-black/40"></div>

                {/* <div className="absolute inset-0 flex flex-col justify-end sm:px-10 ">
                   
                    <div className="flex ml-20 items-center gap-4 mb-0 pb-5">
                        <span className="block mb-12 w-10 sm:w-16 md:w-20 h-[2px] bg-white"></span>
                        <h1 className="text-xl sm:text-1xl cinzel-text md:text-2xl lg:text-3xl text-white leading-snug">
                            🏞️ Dive into the scenic  <br />  “🌅 Explore the scenic charm and mesmerizing views of the place — <br /> where every sight tells a story. ✨”
                        </h1>


                     
                        <div className=" ml-auto w-fit px-4 py-2 light-brown-bg text-gray-800 rounded shadow text-lg sm:text-xl">
                            <Link href="/" className="text-gray-700 hover:text-white">
                                Home
                            </Link>{" "}
                            &nbsp;/&nbsp;
                            <span className="brown-text">Destinations</span>
                        </div>
                    </div>
                </div> */}
            </div>

            {/* Destinations */}
            <section className="bg-white py-12 px-4 sm:px-8 lg:px-16">
                {/* Heading */}
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:ml-30 cinzel-text flex items-center gap-3 text-center md:text-left">
                        <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
                        Spots
                    </h1>
                    <h3 className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl sm:max-w-2xl text-center md:text-left">
                        Explore famous attractions around us{" "}
                        <span className="font-semibold"></span> and{" "}
                        <span className="font-semibold"></span>
                    </h3>
                </div>

                {/* Grid */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {images.map((item, index) => {
                        const [place, distance] = item.title.split(" - ");

                        return (
                            <div
                                key={index}
                                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                            >
                                {/* Image */}
                                <div className="relative w-full h-48 overflow-hidden">
                                    <Image
                                        src={item.src}
                                        alt={place}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                                        <FaMapMarkerAlt className="text-red-400" /> {item.distance}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5 flex flex-col justify-between h-[120px]">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-0">{place}</h3>
                                    <p className="text-sm text-gray-500 ">Just {item.distance} away</p>

                                    <a
                                        href={item.link}
                                        className="text-yellow-700 hover:underline text-sm font-medium inline-block"
                                    >
                                        Explore More
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Map Section */}
            {/* <div className="hidden lg:block p-6 text-center rounded-lg">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:ml-30 cinzel-text flex items-center gap-3 text-center md:text-left">
                        <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
                        Locations
                    </h1>
                </div>
                <div
                    className="relative mx-auto mb-5  "
                    style={{ width: MAP_SIZE, height: MAP_SIZE, maxWidth: "90vw", maxHeight: "90vw" }}
                >
                    <svg
                        viewBox={`0 0 ${MAP_SIZE} ${MAP_SIZE}`}
                        className="absolute top-0 left-0 w-full h-full"
                    >
                        {destinations.map((dest) => {
                            const { x, y } = getPositionOnCircle(dest.angle, dest.radius);
                            const endX = CENTER + x;
                            const endY = CENTER + y;
                            const controlX = (CENTER + endX) / 2 + 60 * Math.sin((dest.angle * Math.PI) / 180);
                            const controlY = (CENTER + endY) / 2 - 60 * Math.cos((dest.angle * Math.PI) / 180);
                            return (
                                <path
                                    key={dest.id}
                                    d={`M${CENTER},${CENTER} Q${controlX},${controlY} ${endX},${endY}`}
                                    stroke="#999"
                                    fill="transparent"
                                    strokeDasharray="5"
                                />
                            );
                        })}
                    </svg>

                    <div
                        className="absolute bg-orange-600 text-white rounded-full p-4 shadow-md z-10"
                        style={{ top: CENTER, left: CENTER, transform: "translate(-50%, -50%)" }}
                        aria-label="Center Location"
                    >
                        <FaMapMarkerAlt className="text-3xl sm:text-4xl" />
                    </div>

                    {destinations.map((dest) => {
                        const { x, y } = getPositionOnCircle(dest.angle, dest.radius);
                        return (
                            <div
                                key={dest.id}
                                className="absolute w-[140px] sm:w-[160px] text-center flex flex-col items-center"
                                style={{
                                    top: CENTER,
                                    left: CENTER,
                                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                                }}
                            >
                                <div className="bg-black text-white p-2 sm:p-3 rounded-full shadow-md">
                                    {dest.icon}
                                </div>
                                <div className="text-xs sm:text-sm mt-2 font-medium leading-tight max-w-[140px]">
                                    <div>{dest.name}</div>
                                    <div className="text-gray-500 text-[10px] sm:text-xs">{dest.distance}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div> */}

            {/* Near places */}
            <section className="bg-white py-16 px-[5%]">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
                        Nearby Attractions & Essentials
                    </h2>
                    <p className="text-gray-600 mt-2 text-sm sm:text-base">
                        Explore the most visited places and nearby spots from Ghotul.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {images.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden border border-gray-100"
                        >
                            <div className="p-4 space-y-2">
                                <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                                <a
                                    href={item.link}
                                    className="text-yellow-700 hover:underline text-sm font-medium inline-block"
                                >
                                    Explore More
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Carousel Section */}
            <section className="w-full mt-10 mb-10 bg-white px-4 sm:px-6 py-10 relative">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10 gap-6 md:gap-0">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:ml-30 cinzel-text flex items-center gap-3 text-center md:text-left">
                        <span className="block w-12 sm:w-16 md:w-20 h-[1px] bg-gray-500"></span>
                        Our Destinations
                    </h1>
                    <h3 className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl sm:max-w-2xl text-center md:text-left">
                        In&nbsp;<span className="font-semibold">just</span>&nbsp;3 months, travellers have rated us{" "}
                        <span className="font-semibold">4.9★</span> and{" "}
                        <span className="font-semibold">71%</span> of guests are repeat customers.
                    </h3>
                </div>

                <Swiper
                    grabCursor
                    loop
                    slidesPerView={"auto"}
                    spaceBetween={20}
                    className="w-full max-w-[1540px] h-[250px] sm:h-[280px] mx-auto relative"
                >
                    {images.map((item, index) => (
                        <SwiperSlide
                            key={index}
                            className="!w-[220px] sm:!w-[240px] relative rounded-lg shadow-md bg-white overflow-hidden"
                        >
                            <div className="w-full h-[140px] sm:h-[160px] relative">
                                <Image
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 640px) 220px, 240px"
                                    priority={index < 3}
                                />
                            </div>
                            <div className="p-3">
                                <h3 className="text-base font-semibold text-gray-800 mb-1">
                                    {item.title}
                                </h3>
                                {/* <p className="text-sm text-yellow-700 cursor-pointer">{item.link}</p> */}
                                 <a
                                    href={item.link}
                                    className="text-yellow-700 hover:underline text-sm font-medium inline-block"
                                >
                                    Explore More
                                </a>
                            </div>
                        </SwiperSlide>
                    ))}
                    <CustomNav />
                </Swiper>
            </section>

        </div>
    );
};

export default Page;
