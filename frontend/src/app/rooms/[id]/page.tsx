/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-explicit-any */

/* eslint-disable @next/next/no-img-element */
"use client";

import { useParams } from "next/navigation";
// import RoomsData from "../../../../public/data/Room.json";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Link from "next/link";
import { useEffect, useState } from "react";

// Heroicons
import {
    WifiIcon,
    GiftIcon,
    TvIcon,
    SunIcon,
    UserIcon,
    CakeIcon,
    PuzzlePieceIcon,
    DevicePhoneMobileIcon,
    CurrencyRupeeIcon,
    BookmarkIcon,
} from "@heroicons/react/24/solid";
import {
    BeakerIcon,
    SparklesIcon,
    TruckIcon,
} from "@heroicons/react/24/solid";

import { SofaIcon, CoffeeIcon, ShowerHeadIcon, CupSoda, Droplet } from "lucide-react"; // for sofa icon


import "swiper/css";
import "swiper/css/pagination";
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";


export default function RoomDetailPage() {
    const params = useParams();
    const { id } = params;

    const [room, setRoom] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);

    // useEffect(() => {
    //     const fetchRoom = async () => {
    //         try {
    //             const res = await fetch(`${baseUrl}/api/rooms/${id}`);
    //             const json = await res.json();

    //             // backend returns: { success: true, data: room }
    //             setRoom(json.data || null);
    //         } catch (err) {
    //             console.error("ERROR FETCHING ROOM:", err);
    //             setRoom(null);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     fetchRoom();
    // }, [id]);



    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [nights, setNights] = useState(1);
    const [extraMattress, setExtraMattress] = useState(false);
    const [extraSuitePerson1, setExtraSuitePerson1] = useState(false);
    const [extraSuitePerson2, setExtraSuitePerson2] = useState(false);

    useEffect(() => {
        const fetchRoom = async () => {
            try {
                const res = await fetch(`${baseUrl}/api/room-details/${id}`);
                const json = await res.json();

                setRoom(json.data || null);
            } catch (err) {
                console.error("ERROR FETCHING ROOM:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchRoom();
    }, [id]);

    if (loading)
        return (
            <div className="flex justify-center items-center py-20">
                <div className="w-12 h-12 border-4 border-[#8B3B0F]/30 border-t-[#8B3B0F] rounded-full animate-spin"></div>
            </div>
        );

    if (!room)
        return (
            <div className="text-center py-20">
                <h2 className="text-3xl font-bold">Room not found</h2>
                <Link href="/rooms" className="brown-text underline mt-4 block">
                    Go Back
                </Link>
            </div>
        );
    const photos = Array.isArray(room?.photos)
        ? room.photos
        : room?.photos
            ? [room.photos]
            : [];

    let extraCost = 0;


    if (room.extraMattressEnabled && extraMattress) {
        extraCost = room.extraMattressPrice;
    }

    if (room.suiteExtra?.enable) {
        if (extraSuitePerson1) extraCost = room.suiteExtra.priceFor1;
        if (extraSuitePerson2) extraCost = room.suiteExtra.priceFor2;
    }
    // console.log("Sending image:", room.photos[0]);


    return (
        <>
            {/* Banner Section */}
            <div
                className="relative flex items-center justify-center h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] bg-cover bg-center"
                style={{
                    backgroundImage: `url("/Images/slide/7.png")`, // public folder ke andar ka path
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/25"></div>


            </div>

            {/* Room Details Section */}
            <div className="w-full py-16 px-4 sm:px-8 lg:px-12 light-brown-bg">
                <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold mb-6 brown-text">
                    {room.title}
                </h2>

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
                    {/* Left Section */}
                    <div className="lg:w-2/3 w-full p-3 rounded-2xl">
                        {/* Swiper */}
                        <Swiper
                            spaceBetween={20}
                            speed={800}
                            modules={[Pagination]}
                            pagination={{ clickable: true }}
                            className="w-full h-[300px] sm:h-[350px] lg:h-[400px] bg-white shadow-lg rounded-xl overflow-hidden"
                        >
                            {photos.map((photo: string, index: number) => (
                                <SwiperSlide key={index}>
                                    <img
                                        src={photo.startsWith("/") ? photo : `/${photo}`}
                                        alt={`${room.title} ${index + 1}`}
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </SwiperSlide>
                            ))}

                        </Swiper>

                        {/* Key Features */}
                        <div className="py-8">
                            <h2 className="text-2xl sm:text-3xl font-bold mb-6 brown-text">
                                Key Features
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                                {room.features?.map((feature: string, i: number) => {

                                    // ❗ Feature → Icon map
                                    const iconMap: any = {
                                        "Air-Condition": SunIcon,
                                        "Free Wi-Fi": WifiIcon,
                                        "Parking": TruckIcon,
                                        "Toiletries": ShowerHeadIcon,
                                        "Locker Facility": GiftIcon, // or choose another icon
                                        "Water Bottle": CupSoda,
                                        "Common Seating Area": SofaIcon,
                                    };

                                    const IconComponent = iconMap[feature] || SunIcon; // fallback

                                    return (
                                        <div
                                            key={i}
                                            className="flex items-center gap-3 bg-white rounded-xl shadow-md p-4"
                                        >
                                            <IconComponent className="w-10 h-10 brown-text" />
                                            <p className="font-medium brown-text text-lg">{feature}</p>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Description */}
                            <h2 className="text-2xl sm:text-3xl font-bold mt-10 mb-4 brown-text">
                                Description
                            </h2>
                            <p className="text-sm sm:text-base brown-text leading-relaxed">
                                {room.description} <br />{room.Moredescription}

                            </p>


                            {/* SERVICES */}
                            <h2 className="text-3xl font-bold mt-10 mb-4 brown-text">Services</h2>

                            <div className="bg-white p-4 rounded-xl shadow-md">
                                <h3 className="font-semibold text-lg flex items-center gap-2">
                                    <GiftIcon className="w-5 h-5 brown-text" /> Free
                                </h3>
                                <ul className="list-disc list-inside ml-5 brown-text">
                                    {room.services?.free?.map((s: string, i: number) => (
                                        <li key={i}>{s}</li>
                                    ))}
                                </ul>

                                <h3 className="font-semibold text-lg flex items-center gap-2 mt-5">
                                    <CurrencyRupeeIcon className="w-5 h-5 brown-text" /> Paid
                                </h3>
                                <ul className="list-disc list-inside ml-5 brown-text">
                                    {room.services?.paid?.map((s: string, i: number) => (
                                        <li key={i}>{s}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* House Rules */}
                            <h2 className="text-2xl sm:text-3xl font-bold mt-10 mb-4 brown-text">
                                House Rules
                            </h2>
                            <div className="bg-white rounded-xl shadow-md p-4 flex flex-col gap-2 text-sm sm:text-base brown-text">
                                <p><span className="font-semibold">Check-in:</span>  {room.rules?.checkIn}</p>
                                <p><span className="font-semibold">Check-out:</span> {room.rules?.checkOut}</p>
                                <p><span className="font-semibold">Payment:</span> At check-in</p>
                                {/* <p>Early check-in / late check-out subject to availability & may attract extra charges</p>
                                <p>AC Timings: <span className="font-semibold">Common Area: 12 PM - 10 PM, Dormitories: 8 PM - 10 AM And</span> <br />
                                    Private and Suite Rooms: Can be used as per your convenience during your stay.
                                </p>
                                <p>No Alcohol allowed in the premises</p>
                                <p>Smoking is allowed in designated spaces</p> */}
                                {room.rules?.general?.map((rule: string, i: number) => (
                                    <p key={i}>{rule}</p>
                                ))}

                                <details className="bg-gray-50 p-3 rounded-lg">
                                    <summary className="cursor-pointer font-medium">Check-in Rules</summary>
                                    <ul className="list-disc list-inside mt-2">
                                        <li>Starts from: 1 PM</li>
                                        <li>Late Check-in: Inform before 6 PM else booking considered cancelled</li>
                                        <li>Valid Government ID required at check-in (Passport for foreign nationals)</li>
                                    </ul>
                                </details>

                                <details className="bg-gray-50 p-3 rounded-lg">
                                    <summary className="cursor-pointer font-medium">Check-out Rules</summary>
                                    <ul className="list-disc list-inside mt-2">
                                        <li>Vacate bed by: 11:00 AM</li>
                                        <li>Extend stay: Inform a day in advance with payment</li>
                                        <li>Leave premises by: 12:00 PM after checkout</li>
                                    </ul>
                                </details>

                                <details className="bg-gray-50 p-3 rounded-lg">
                                    <summary className="cursor-pointer font-medium">Cancellation Policy</summary>
                                    {/* <ul className="list-disc list-inside mt-2">
                                        <li>Free cancellation up to 48 hrs before check-in</li>
                                        <li>Within 48 hrs: 1st night charged</li>
                                        <li>No show: Full booking charged</li>
                                        <li>Early check-out: No refund</li>
                                        <li>Groups (5+ guests): Free cancellation up to 7 days before; else 1 night/guest charged</li>
                                    </ul> */}
                                    <ul className="list-disc ml-5 mt-2">
                                        {room.rules?.cancellation?.map((c: string, i: number) => (
                                            <li key={i}>{c}</li>
                                        ))}
                                    </ul>
                                </details>
                            </div>

                            {/* Services */}
                            <h2 className="text-2xl sm:text-3xl font-bold mt-10 mb-4 brown-text">
                                Services
                            </h2>
                            <div className="bg-white rounded-xl shadow-md p-4 flex flex-col gap-4 text-sm sm:text-base brown-text">
                                <h3 className="font-semibold text-lg flex items-center gap-2"><GiftIcon className="w-5 h-5 text-brown-600" /> Free</h3>
                                {/* <ul className="list-disc list-inside ml-5">
                                    <li>Parking</li>
                                    <li>Wifi</li>
                                    <li>Common Hangout area</li>
                                    <li>Board games</li>
                                    <li>In house activities</li>
                                    <li>Terrace</li>
                                    <li>Common Kitchen</li>
                                    <li>Common Television</li>
                                    <li>Lock & Key - 100 deposit (Returned at the time of Key deposit)</li>
                                </ul> */}
                                <ul className="list-disc list-inside ml-5 brown-text">
                                    {room.services?.free?.map((s: string, i: number) => (
                                        <li key={i}>{s}</li>
                                    ))}
                                </ul>
                                <h3 className="font-semibold text-lg flex items-center gap-2"><CurrencyRupeeIcon className="w-5 h-5 text-brown-600" /> Paid</h3>
                                {/* <ul className="list-disc list-inside ml-5">
                                    <li>In-house Cafe</li>
                                    <li>Laundry - 100/- per wash</li>
                                    <li>Towel - 50/- per day</li>
                                    <li>Storage Facility - 100/- per day</li>
                                </ul> */}
                                <ul className="list-disc list-inside ml-5 brown-text">
                                    {room.services?.paid?.map((s: string, i: number) => (
                                        <li key={i}>{s}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Contact */}
                            <h2 className="text-2xl sm:text-3xl font-bold mt-10 mb-4 brown-text flex items-center gap-2">
                                <DevicePhoneMobileIcon className="w-6 h-6 text-brown-600" /> Contact
                            </h2>
                            <p className="text-sm sm:text-base brown-text font-semibold">📞 9365737060</p>

                            {/* Property Policy */}
                            <details className="mt-6 bg-white rounded-xl shadow-md p-4 cursor-pointer group">
                                <summary className="flex items-center justify-between font-bold text-lg sm:text-xl brown-text cursor-pointer">
                                    Property Policy
                                    <span className="transition-transform duration-300 group-open:rotate-180">▼</span>
                                </summary>
                                <ul className="mt-4 text-sm sm:text-base brown-text flex flex-col gap-2 list-disc list-inside">
                                    <li>
                                        <span className="font-semibold">Guests are required to make a 40% advance payment</span> at the time of the booking (unless otherwise specified for certain periods). For reservations made with a partial advance payment, the remaining balance must be settled upon arrival at the property during check-in.
                                    </li>
                                    <li>
                                        Our standard <span className="font-semibold">check-in time is 1 PM</span> and the standard <span className="font-semibold">check-out time is 11 AM</span>. Early check-in and late check-out requests are subject to availability, and may also attract an additional fee at the property discretion.
                                    </li>
                                    <li>
                                        This homestay is open for <span className="font-semibold">families with kids, groups, and couples</span>. Guests aged <span className="font-semibold">13 and above are considered adults</span> and will incur additional charges.
                                    </li>
                                    <li>
                                        We only accept a <span className="font-semibold">government ID</span> as valid identification proof. No local IDs shall be accepted at the time of check-in.
                                    </li>
                                    <li>
                                        Guests are <span className="font-semibold">not permitted to bring outsiders</span> inside the building or any rooms.
                                    </li>
                                    <li>
                                        We believe in <span className="font-semibold">self-help</span> and do not provide luggage assistance or room services.
                                    </li>
                                    <li>
                                        <span className="font-semibold">Alcohol consumption</span> is allowed only inside the private rooms. And it is completely restricted anywhere else.
                                    </li>
                                    <li>
                                        <span className="font-semibold">Drug and substance usage</span> is strictly banned inside and around the property.
                                    </li>
                                    <li>
                                        <span className="font-semibold">Quiet Hours</span> are from 10 PM to 8 AM. Do not play loud music or cause nuisance, as the place is located in a residential area. Please respect neighbours and culture around.
                                    </li>
                                    <li>
                                        We do not accept credit cards, only <span className="font-semibold">UPI, cash, or bank transfer</span>.
                                    </li>
                                    <li>
                                        All guests are advised to <span className="font-semibold">secure their belongings</span> at all times. The property is not liable for any loss, theft, or damage to personal items.
                                    </li>
                                    <li>
                                        <span className="font-semibold">Right to admission reserved.</span>
                                    </li>
                                </ul>
                            </details>

                            {/* Location */}
                            <h2 className="text-2xl sm:text-3xl font-bold mt-6 mb-6 brown-text">
                                Location
                            </h2>

                            <div className="w-full rounded-xl overflow-hidden shadow-md mt-2">
                                <iframe
                                    src={room.locationMapUrl}
                                    width="100%"
                                    height="300"
                                    className="sm:h-[450px]"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>

                    {/* Right Section (Booking Form) */}
                    <div className="lg:w-1/3 w-full sticky top-24 bg-white p-4 sm:p-8 rounded-2xl shadow-lg flex flex-col gap-4">
                        <div className="border-2 border-yellow-400 rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-center flex justify-center items-end">
                            <h2 className="text-3xl sm:text-4xl font-bold flex items-baseline gap-1 brown-text">
                                <span className="text-3xl sm:text-4xl">₹</span>
                                {room.price + extraCost}
                                <span className="text-sm sm:text-base font-semibold text-[#A34717] ml-1">
                                    +GST/night
                                </span>
                            </h2>

                        </div>

                        <div className="flex flex-col sm:flex-row justify-around brown-bg py-2 sm:py-3 rounded-xl text-white font-medium text-xs sm:text-sm gap-2 sm:gap-4">
                            <div className="flex items-center gap-1 sm:gap-2">
                                👤 Adults: {room.adults}
                            </div>
                            <div className="flex items-center gap-1 sm:gap-2">
                                📏 Size: {room.size}
                            </div>
                        </div>
                        <span>
                            {/* {["4", "5"].includes(room.id) && ( */}
                            {room.extraMattressEnabled && (
                                <div className="flex items-center gap-2 mt-3">
                                    <input
                                        type="checkbox"
                                        id="extraMattress"
                                        checked={extraMattress}
                                        onChange={(e) => setExtraMattress(!extraMattress)}
                                        className="cursor-pointer w-4 h-4"
                                    />
                                    <label htmlFor="extraMattress" className="cursor-pointer text-sm">
                                        1 Extra Mattress/Adult (₹{room.extraMattressPrice} extra)
                                    </label>
                                </div>
                            )}

                            {/* {room.id === "6" && ( */}
                            {room.suiteExtra?.enable && (
                                <div className="flex flex-col gap-2 mt-3">

                                    {/* Option 1 */}
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="extraSuitePerson1"
                                            checked={extraSuitePerson1}
                                            onChange={(e) => {
                                                setExtraSuitePerson1(e.target.checked);
                                                if (e.target.checked) setExtraSuitePerson2(false); // prevent selecting both
                                            }}
                                            className="cursor-pointer w-4 h-4"
                                        />
                                        <label htmlFor="extraSuitePerson1" className="cursor-pointer text-sm">
                                            1 Extra Adult (₹{room.suiteExtra.priceFor1} extra)
                                        </label>
                                    </div>

                                    {/* Option 2 */}
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="extraSuitePerson2"
                                            checked={extraSuitePerson2}
                                            onChange={(e) => {
                                                setExtraSuitePerson2(e.target.checked);
                                                if (e.target.checked) setExtraSuitePerson1(false); // prevent selecting both
                                            }}
                                            className="cursor-pointer w-4 h-4"
                                        />
                                        <label htmlFor="extraSuitePerson2" className="cursor-pointer text-sm">
                                            2 Extra Adults (₹{room.suiteExtra.priceFor2} extra)
                                        </label>
                                    </div>

                                </div>
                            )}

                        </span>

                        <form className="flex flex-col gap-3">
                            {/* CHECK-IN */}
                            <div>
                                <label className="block text-xs sm:text-sm brown-text mb-1">CHECK-IN</label>
                                <input
                                    type="date"
                                    className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
                                    value={checkIn}
                                    min={new Date().toISOString().split("T")[0]}
                                    onChange={(e) => setCheckIn(e.target.value)}
                                    required
                                />
                            </div>

                            {/* CHECK-OUT */}
                            <div>
                                <label className="block text-xs sm:text-sm brown-text mb-1">CHECK-OUT</label>
                                <input
                                    type="date"
                                    className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
                                    value={checkOut}
                                    min={checkIn || new Date().toISOString().split("T")[0]}
                                    onChange={(e) => setCheckOut(e.target.value)}
                                    required
                                />
                            </div>

                            {/* NUMBER OF NIGHTS */}
                            <div>
                                <label className="block text-xs sm:text-sm brown-text mb-1">NUMBER OF NIGHTS</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={nights}
                                    onChange={(e) => setNights(Number(e.target.value))}
                                    placeholder="Enter number of nights"
                                    className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
                                    required
                                />
                            </div>

                            {/* ✅ VALIDATION LOGIC */}
                            {(() => {
                                if (!checkIn || !checkOut || nights <= 0) return false;

                                const inDate = new Date(checkIn);
                                const outDate = new Date(checkOut);
                                const dayDiff = Math.ceil((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24));

                                // Disable if checkout <= checkin OR entered nights doesn’t match actual date diff
                                if (outDate <= inDate || nights !== dayDiff) return false;

                                return true;
                            })() ? (

                                <Link
                                    href={{
                                        pathname: `/checkout/${room.id}`,
                                        query: {
                                            id: room.id,
                                            title: room.title,
                                            price: extraMattress ? room.price + 300 : room.price,
                                            size: room.size,
                                            adults: room.adults,
                                            images: encodeURIComponent(room?.photos?.[0] ?? ""),
                                            description: room.description,
                                            checkIn,
                                            checkOut,
                                            nights,
                                            totalPrice: (room.price + extraCost) * nights,
                                        },
                                    }}
                                    
                                >
                                    <button
                                        aria-label="Book now"
                                        type="button"
                                        className="w-full py-2 sm:py-3 brown-bg hover:opacity-90 text-white text-sm sm:text-lg rounded-full flex items-center justify-center gap-2 mt-2"
                                    >
                                        <BookmarkIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                                        BOOK NOW
                                    </button>
                                </Link>
                            ) : (
                                <button
                                    aria-label="Book now"
                                    type="button"
                                    disabled
                                    className="w-full py-2 sm:py-3 bg-gray-700 cursor-not-allowed text-white text-sm sm:text-lg rounded-full flex items-center justify-center gap-2 mt-2"
                                >
                                    <BookmarkIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                                    BOOK NOW
                                </button>
                            )}
                        </form>


                    </div>
                </div>
            </div>
        </>
    );
}







