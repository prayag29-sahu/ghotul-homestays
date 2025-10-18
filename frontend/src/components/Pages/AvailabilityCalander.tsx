

"use client";

import React, { useState, useEffect } from "react";
import roomsData from "../../../public/data/Rooms.json"; // <-- import your JSON file (adjust the path as needed)
import availabilityDataRaw from "./Availability.json";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import LoginPage from "@/components/Pages/Login";

type Availability = {
    [date: string]: {
        [roomId: string]: boolean | { [subRoom: string]: boolean };
    };
};

type AvailabilityCalendarProps = {
    onBookingComplete?: () => void; // Callback to parent
};

const availabilityData = availabilityDataRaw as unknown as Availability;

function getWeekDates(startDate: Date): string[] {
    const result: string[] = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(startDate);
        d.setDate(startDate.getDate() + i);
        result.push(d.toISOString().split("T")[0]);
    }
    return result;
}

const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({ onBookingComplete }) => {
    const router = useRouter();

    const [startDate, setStartDate] = useState(() => {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        return now;
    });
    const [dates, setDates] = useState<string[]>([]);
    const [availability, setAvailability] = useState<Availability>({});
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showBookingPopup, setShowBookingPopup] = useState(false);

    // ✅ Check login on mount
    useEffect(() => {
        const token = localStorage.getItem("userToken");
        if (token) setIsLoggedIn(true);
    }, []);

    useEffect(() => {
        setDates(getWeekDates(startDate));
    }, [startDate]);

    useEffect(() => {
        const generated: Availability = {};
        dates.forEach((date) => {
            generated[date] = {};
            roomsData.forEach((room) => {
                const roomId = String(room.id);
                generated[date][roomId] = availabilityData?.[date]?.[roomId] ?? false;
            });
        });
        setAvailability(generated);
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
        if (status === true) return "bg-green-500";
        if (status === false) return "bg-red-500";
        return "bg-yellow-400";
    };

    const countAvailableBeds = (roomData: { [key: string]: boolean }) => {
        const totalBeds = Object.keys(roomData).length;
        const availableBeds = Object.values(roomData).filter((v) => v === true).length;
        return { totalBeds, availableBeds };
    };

    const handleBookNow = () => {
        if (!isLoggedIn) {
            setShowLoginPopup(true);
        } else {
            setShowBookingPopup(true);

            // Close the booking popup and redirect after 2s
            setTimeout(() => {
                setShowBookingPopup(false);

                // ✅ Close parent popup if callback exists
                if (onBookingComplete) onBookingComplete();

                // ✅ Redirect to /rooms
                router.push("/rooms");
            }, 2000);
        }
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
                    <div className="w-4 h-4 bg-green-500 rounded"></div> Available
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-400 rounded"></div> Pending
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div> Booked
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

                            // Private Rooms
                            if (isPrivate && typeof sampleData === "object") {
                                return Object.keys(sampleData).map((subKey) => (
                                    <tr key={`${room.id}-${subKey}`} className="even:bg-gray-50">
                                        <td className="p-3 border text-left font-semibold">
                                            {room.title} - {subKey}
                                            <div className="text-xs text-gray-500">{room.type}</div>
                                        </td>
                                        {dates.map((date) => {
                                            const roomData = availability[date]?.[roomId];
                                            const subStatus = typeof roomData === "object" ? !!roomData[subKey] : false;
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
                                            let isAvailable = false;
                                            if (typeof roomData === "boolean") isAvailable = roomData;
                                            else if (typeof roomData === "object") isAvailable = Object.values(roomData).some((v) => v === true);
                                            return (
                                                <td key={date} className={`p-3 border text-white text-center font-medium ${getStatusColor(isAvailable)}`}>
                                                    {isAvailable ? "Available" : "Booked"}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                );
                            }

                            // Dorms
                            if (isDorm && typeof sampleData === "object") {
                                return (
                                    <tr key={room.id} className="even:bg-gray-50">
                                        <td className="p-3 border text-left font-semibold">
                                            {room.title}
                                            <div className="text-xs text-gray-500">{room.type}</div>
                                        </td>
                                        {dates.map((date) => {
                                            const roomData = availability[date]?.[roomId];
                                            if (typeof roomData === "object") {
                                                const { totalBeds, availableBeds } = countAvailableBeds(roomData);
                                                const isFullyBooked = availableBeds === 0;
                                                const bgClass = isFullyBooked ? "bg-red-500" : "bg-green-500";
                                                return (
                                                    <td key={date} className={`p-3 border text-white text-center font-medium ${bgClass}`}>
                                                        {`${availableBeds}/${totalBeds} beds`}
                                                    </td>
                                                );
                                            }
                                            return <td key={date} className="p-3 border bg-yellow-400"></td>;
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
                                        const isAvailable = typeof roomData === "boolean" ? roomData : Object.values(roomData || {}).some((v) => v === true);
                                        return <td key={date} className={`p-3 border ${getStatusColor(isAvailable)}`}></td>;
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Book Now Button */}
            <div className="w-full flex justify-center mt-8">
                <button
                    onClick={handleBookNow}
                    className="brown-bg text-white px-8 py-3 rounded-full hover:bg-[#a97648] transition text-lg font-semibold"
                >
                    Book Now
                </button>
            </div>

            {/* Login Popup */}
            {showLoginPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-white rounded-xl p-8 max-w-md w-full text-center relative">
                        <h2 className="text-2xl font-bold mb-4">Please Login First</h2>
                        <p className="mb-6">You need to login before booking a room.</p>
                        <button
                            onClick={() => {
                                setShowLogin(true);
                                setShowLoginPopup(false);
                            }}
                            className="brown-bg text-white px-6 py-2 rounded-full hover:bg-[#a97648]"
                        >
                            Go to Login
                        </button>
                        <button
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                            onClick={() => setShowLoginPopup(false)}
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}

            {/* Login Form Modal */}
            {showLogin && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
                        <button
                            onClick={() => setShowLogin(false)}
                            className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl"
                        >
                            ✕
                        </button>
                        <LoginPage
                            // onLoginSuccess={() => {
                            //     setIsLoggedIn(true);
                            //     setShowLogin(false);
                            // }}
                        />
                    </div>
                </div>
            )}

            {/* Booking Success Popup */}
            {showBookingPopup && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl text-center">
                        <h2 className="text-2xl font-bold brown-text">✅ Booking process will continue...</h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AvailabilityCalendar;
