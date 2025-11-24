// /* eslint-disable prefer-const */
// /* eslint-disable @typescript-eslint/no-explicit-any */

// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
// import { useRouter } from "next/navigation";
// import { User } from "firebase/auth";


// type Room = {
//     id: string;
//     type: string;
//     title: string;
//     image: string;
//     description: string;
//     adults: number;
//     href: string;
//     size: string;
//     price: number;
//     photos: string[];
// };

// type Availability = {
//     [date: string]: {
//         [roomId: string]: boolean | { [subRoom: string]: boolean };
//     };
// };

// type AvailabilityCalendarProps = {
//     onBookingComplete?: () => void;
//     user: User | null;
// };

// function getWeekDates(startDate: Date): string[] {
//     const result: string[] = [];
//     for (let i = 0; i < 7; i++) {
//         const d = new Date(startDate);
//         d.setDate(startDate.getDate() + i);
//         result.push(d.toISOString().split("T")[0]);
//     }
//     return result;
// }

// const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({ onBookingComplete, user }) => {
//     const router = useRouter();
//     const [roomsData, setRoomsData] = useState<Room[]>([]);
//     const [availability, setAvailability] = useState<Availability>({});
//     const [startDate, setStartDate] = useState(() => {
//         const now = new Date();
//         now.setHours(0, 0, 0, 0);
//         return now;
//     });
//     const [dates, setDates] = useState<string[]>([]);

//     const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://69.62.81.52:5000" || "https://ghotulstays.com";



//     // week dates
//     useEffect(() => {
//         setDates(getWeekDates(startDate));
//     }, [startDate]);

//     // fetch rooms + availability
//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const roomsRes = await axios.get(`${API_URL}/api/rooms`);
//                 const rooms = roomsRes.data;
//                 setRoomsData(rooms);
//                 if (!dates.length) return;
//                 const start = dates[0];
//                 const end = dates[dates.length - 1];
//                 const availabilityRes = await axios.get(`${API_URL}/api/availability`, { params: { startDate: start, endDate: end } });
//                 const availabilityMap: any = {};

//                 availabilityRes.data.forEach((item: any) => {
//                     const d = String(item.date);
//                     const rid = String(item.roomId);
//                     if (!availabilityMap[d]) availabilityMap[d] = {};
//                     availabilityMap[d][rid] = item.status;
//                 });

//                 setAvailability(availabilityMap);
//             } catch (e) {
//                 console.error("fetch error", e);
//             }
//         };
//         fetchData();
//     }, [dates]);

//     const goToPreviousWeek = () => {
//         const newStart = new Date(startDate);
//         newStart.setDate(startDate.getDate() - 7);
//         setStartDate(newStart);
//     };

//     const goToNextWeek = () => {
//         const newStart = new Date(startDate);
//         newStart.setDate(startDate.getDate() + 7);
//         setStartDate(newStart);
//     };

//     const getStatusColor = (status: boolean) => {
//         if (status === true) return "green-color";
//         if (status === false) return "red-color";
//         return "yellow-color";
//     };


//     return (
//         <div className="w-full light-brown-bg relative p-4 sm:p-6 md:p-10 flex flex-col min-h-screen">
//             {/* Header */}
//             <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
//                 <button
//                     onClick={goToPreviousWeek}
//                     className="flex items-center gap-2 px-4 py-2 bg-[#9e5729] text-white rounded-lg hover:bg-[#7d421f] transition"
//                 >
//                     <IoMdArrowBack /> Previous
//                 </button>

//                 <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#9e5729] text-center">
//                     {dates.length > 0 &&
//                         `${new Date(dates[0]).toLocaleDateString("default", {
//                             month: "short",
//                             day: "numeric",
//                         })} - ${new Date(dates[6]).toLocaleDateString("default", {
//                             month: "short",
//                             day: "numeric",
//                             year: "numeric",
//                         })}`}
//                 </h2>

//                 <button
//                     onClick={goToNextWeek}
//                     className="flex items-center gap-2 px-4 py-2 bg-[#9e5729] text-white rounded-lg hover:bg-[#7d421f] transition"
//                 >
//                     Next <IoMdArrowForward />
//                 </button>
//             </div>

//             {/* Legend */}
//             <div className="flex flex-wrap gap-4 mb-6 justify-center text-sm sm:text-base">
//                 <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 green-color rounded"></div> Available
//                 </div>
//                 <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 yellow-color rounded"></div> Pending
//                 </div>
//                 <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 red-color rounded"></div> Booked
//                 </div>
//                 <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 bg-blue-200 rounded"></div> Expired
//                 </div>
//             </div>

//             {/* Table */}
//             <div className="overflow-x-auto flex-1">
//                 <table className="min-w-[900px] w-full border-collapse text-sm md:text-base bg-white rounded-lg shadow">
//                     <thead>
//                         <tr className="bg-[#9e5729] text-white">
//                             <th className="p-3 border text-left w-[220px]">Room</th>
//                             {dates.map((date) => (
//                                 <th key={date} className="p-2 border text-center whitespace-nowrap">
//                                     {new Date(date).toLocaleDateString("default", {
//                                         weekday: "short",
//                                         day: "numeric",
//                                     })}
//                                 </th>
//                             ))}
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {roomsData.map((room) => {
//                             const roomId = String(room.id);
//                             const firstDate = dates[0];
//                             const sampleData = availability[firstDate]?.[roomId];

//                             const isPrivate = room.type?.toLowerCase().includes("private");
//                             const isSuite = room.type?.toLowerCase().includes("suite");
//                             const isDorm = room.type?.toLowerCase().includes("dorm");

//                             const today = new Date();
//                             today.setHours(0, 0, 0, 0);

//                             // 🟢 Private Rooms
//                             if (isPrivate && sampleData && typeof sampleData === "object") {
//                                 return Object.keys(sampleData).map((subKey) => (
//                                     <tr key={`${room.id}-${subKey}`} className="even:bg-gray-50">
//                                         <td className="p-3 border text-left font-semibold">
//                                             {room.title} - {subKey}
//                                             <div className="text-xs text-gray-500">{room.type}</div>
//                                         </td>
//                                         {dates.map((date) => {
//                                             const roomData = availability[date]?.[roomId];
//                                             const currentDate = new Date(date);
//                                             const isExpired = currentDate < today;

//                                             if (isExpired) {
//                                                 return (
//                                                     <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
//                                                         Expired
//                                                     </td>
//                                                 );
//                                             }

//                                             const subStatus =
//                                                 roomData && typeof roomData === "object"
//                                                     ? roomData[subKey] ?? true
//                                                     : true;
//                                             return <td key={date} className={`p-3 border ${getStatusColor(subStatus)}`}></td>;
//                                         })}
//                                     </tr>
//                                 ));
//                             }

//                             // 🟢 Suites
//                             if (isSuite) {
//                                 return (
//                                     <tr key={room.id} className="even:bg-gray-50">
//                                         <td className="p-3 border text-left font-semibold">
//                                             {room.title}
//                                             <div className="text-xs text-gray-500">{room.type}</div>
//                                         </td>
//                                         {dates.map((date) => {
//                                             const roomData = availability[date]?.[roomId];
//                                             const currentDate = new Date(date);
//                                             const isExpired = currentDate < today;

//                                             if (isExpired) {
//                                                 return (
//                                                     <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
//                                                         Expired
//                                                     </td>
//                                                 );
//                                             }

//                                             let isAvailable = false;
//                                             if (typeof roomData === "boolean") isAvailable = roomData;
//                                             else if (roomData && typeof roomData === "object")
//                                                 isAvailable = Object.values(roomData).some((v) => v ?? true);
//                                             else isAvailable = true;

//                                             return (
//                                                 <td key={date} className={`p-3 border text-center  font-medium ${getStatusColor(isAvailable)}`}>
//                                                     {isAvailable ? "Available" : "Booked"}
//                                                 </td>
//                                             );
//                                         })}
//                                     </tr>
//                                 );
//                             }

//                             // 🟢 Dorm Rooms
//                             if (isDorm && sampleData && typeof sampleData === "object") {
//                                 return (
//                                     <tr key={room.id} className="even:bg-gray-50">
//                                         <td className="p-3 border text-left font-semibold">
//                                             {room.title}
//                                             <div className="text-xs text-gray-500">{room.type}</div>
//                                         </td>
//                                         {dates.map((date) => {
//                                             const roomData = availability[date]?.[roomId];
//                                             const currentDate = new Date(date);
//                                             const isExpired = currentDate < today;

//                                             if (isExpired) {
//                                                 return (
//                                                     <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
//                                                         Expired
//                                                     </td>
//                                                 );
//                                             }

//                                             if (roomData && typeof roomData === "object") {
//                                                 const totalBeds = Object.keys(roomData).length;
//                                                 const availableBeds = Object.values(roomData).filter((v) => v ?? true).length;
//                                                 const isFullyBooked = availableBeds === 0;
//                                                 const bgClass = isFullyBooked ? "red-color" : "green-color";
//                                                 return (
//                                                     <td key={date} className={`p-3 border text-black text-center font-medium ${bgClass}`}>
//                                                         {`${availableBeds}/${totalBeds} beds`}
//                                                     </td>
//                                                 );
//                                             }

//                                             return (
//                                                 <td key={date} className="p-3 border text-black text-center font-medium green-color">
//                                                     All beds available
//                                                 </td>
//                                             );
//                                         })}
//                                     </tr>
//                                 );
//                             }

//                             // 🟢 Default case
//                             return (
//                                 <tr key={room.id} className="even:bg-gray-50">
//                                     <td className="p-3 border text-left font-semibold">
//                                         {room.title}
//                                         <div className="text-xs text-gray-500">{room.type}</div>
//                                     </td>
//                                     {dates.map((date) => {
//                                         const roomData = availability[date]?.[roomId];
//                                         const currentDate = new Date(date);
//                                         const isExpired = currentDate < today;

//                                         if (isExpired) {
//                                             return (
//                                                 <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
//                                                     Expired
//                                                 </td>
//                                             );
//                                         }

//                                         let isAvailable =
//                                             typeof roomData === "boolean"
//                                                 ? roomData
//                                                 : roomData && typeof roomData === "object"
//                                                     ? Object.values(roomData).some((v) => v ?? true)
//                                                     : true;

//                                         return (
//                                             <td key={date} className={`p-3 border text-center  font-medium ${getStatusColor(isAvailable)}`}>
//                                                 {typeof roomData === "object"
//                                                     ? `${Object.values(roomData).filter((v) => v ?? true).length}/${Object.keys(roomData).length} beds`
//                                                     : isAvailable
//                                                         ? "Available"
//                                                         : "Booked"}
//                                             </td>
//                                         );
//                                     })}
//                                 </tr>
//                             );
//                         })}
//                     </tbody>
//                 </table>
//             </div>

//         </div>
//     );
// };

// export default AvailabilityCalendar;




















/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import axios from "axios";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import { User } from "firebase/auth";

type Room = {
    id: string;
    type: string;
    title: string;
    image: string;
    description: string;
    adults: number;
    href?: string;
    size: string;
    price: number;
    photos: string[];
};

type Availability = {
    [date: string]: {
        [roomId: string]: boolean | { [subRoom: string]: boolean };
    };
};

type AvailabilityCalendarProps = {
    onBookingComplete?: () => void;
    user: User | null;
};

function getWeekDates(startDate: Date): string[] {
    const result: string[] = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(startDate);
        d.setDate(startDate.getDate() + i);
        result.push(d.toISOString().split("T")[0]);
    }
    return result;
}

// function iterateDates(startISO: string, endISO: string) {
//     const dates: string[] = [];
//     let cur = new Date(startISO);
//     const end = new Date(endISO);
//     cur.setHours(0, 0, 0, 0);
//     end.setHours(0, 0, 0, 0);
//     while (cur <= end) {
//         dates.push(cur.toISOString().split("T")[0]);
//         cur.setDate(cur.getDate() + 1);
//     }
//     return dates;
// }

function iterateDates(startISO: string, endISO: string) {
    const dates: string[] = [];

    // Split YYYY-MM-DD manually to avoid timezone offset
    const [sy, sm, sd] = startISO.split("-").map(Number);
    const [ey, em, ed] = endISO.split("-").map(Number);

    let cur = new Date(sy, sm - 1, sd);
    const end = new Date(ey, em - 1, ed);

    while (cur <= end) {
        const year = cur.getFullYear();
        const month = String(cur.getMonth() + 1).padStart(2, "0");
        const day = String(cur.getDate()).padStart(2, "0");
        dates.push(`${year}-${month}-${day}`);
        cur.setDate(cur.getDate() + 1);
    }

    return dates;
}


const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({ onBookingComplete, user }) => {
    const router = useRouter();
    const [roomsData, setRoomsData] = useState<Room[]>([]);
    const [availability, setAvailability] = useState<Availability>({});
    const [startDate, setStartDate] = useState(() => {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        return now;
    });
    const [dates, setDates] = useState<string[]>([]);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://69.62.81.52:5000" || "https://ghotulstays.com";

    // --- bottom form states ---
    const [formRoomQuery, setFormRoomQuery] = useState(""); // user typed label
    const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
    const [formCheckIn, setFormCheckIn] = useState("");
    const [formCheckOut, setFormCheckOut] = useState("");
    const [formNights, setFormNights] = useState<number>(1);
    const [formAdults, setFormAdults] = useState<number>(1);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // modals / alerts
    const [showAlreadyBookedModal, setShowAlreadyBookedModal] = useState(false);
    const [alreadyBookedInfo, setAlreadyBookedInfo] = useState<{ roomId?: string; dates?: string[] } | null>(null);
    const [alertMessage, setAlertMessage] = useState<string | null>(null);

    const suggestionsRef = useRef<HTMLDivElement | null>(null);

    // week dates
    useEffect(() => {
        setDates(getWeekDates(startDate));
    }, [startDate]);

    // fetch rooms + availability
    useEffect(() => {
        const fetchData = async () => {
            try {
                // const roomsRes = await axios.get(`${API_URL}/api/rooms`);
                // const rooms = roomsRes.data;
                // setRoomsData(rooms);
                const roomsRes = await axios.get(`${API_URL}/api/rooms`);

                let rooms = roomsRes.data?.data || roomsRes.data || [];

                if (!Array.isArray(rooms)) {
                    console.warn("⚠️ rooms is not an array, resetting to []", rooms);
                    rooms = [];
                }

                setRoomsData(rooms);
                

                if (!dates.length) return;
                const start = dates[0];
                const end = dates[dates.length - 1];
                const availabilityRes = await axios.get(`${API_URL}/api/availability`, { params: { startDate: start, endDate: end } });
                const availabilityMap: any = {};

                availabilityRes.data.forEach((item: any) => {
                    const d = String(item.date);
                    const rid = String(item.roomId);
                    if (!availabilityMap[d]) availabilityMap[d] = {};
                    availabilityMap[d][rid] = item.status;
                });

                setAvailability(availabilityMap);
            } catch (e) {
                console.error("fetch error", e);
            }
        };
        fetchData();
    }, [dates]);

    const goToPreviousWeek = () => {
        const newStart = new Date(startDate);
        newStart.setDate(startDate.getDate() - 7);
        setStartDate(newStart);
    };

    const goToNextWeek = () => {
        const newStart = new Date(startDate);
        newStart.setDate(startDate.getDate() + 7);
        setStartDate(newStart);
    };

    const getStatusColor = (status: boolean) => {
        if (status === true) return "green-color";
        if (status === false) return "red-color";
        return "yellow-color";
    };

    // ---------- Helper: isRoomAvailableForRange ----------
    const isRoomAvailableForRange = (roomId: string, startISO: string, endISO: string) => {
        const range = iterateDates(startISO, endISO);
        for (const d of range) {
            const dayEntry = availability[d];
            if (!dayEntry) {
                // if backend has no info for that date assume available (or change to false if you prefer)
                continue;
            }
            const roomStatus = dayEntry[roomId];

            // if boolean -> true means available
            if (typeof roomStatus === "boolean") {
                if (!roomStatus) return false; // booked on that day
                continue;
            }

            // if object (dorm beds) -> we treat as available if any subRoom is true
            if (roomStatus && typeof roomStatus === "object") {
                const anyAvailable = Object.values(roomStatus).some((v) => v ?? true);
                if (!anyAvailable) return false; // fully booked that day
                continue;
            }

            // if no status present -> assume available
        }
        return true;
    };

    // ---------- Room suggestions (title + id) ----------
    const roomOptions = useMemo(() => {
        return roomsData.map((r) => ({ id: r.id, label: `${r.title} — ${r.id}` }));
    }, [roomsData]);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (!suggestionsRef.current) return;
            if (!suggestionsRef.current.contains(e.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener("click", handler);
        return () => document.removeEventListener("click", handler);
    }, []);

    // when user changes checkIn/checkOut update nights automatically (if both set)
    useEffect(() => {
        if (!formCheckIn || !formCheckOut) return;
        const inDate = new Date(formCheckIn + "T00:00:00");
        const outDate = new Date(formCheckOut + "T00:00:00");
        const diff = Math.ceil((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24));
        if (diff > 0) setFormNights(diff);
    }, [formCheckIn, formCheckOut]);

    // ---------- Submit from bottom form ----------
    const handleFormBook = () => {
        // validation
        if (!selectedRoomId) {
            setAlertMessage("Please select a room from suggestions.");
            return;
        }
        if (!formCheckIn || !formCheckOut) {
            setAlertMessage("Please select both check-in and check-out dates.");
            return;
        }
        const inD = new Date(formCheckIn);
        const outD = new Date(formCheckOut);
        if (outD <= inD) {
            setAlertMessage("Check-out must be after check-in.");
            return;
        }
        // check availability using helper
        const available = isRoomAvailableForRange(selectedRoomId, formCheckIn, formCheckOut);
        if (!available) {
            setAlreadyBookedInfo({ roomId: selectedRoomId, dates: iterateDates(formCheckIn, formCheckOut) });
            setShowAlreadyBookedModal(true);
            return;
        }

        // available -> navigate to room detail page (or booking/checkout as per your flow)
        const params = new URLSearchParams({
            checkIn: formCheckIn,
            checkOut: formCheckOut,
            nights: String(formNights),
            adults: String(formAdults),
        }).toString();

        // choose route: you said room page should render; adjust to /checkout if you prefer
        // router.push(`/rooms/${selectedRoomId}?${params}`);
        window.location.href = `/rooms/${selectedRoomId}?${params}`;
    };

    return (
        <div className="w-full light-brown-bg relative p-4 sm:p-6 md:p-10 flex flex-col min-h-screen">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
                <button
                    onClick={goToPreviousWeek}
                    className="flex items-center gap-2 px-4 py-2 bg-[#9e5729] text-white rounded-lg hover:bg-[#7d421f] transition"
                >
                    <IoMdArrowBack /> Previous
                </button>

                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#9e5729] text-center">
                    {dates.length > 0 &&
                        `${new Date(dates[0]).toLocaleDateString("default", {
                            month: "short",
                            day: "numeric",
                        })} - ${new Date(dates[6]).toLocaleDateString("default", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                        })}`}
                </h2>

                <button
                    onClick={goToNextWeek}
                    className="flex items-center gap-2 px-4 py-2 bg-[#9e5729] text-white rounded-lg hover:bg-[#7d421f] transition"
                >
                    Next <IoMdArrowForward />
                </button>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-6 justify-center text-sm sm:text-base">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 green-color rounded"></div> Available
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 yellow-color rounded"></div> Pending
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 red-color rounded"></div> Booked
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-200 rounded"></div> Expired
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto flex-1">
                <table className="min-w-[900px] w-full border-collapse text-sm md:text-base bg-white rounded-lg shadow">
                    <thead>
                        <tr className="bg-[#9e5729] text-white">
                            <th className="p-3 border text-left w-[220px]">Room</th>
                            {dates.map((date) => (
                                <th key={date} className="p-2 border text-center whitespace-nowrap">
                                    {new Date(date).toLocaleDateString("default", {
                                        weekday: "short",
                                        day: "numeric",
                                    })}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {roomsData.map((room) => {
                            const roomId = String(room.id);
                            const firstDate = dates[0];
                            const sampleData = availability[firstDate]?.[roomId];

                            const isPrivate = room.type?.toLowerCase().includes("private");
                            const isSuite = room.type?.toLowerCase().includes("suite");
                            const isDorm = room.type?.toLowerCase().includes("dorm");

                            const today = new Date();
                            today.setHours(0, 0, 0, 0);

                            // Private (object status for sub-rooms)
                            if (isPrivate && sampleData && typeof sampleData === "object") {
                                return Object.keys(sampleData).map((subKey) => (
                                    <tr key={`${room.id}-${subKey}`} className="even:bg-gray-50">
                                        <td className="p-3 border text-left font-semibold">
                                            {room.title} - {subKey}
                                            <div className="text-xs text-gray-500">{room.type}</div>
                                        </td>
                                        {dates.map((date) => {
                                            const roomData = availability[date]?.[roomId];
                                            const currentDate = new Date(date);
                                            const isExpired = currentDate < today;

                                            if (isExpired) {
                                                return (
                                                    <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
                                                        Expired
                                                    </td>
                                                );
                                            }

                                            const subStatus = roomData && typeof roomData === "object" ? roomData[subKey] ?? true : true;
                                            return <td key={date} className={`p-3 border ${getStatusColor(subStatus)}`}></td>;
                                        })}
                                    </tr>
                                ));
                            }

                            // Suites
                            if (isSuite) {
                                return (
                                    <tr key={room.id} className="even:bg-gray-50">
                                        <td className="p-3 border text-left font-semibold">
                                            {room.title}
                                            <div className="text-xs text-gray-500">{room.type}</div>
                                        </td>
                                        {dates.map((date) => {
                                            const roomData = availability[date]?.[roomId];
                                            const currentDate = new Date(date);
                                            const isExpired = currentDate < today;

                                            if (isExpired) {
                                                return (
                                                    <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
                                                        Expired
                                                    </td>
                                                );
                                            }

                                            let isAvailable = false;
                                            if (typeof roomData === "boolean") isAvailable = roomData;
                                            else if (roomData && typeof roomData === "object") isAvailable = Object.values(roomData).some((v) => v ?? true);
                                            else isAvailable = true;

                                            return (
                                                <td key={date} className={`p-3 border text-center  font-medium ${getStatusColor(isAvailable)}`}>
                                                    {isAvailable ? "Available" : "Booked"}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                );
                            }

                            // Dorms
                            if (isDorm && sampleData && typeof sampleData === "object") {
                                return (
                                    <tr key={room.id} className="even:bg-gray-50">
                                        <td className="p-3 border text-left font-semibold">
                                            {room.title}
                                            <div className="text-xs text-gray-500">{room.type}</div>
                                        </td>
                                        {dates.map((date) => {
                                            const roomData = availability[date]?.[roomId];
                                            const currentDate = new Date(date);
                                            const isExpired = currentDate < today;

                                            if (isExpired) {
                                                return (
                                                    <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
                                                        Expired
                                                    </td>
                                                );
                                            }

                                            if (roomData && typeof roomData === "object") {
                                                const totalBeds = Object.keys(roomData).length;
                                                const availableBeds = Object.values(roomData).filter((v) => v ?? true).length;
                                                const isFullyBooked = availableBeds === 0;
                                                const bgClass = isFullyBooked ? "red-color" : "green-color";
                                                return (
                                                    <td key={date} className={`p-3 border text-black text-center font-medium ${bgClass}`}>
                                                        {`${availableBeds}/${totalBeds} beds`}
                                                    </td>
                                                );
                                            }

                                            return (
                                                <td key={date} className="p-3 border text-black text-center font-medium green-color">
                                                    All beds available
                                                </td>
                                            );
                                        })}
                                    </tr>
                                );
                            }

                            // Default
                            return (
                                <tr key={room.id} className="even:bg-gray-50">
                                    <td className="p-3 border text-left font-semibold">
                                        {room.title}
                                        <div className="text-xs text-gray-500">{room.type}</div>
                                    </td>
                                    {dates.map((date) => {
                                        const roomData = availability[date]?.[roomId];
                                        const currentDate = new Date(date);
                                        const isExpired = currentDate < today;

                                        if (isExpired) {
                                            return (
                                                <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
                                                    Expired
                                                </td>
                                            );
                                        }

                                        let isAvailable =
                                            typeof roomData === "boolean"
                                                ? roomData
                                                : roomData && typeof roomData === "object"
                                                    ? Object.values(roomData).some((v) => v ?? true)
                                                    : true;

                                        return (
                                            <td key={date} className={`p-3 border text-center  font-medium ${getStatusColor(isAvailable)}`}>
                                                {typeof roomData === "object"
                                                    ? `${Object.values(roomData).filter((v) => v ?? true).length}/${Object.keys(roomData).length} beds`
                                                    : isAvailable
                                                        ? "Available"
                                                        : "Booked"}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* ---------------------------
          Bottom datepicker / booking form (single-row responsive)
         --------------------------- */}
            <div className="mt-6 bg-white rounded-xl shadow-md p-4">
                <h3 className="font-semibold mb-3 brown-text">Quick Book / Search</h3>

                <div className="flex flex-col sm:flex-row gap-3 items-center">
                    {/* Room autocomplete */}
                    <div className="flex-1 relative" ref={suggestionsRef}>
                        <label className="block text-xs sm:text-sm brown-text mb-1">Room</label>
                        <input
                            type="text"
                            value={formRoomQuery}
                            onChange={(e) => {
                                setFormRoomQuery(e.target.value);
                                setShowSuggestions(true);
                                setSelectedRoomId(null);
                            }}
                            onFocus={() => setShowSuggestions(true)}
                            placeholder="Type room name or id..."
                            className="w-[450px] p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
                        />

                        {/* suggestions */}
                        {showSuggestions && roomOptions.filter(o => o.label.toLowerCase().includes(formRoomQuery.toLowerCase())).length > 0 && (
                            <div className="absolute z-40 mt-1 w-full bg-white border rounded shadow max-h-52 overflow-auto">
                                {roomOptions
                                    .filter((o) => o.label.toLowerCase().includes(formRoomQuery.toLowerCase()))
                                    .map((opt) => (
                                        <div
                                            key={opt.id}
                                            className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                                            onClick={() => {
                                                setFormRoomQuery(opt.label);
                                                setSelectedRoomId(opt.id);
                                                setShowSuggestions(false);
                                            }}
                                        >
                                            {opt.label}
                                        </div>
                                    ))}
                            </div>
                        )}
                    </div>

                    {/* Check-in */}
                    <div className="w-[500px] sm:w-56">
                        <label className="block text-xs sm:text-sm brown-text mb-1">CHECK-IN</label>
                        <input
                            type="date"
                            className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
                            value={formCheckIn}
                            min={new Date().toISOString().split("T")[0]}
                            onChange={(e) => setFormCheckIn(e.target.value)}
                        />
                    </div>

                    {/* Check-out */}
                    <div className="w-[500px] sm:w-56">
                        <label className="block text-xs sm:text-sm brown-text mb-1">CHECK-OUT</label>
                        <input
                            type="date"
                            className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
                            value={formCheckOut}
                            min={formCheckIn || new Date().toISOString().split("T")[0]}
                            onChange={(e) => setFormCheckOut(e.target.value)}
                        />
                    </div>

                    {/* Nights */}
                    <div className="w-[25px] sm:w-28">
                        <label className="block text-xs sm:text-sm brown-text mb-1">NIGHTS</label>
                        <input
                            type="number"
                            min={1}
                            value={formNights}
                            onChange={(e) => setFormNights(Number(e.target.value))}
                            className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
                        />
                    </div>

                    {/* Adults */}
                    <div className="w-[25px] sm:w-28">
                        <label className="block text-xs sm:text-sm brown-text mb-1">ADULTS</label>
                        <input
                            type="number"
                            min={1}
                            value={formAdults}
                            onChange={(e) => setFormAdults(Number(e.target.value))}
                            className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
                        />
                    </div>

                    <div className="w-[500px] sm:w-50">
                        <label className="block text-xs sm:text-sm mb-1 invisible">.</label>
                        <button
                            onClick={handleFormBook}
                            className="w-full py-2 sm:py-3 brown-bg hover:opacity-90 text-white text-sm sm:text-lg rounded-full"
                        >
                            Check
                        </button>
                    </div>
                </div>
            </div>

            {/* small alert */}
            {alertMessage && (
                <div className="fixed bottom-6 right-6 z-50 bg-white p-4 rounded shadow">
                    <div className="font-medium mb-2">Note</div>
                    <div className="text-sm">{alertMessage}</div>
                    <button onClick={() => setAlertMessage(null)} className="mt-2 text-sm underline">Close</button>
                </div>
            )}

            {/* Already booked modal */}
            {showAlreadyBookedModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl p-6 max-w-md w-full text-center">
                        <h3 className="text-xl font-bold mb-3">Selected dates unavailable</h3>
                        <p className="mb-4">Sorry — the room is already booked for at least one of the selected dates.</p>

                        <div className="text-left mb-4">
                            <div className="font-semibold">Room:</div>
                            <div className="text-sm">
                                {
                                    roomsData.find(r => String(r.id) === String(alreadyBookedInfo?.roomId))?.title
                                    || alreadyBookedInfo?.roomId
                                }
                            </div>

                            <div className="font-semibold mt-2">Dates checked:</div>
                            <div className="text-sm">
                                {alreadyBookedInfo?.dates?.map(date => {
                                    const [y, m, d] = date.split("-").map(Number);
                                    const localDate = new Date(y, m - 1, d);
                                    const year = localDate.getFullYear();
                                    const month = String(localDate.getMonth() + 1).padStart(2, "0");
                                    const day = String(localDate.getDate()).padStart(2, "0");
                                    return `${year}-${month}-${day}`;
                                }).join(", ")}

                            </div>

                        </div>

                        <div className="flex gap-3 justify-center">
                            <button
                                onClick={() => {
                                    setShowAlreadyBookedModal(false);
                                    setAlertMessage("Please pick different dates or check other rooms.");
                                }}
                                className="px-4 py-2 rounded-full border"
                            >
                                Choose other dates
                            </button>

                            <button
                                onClick={() => {
                                    // go to room page to view details
                                    setShowAlreadyBookedModal(false);
                                }}
                                className="px-4 py-2 rounded-full brown-bg text-white"
                            >
                                Close
                            </button>
                        </div>

                        <button className="absolute top-3 right-3 text-gray-500" onClick={() => setShowAlreadyBookedModal(false)}>✕</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AvailabilityCalendar;
















// /* eslint-disable prefer-const */
// /* eslint-disable @typescript-eslint/no-explicit-any */

// "use client";

// import React, { useState, useEffect, useMemo, useRef } from "react";
// import axios from "axios";
// import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
// import { useRouter } from "next/navigation";
// import { User } from "firebase/auth";

// type Room = {
//     id: string;
//     type: string;
//     title: string;
//     image: string;
//     description: string;
//     adults: number;
//     href?: string;
//     size: string;
//     price: number;
//     photos: string[];
// };

// type Availability = {
//     [date: string]: {
//         [roomId: string]: boolean | { [subRoom: string]: boolean };
//     };
// };

// type AvailabilityCalendarProps = {
//     onBookingComplete?: () => void;
//     user: User | null;
// };

// // Parse YYYY-MM-DD into a local Date (avoid timezone shift)
// const parseLocalDate = (iso: string | undefined | null) => {
//     if (!iso) return null;
//     const [y, m, d] = iso.split("-").map(Number);
//     if (!y || !m || !d) return null;
//     return new Date(y, m - 1, d);
// };

// function getWeekDates(startDate: Date): string[] {
//     const result: string[] = [];
//     for (let i = 0; i < 7; i++) {
//         const d = new Date(startDate);
//         d.setDate(startDate.getDate() + i);
//         // produce YYYY-MM-DD local string
//         result.push(d.toISOString().split("T")[0]);
//     }
//     return result;
// }

// // iterateDates: START inclusive, END exclusive (checkout exclusive)
// function iterateDates(startISO: string, endISO: string) {
//     const dates: string[] = [];
//     const start = parseLocalDate(startISO);
//     const end = parseLocalDate(endISO);
//     if (!start || !end) return dates;
//     const cur = new Date(start);
//     cur.setHours(0, 0, 0, 0);
//     const ex = new Date(end);
//     ex.setHours(0, 0, 0, 0);
//     // loop while cur < end (exclusive)
//     while (cur < ex) {
//         dates.push(cur.toISOString().split("T")[0]);
//         cur.setDate(cur.getDate() + 1);
//     }
//     return dates;
// }

// const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({ onBookingComplete, user }) => {
//     const router = useRouter();
//     const [roomsData, setRoomsData] = useState<Room[]>([]);
//     const [availability, setAvailability] = useState<Availability>({});
//     const [startDate, setStartDate] = useState(() => {
//         const now = new Date();
//         now.setHours(0, 0, 0, 0);
//         return now;
//     });
//     const [dates, setDates] = useState<string[]>([]);

//     const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://69.62.81.52:5000" || "https://ghotulstays.com";

//     // --- bottom form states ---
//     const [formRoomQuery, setFormRoomQuery] = useState(""); // user typed label
//     const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
//     const [formCheckIn, setFormCheckIn] = useState("");
//     const [formCheckOut, setFormCheckOut] = useState("");
//     const [formNights, setFormNights] = useState<number>(1);
//     const [formAdults, setFormAdults] = useState<number>(1);
//     const [showSuggestions, setShowSuggestions] = useState(false);

//     // modals / alerts
//     const [showAlreadyBookedModal, setShowAlreadyBookedModal] = useState(false);
//     const [alreadyBookedInfo, setAlreadyBookedInfo] = useState<{ roomId?: string; dates?: string[] } | null>(null);
//     const [alertMessage, setAlertMessage] = useState<string | null>(null);

//     const suggestionsRef = useRef<HTMLDivElement | null>(null);

//     // week dates
//     useEffect(() => {
//         setDates(getWeekDates(startDate));
//     }, [startDate]);

//     // fetch rooms + availability
//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const roomsRes = await axios.get(`${API_URL}/api/rooms`);
//                 const rooms = roomsRes.data;
//                 setRoomsData(rooms);
//                 if (!dates.length) return;
//                 const start = dates[0];
//                 const end = dates[dates.length - 1];
//                 const availabilityRes = await axios.get(`${API_URL}/api/availability`, { params: { startDate: start, endDate: end } });
//                 const availabilityMap: any = {};

//                 availabilityRes.data.forEach((item: any) => {
//                     // normalize date to YYYY-MM-DD using local parse to avoid TZ
//                     const pd = parseLocalDate(String(item.date));
//                     const d = pd ? pd.toISOString().split("T")[0] : String(item.date);
//                     const rid = String(item.roomId);
//                     if (!availabilityMap[d]) availabilityMap[d] = {};
//                     availabilityMap[d][rid] = item.status;
//                 });

//                 setAvailability(availabilityMap);
//             } catch (e) {
//                 console.error("fetch error", e);
//             }
//         };
//         fetchData();
//     }, [dates]);

//     const goToPreviousWeek = () => {
//         const newStart = new Date(startDate);
//         newStart.setDate(startDate.getDate() - 7);
//         setStartDate(newStart);
//     };

//     const goToNextWeek = () => {
//         const newStart = new Date(startDate);
//         newStart.setDate(startDate.getDate() + 7);
//         setStartDate(newStart);
//     };

//     const getStatusColor = (status: boolean) => {
//         if (status === true) return "green-color";
//         if (status === false) return "red-color";
//         return "yellow-color";
//     };

//     // ---------- Helper: isRoomAvailableForRange ----------
//     // Note: range is generated as [start, end) so checkout is excluded
//     const isRoomAvailableForRange = (roomId: string, startISO: string, endISO: string) => {
//         const range = iterateDates(startISO, endISO);
//         for (const d of range) {
//             const dayEntry = availability[d];
//             if (!dayEntry) {
//                 // if backend has no info for that date assume available
//                 continue;
//             }
//             const roomStatus = dayEntry[roomId];

//             // if boolean -> true means available
//             if (typeof roomStatus === "boolean") {
//                 if (!roomStatus) return false; // booked on that day
//                 continue;
//             }

//             // if object (dorm beds) -> we treat as available if any subRoom is true
//             if (roomStatus && typeof roomStatus === "object") {
//                 const anyAvailable = Object.values(roomStatus).some((v) => v ?? true);
//                 if (!anyAvailable) return false; // fully booked that day
//                 continue;
//             }

//             // if no status present -> assume available
//         }
//         return true;
//     };

//     // ---------- Room suggestions (title + id) ----------
//     const roomOptions = useMemo(() => {
//         return roomsData.map((r) => ({ id: r.id, label: `${r.title} — ${r.id}` }));
//     }, [roomsData]);

//     useEffect(() => {
//         const handler = (e: MouseEvent) => {
//             if (!suggestionsRef.current) return;
//             if (!suggestionsRef.current.contains(e.target as Node)) {
//                 setShowSuggestions(false);
//             }
//         };
//         document.addEventListener("click", handler);
//         return () => document.removeEventListener("click", handler);
//     }, []);

//     // helper: next day string for min of checkout
//     const nextDayStr = (iso?: string) => {
//         const d = parseLocalDate(iso || new Date().toISOString().split("T")[0]);
//         if (!d) return "";
//         d.setDate(d.getDate() + 1);
//         return d.toISOString().split("T")[0];
//     };

//     // when user changes checkIn/checkOut update nights automatically (if both set)
//     useEffect(() => {
//         if (!formCheckIn || !formCheckOut) {
//             return;
//         }
//         const inDate = parseLocalDate(formCheckIn);
//         const outDate = parseLocalDate(formCheckOut);
//         if (!inDate || !outDate) return;

//         // if outDate <= inDate -> invalid, set nights to 0
//         if (outDate <= inDate) {
//             setFormNights(0);
//             return;
//         }

//         const diff = Math.round(
//             (outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24)
//         );
//         setFormNights(diff > 0 ? diff : 0);
//     }, [formCheckIn, formCheckOut]);

//     // ---------- Submit from bottom form ----------
//     const handleFormBook = () => {
//         // validation
//         if (!selectedRoomId) {
//             setAlertMessage("Please select a room from suggestions.");
//             return;
//         }
//         if (!formCheckIn || !formCheckOut) {
//             setAlertMessage("Please select both check-in and check-out dates.");
//             return;
//         }

//         const inD = parseLocalDate(formCheckIn);
//         const outD = parseLocalDate(formCheckOut);
//         if (!inD || !outD) {
//             setAlertMessage("Invalid dates.");
//             return;
//         }
//         if (outD <= inD) {
//             setAlertMessage("Check-out must be after check-in.");
//             return;
//         }

//         // check availability using helper (iterateDates is exclusive of checkout)
//         const available = isRoomAvailableForRange(selectedRoomId, formCheckIn, formCheckOut);
//         if (!available) {
//             setAlreadyBookedInfo({ roomId: selectedRoomId, dates: iterateDates(formCheckIn, formCheckOut) });
//             setShowAlreadyBookedModal(true);
//             return;
//         }

//         // available -> navigate to room detail page (or booking/checkout as per your flow)
//         const params = new URLSearchParams({
//             checkIn: formCheckIn,
//             checkOut: formCheckOut,
//             nights: String(formNights),
//             adults: String(formAdults),
//         }).toString();

//         // navigate (room detail route)
//         router.push(`/rooms/${selectedRoomId}?${params}`);
//     };

//     const todayStr = new Date().toISOString().split("T")[0];

//     return (
//         <div className="w-full light-brown-bg relative p-4 sm:p-6 md:p-10 flex flex-col min-h-screen">
//             {/* Header */}
//             <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
//                 <button
//                     onClick={goToPreviousWeek}
//                     className="flex items-center gap-2 px-4 py-2 bg-[#9e5729] text-white rounded-lg hover:bg-[#7d421f] transition"
//                 >
//                     <IoMdArrowBack /> Previous
//                 </button>

//                 <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#9e5729] text-center">
//                     {dates.length > 0 &&
//                         `${new Date(dates[0]).toLocaleDateString("default", {
//                             month: "short",
//                             day: "numeric",
//                         })} - ${new Date(dates[6]).toLocaleDateString("default", {
//                             month: "short",
//                             day: "numeric",
//                             year: "numeric",
//                         })}`}
//                 </h2>

//                 <button
//                     onClick={goToNextWeek}
//                     className="flex items-center gap-2 px-4 py-2 bg-[#9e5729] text-white rounded-lg hover:bg-[#7d421f] transition"
//                 >
//                     Next <IoMdArrowForward />
//                 </button>
//             </div>

//             {/* Legend */}
//             <div className="flex flex-wrap gap-4 mb-6 justify-center text-sm sm:text-base">
//                 <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 green-color rounded"></div> Available
//                 </div>
//                 <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 yellow-color rounded"></div> Pending
//                 </div>
//                 <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 red-color rounded"></div> Booked
//                 </div>
//                 <div className="flex items-center gap-2">
//                     <div className="w-4 h-4 bg-blue-200 rounded"></div> Expired
//                 </div>
//             </div>

//             {/* Table */}
//             <div className="overflow-x-auto flex-1">
//                 <table className="min-w-[900px] w-full border-collapse text-sm md:text-base bg-white rounded-lg shadow">
//                     <thead>
//                         <tr className="bg-[#9e5729] text-white">
//                             <th className="p-3 border text-left w-[220px]">Room</th>
//                             {dates.map((date) => (
//                                 <th key={date} className="p-2 border text-center whitespace-nowrap">
//                                     {new Date(date).toLocaleDateString("default", {
//                                         weekday: "short",
//                                         day: "numeric",
//                                     })}
//                                 </th>
//                             ))}
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {roomsData.map((room) => {
//                             const roomId = String(room.id);
//                             const firstDate = dates[0];
//                             const sampleData = availability[firstDate]?.[roomId];

//                             const isPrivate = room.type?.toLowerCase().includes("private");
//                             const isSuite = room.type?.toLowerCase().includes("suite");
//                             const isDorm = room.type?.toLowerCase().includes("dorm");

//                             const today = new Date();
//                             today.setHours(0, 0, 0, 0);

//                             // Private (object status for sub-rooms)
//                             if (isPrivate && sampleData && typeof sampleData === "object") {
//                                 return Object.keys(sampleData).map((subKey) => (
//                                     <tr key={`${room.id}-${subKey}`} className="even:bg-gray-50">
//                                         <td className="p-3 border text-left font-semibold">
//                                             {room.title} - {subKey}
//                                             <div className="text-xs text-gray-500">{room.type}</div>
//                                         </td>
//                                         {dates.map((date) => {
//                                             const roomData = availability[date]?.[roomId];
//                                             const currentDate = parseLocalDate(date)!;
//                                             const isExpired = currentDate < today;

//                                             if (isExpired) {
//                                                 return (
//                                                     <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
//                                                         Expired
//                                                     </td>
//                                                 );
//                                             }

//                                             const subStatus = roomData && typeof roomData === "object" ? roomData[subKey] ?? true : true;
//                                             return <td key={date} className={`p-3 border ${getStatusColor(subStatus)}`}></td>;
//                                         })}
//                                     </tr>
//                                 ));
//                             }

//                             // Suites
//                             if (isSuite) {
//                                 return (
//                                     <tr key={room.id} className="even:bg-gray-50">
//                                         <td className="p-3 border text-left font-semibold">
//                                             {room.title}
//                                             <div className="text-xs text-gray-500">{room.type}</div>
//                                         </td>
//                                         {dates.map((date) => {
//                                             const roomData = availability[date]?.[roomId];
//                                             const currentDate = parseLocalDate(date)!;
//                                             const isExpired = currentDate < today;

//                                             if (isExpired) {
//                                                 return (
//                                                     <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
//                                                         Expired
//                                                     </td>
//                                                 );
//                                             }

//                                             let isAvailable = false;
//                                             if (typeof roomData === "boolean") isAvailable = roomData;
//                                             else if (roomData && typeof roomData === "object") isAvailable = Object.values(roomData).some((v) => v ?? true);
//                                             else isAvailable = true;

//                                             return (
//                                                 <td key={date} className={`p-3 border text-center  font-medium ${getStatusColor(isAvailable)}`}>
//                                                     {isAvailable ? "Available" : "Booked"}
//                                                 </td>
//                                             );
//                                         })}
//                                     </tr>
//                                 );
//                             }

//                             // Dorms
//                             if (isDorm && sampleData && typeof sampleData === "object") {
//                                 return (
//                                     <tr key={room.id} className="even:bg-gray-50">
//                                         <td className="p-3 border text-left font-semibold">
//                                             {room.title}
//                                             <div className="text-xs text-gray-500">{room.type}</div>
//                                         </td>
//                                         {dates.map((date) => {
//                                             const roomData = availability[date]?.[roomId];
//                                             const currentDate = parseLocalDate(date)!;
//                                             const isExpired = currentDate < today;

//                                             if (isExpired) {
//                                                 return (
//                                                     <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
//                                                         Expired
//                                                     </td>
//                                                 );
//                                             }

//                                             if (roomData && typeof roomData === "object") {
//                                                 const totalBeds = Object.keys(roomData).length;
//                                                 const availableBeds = Object.values(roomData).filter((v) => v ?? true).length;
//                                                 const isFullyBooked = availableBeds === 0;
//                                                 const bgClass = isFullyBooked ? "red-color" : "green-color";
//                                                 return (
//                                                     <td key={date} className={`p-3 border text-black text-center font-medium ${bgClass}`}>
//                                                         {`${availableBeds}/${totalBeds} beds`}
//                                                     </td>
//                                                 );
//                                             }

//                                             return (
//                                                 <td key={date} className="p-3 border text-black text-center font-medium green-color">
//                                                     All beds available
//                                                 </td>
//                                             );
//                                         })}
//                                     </tr>
//                                 );
//                             }

//                             // Default
//                             return (
//                                 <tr key={room.id} className="even:bg-gray-50">
//                                     <td className="p-3 border text-left font-semibold">
//                                         {room.title}
//                                         <div className="text-xs text-gray-500">{room.type}</div>
//                                     </td>
//                                     {dates.map((date) => {
//                                         const roomData = availability[date]?.[roomId];
//                                         const currentDate = parseLocalDate(date)!;
//                                         const isExpired = currentDate < today;

//                                         if (isExpired) {
//                                             return (
//                                                 <td key={date} className="p-3 border text-center font-medium bg-blue-200 text-gray-700">
//                                                     Expired
//                                                 </td>
//                                             );
//                                         }

//                                         let isAvailable =
//                                             typeof roomData === "boolean"
//                                                 ? roomData
//                                                 : roomData && typeof roomData === "object"
//                                                     ? Object.values(roomData).some((v) => v ?? true)
//                                                     : true;

//                                         return (
//                                             <td key={date} className={`p-3 border text-center  font-medium ${getStatusColor(isAvailable)}`}>
//                                                 {typeof roomData === "object"
//                                                     ? `${Object.values(roomData).filter((v) => v ?? true).length}/${Object.keys(roomData).length} beds`
//                                                     : isAvailable
//                                                         ? "Available"
//                                                         : "Booked"}
//                                             </td>
//                                         );
//                                     })}
//                                 </tr>
//                             );
//                         })}
//                     </tbody>
//                 </table>
//             </div>

//             {/* ---------------------------
//           Bottom datepicker / booking form (single-row responsive)
//          --------------------------- */}
//             <div className="mt-6 bg-white rounded-xl shadow-md p-4">
//                 <h3 className="font-semibold mb-3 brown-text">Quick Book / Search</h3>

//                 <div className="flex flex-col sm:flex-row gap-3 items-center">
//                     {/* Room autocomplete */}
//                     <div className="flex-1 relative" ref={suggestionsRef}>
//                         <label className="block text-xs sm:text-sm brown-text mb-1">Room</label>
//                         <input
//                             type="text"
//                             value={formRoomQuery}
//                             onChange={(e) => {
//                                 setFormRoomQuery(e.target.value);
//                                 setShowSuggestions(true);
//                                 setSelectedRoomId(null);
//                             }}
//                             onFocus={() => setShowSuggestions(true)}
//                             placeholder="Type room name or id..."
//                             className="w-[450px] p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
//                         />

//                         {/* suggestions */}
//                         {showSuggestions && roomOptions.filter(o => o.label.toLowerCase().includes(formRoomQuery.toLowerCase())).length > 0 && (
//                             <div className="absolute z-40 mt-1 w-full bg-white border rounded shadow max-h-52 overflow-auto">
//                                 {roomOptions
//                                     .filter((o) => o.label.toLowerCase().includes(formRoomQuery.toLowerCase()))
//                                     .map((opt) => (
//                                         <div
//                                             key={opt.id}
//                                             className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
//                                             onClick={() => {
//                                                 setFormRoomQuery(opt.label);
//                                                 setSelectedRoomId(opt.id);
//                                                 setShowSuggestions(false);
//                                             }}
//                                         >
//                                             {opt.label}
//                                         </div>
//                                     ))}
//                             </div>
//                         )}
//                     </div>

//                     {/* Check-in */}
//                     <div className="w-[500px] sm:w-56">
//                         <label className="block text-xs sm:text-sm brown-text mb-1">CHECK-IN</label>
//                         <input
//                             type="date"
//                             className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
//                             value={formCheckIn}
//                             min={todayStr}
//                             onChange={(e) => setFormCheckIn(e.target.value)}
//                         />
//                     </div>

//                     {/* Check-out */}
//                     <div className="w-[500px] sm:w-56">
//                         <label className="block text-xs sm:text-sm brown-text mb-1">CHECK-OUT</label>
//                         <input
//                             type="date"
//                             className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
//                             value={formCheckOut}
//                             min={formCheckIn ? nextDayStr(formCheckIn) : todayStr}
//                             onChange={(e) => setFormCheckOut(e.target.value)}
//                         />
//                     </div>

//                     {/* Nights */}
//                     <div className="w-[25px] sm:w-28">
//                         <label className="block text-xs sm:text-sm brown-text mb-1">NIGHTS</label>
//                         <input
//                             type="number"
//                             min={1}
//                             value={formNights}
//                             onChange={(e) => setFormNights(Number(e.target.value))}
//                             className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
//                         />
//                     </div>

//                     {/* Adults */}
//                     <div className="w-[25px] sm:w-28">
//                         <label className="block text-xs sm:text-sm brown-text mb-1">ADULTS</label>
//                         <input
//                             type="number"
//                             min={1}
//                             value={formAdults}
//                             onChange={(e) => setFormAdults(Number(e.target.value))}
//                             className="w-full p-2 sm:p-3 light-brown-bg brown-text rounded-md outline-none text-xs sm:text-sm text-white"
//                         />
//                     </div>

//                     <div className="w-[500px] sm:w-50">
//                         <label className="block text-xs sm:text-sm mb-1 invisible">.</label>
//                         <button
//                             onClick={handleFormBook}
//                             className="w-full py-2 sm:py-3 brown-bg hover:opacity-90 text-white text-sm sm:text-lg rounded-full"
//                         >
//                             Check
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* small alert */}
//             {alertMessage && (
//                 <div className="fixed bottom-6 right-6 z-50 bg-white p-4 rounded shadow">
//                     <div className="font-medium mb-2">Note</div>
//                     <div className="text-sm">{alertMessage}</div>
//                     <button onClick={() => setAlertMessage(null)} className="mt-2 text-sm underline">Close</button>
//                 </div>
//             )}

//             {/* Already booked modal */}
//             {showAlreadyBookedModal && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
//                     <div className="bg-white rounded-xl p-6 max-w-md w-full text-center">
//                         <h3 className="text-xl font-bold mb-3">Selected dates unavailable</h3>
//                         <p className="mb-4">Sorry — the room is already booked for at least one of the selected dates.</p>

//                         <div className="text-left mb-4">
//                             <div className="font-semibold">Room:</div>
//                             <div className="text-sm">
//                                 {roomsData.find(r => String(r.id) === String(alreadyBookedInfo?.roomId))?.title || alreadyBookedInfo?.roomId}
//                             </div>

//                             <div className="font-semibold mt-2">Dates checked:</div>
//                             <div className="text-sm">
//                                 {alreadyBookedInfo?.dates?.map(date => {
//                                     const d = parseLocalDate(date);
//                                     return d ? d.toISOString().split("T")[0] : date;
//                                 }).join(", ")}
//                             </div>
//                         </div>

//                         <div className="flex gap-3 justify-center">
//                             <button
//                                 onClick={() => {
//                                     setShowAlreadyBookedModal(false);
//                                     setAlertMessage("Please pick different dates or check other rooms.");
//                                 }}
//                                 className="px-4 py-2 rounded-full border"
//                             >
//                                 Choose other dates
//                             </button>

//                             <button
//                                 onClick={() => {
//                                     // go to room page to view details
//                                     setShowAlreadyBookedModal(false);
//                                 }}
//                                 className="px-4 py-2 rounded-full brown-bg text-white"
//                             >
//                                 Close
//                             </button>
//                         </div>

//                         <button className="absolute top-3 right-3 text-gray-500" onClick={() => setShowAlreadyBookedModal(false)}>✕</button>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default AvailabilityCalendar;
