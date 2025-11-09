/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";

type Room = {
    id: string;
    type: string;
    title: string;
    image: string;
    description: string;
    adults: number;
    size: string;
    price: number;
    photos: string[];
};

type Availability = {
    [date: string]: {
        [roomId: string]: boolean | { [subRoom: string]: boolean };
    };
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

const AvailabilityCalendar: React.FC = () => {
    const [roomsData, setRoomsData] = useState<Room[]>([]);
    const [availability, setAvailability] = useState<Availability>({});
    const [startDate, setStartDate] = useState(() => {
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        return now;
    });
    const [dates, setDates] = useState<string[]>([]);

    const API_URL =
        process.env.NEXT_PUBLIC_API_URL ||
        "http://69.62.81.52:5000" ||
        "https://ghotulstays.com";

    useEffect(() => {
        setDates(getWeekDates(startDate));
    }, [startDate]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const roomsRes = await axios.get(`${API_URL}/api/rooms`);
                const rooms = roomsRes.data;
                setRoomsData(rooms);

                if (!dates.length) return;
                const start = dates[0];
                const end = dates[dates.length - 1];
                const availabilityRes = await axios.get(`${API_URL}/api/availability`, {
                    params: { startDate: start, endDate: end },
                });

                const map: any = {};
                availabilityRes.data.forEach((item: any) => {
                    const d = String(item.date);
                    const rid = String(item.roomId);
                    if (!map[d]) map[d] = {};
                    map[d][rid] = item.status;
                });
                setAvailability(map);
            } catch (err) {
                console.error("Error fetching availability:", err);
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
        if (status === true) return "bg-green-200";
        if (status === false) return "bg-red-200";
        return "bg-yellow-200";
    };

    return (
        <div className="w-full bg-white rounded-2xl shadow-md p-4 sm:p-6 overflow-hidden">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
                <button
                    onClick={goToPreviousWeek}
                    className="flex items-center gap-2 px-3 py-2 bg-[#8B3B0F] text-white rounded-md hover:bg-[#70310B]"
                >
                    <IoMdArrowBack /> Prev
                </button>

                <h2 className="text-lg sm:text-xl font-bold text-[#8B3B0F] text-center">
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
                    className="flex items-center gap-2 px-3 py-2 bg-[#8B3B0F] text-white rounded-md hover:bg-[#70310B]"
                >
                    Next <IoMdArrowForward />
                </button>
            </div>

            {/* Legend */}
            <div className="flex justify-center flex-wrap gap-4 mb-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 text-black bg-green-300 rounded"></div> Available
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 text-black bg-yellow-200 rounded"></div> Partial
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 text-black bg-red-300 rounded"></div> Booked
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 text-black bg-blue-200 rounded"></div> Expired
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-[900px] w-full border-collapse text-sm md:text-base">
                    <thead>
                        <tr className="bg-[#8B3B0F] text-white">
                            <th className="p-3 border text-left w-[250px]">Room</th>
                            {dates.map((date) => (
                                <th key={date} className="p-2 border text-center">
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
                            const today = new Date();
                            today.setHours(0, 0, 0, 0);

                            return (
                                <tr key={room.id} className="even:bg-gray-50">
                                    <td className="p-3 border text-left font-semibold">
                                        <div className="flex items-center gap-2">
                                            <img
                                                src={`/${room.image}`}
                                                alt={room.title}
                                                className="w-10 h-10 object-cover rounded-md"
                                            />
                                            <div>
                                                {room.title}
                                                <div className="text-xs text-gray-500">
                                                    {room.type}
                                                </div>
                                            </div>
                                        </div>
                                    </td>

                                    {dates.map((date) => {
                                        const data = availability[date]?.[roomId];
                                        const isExpired = new Date(date) < today;

                                        if (isExpired)
                                            return (
                                                <td
                                                    key={date}
                                                    className="p-3 border text-center bg-blue-100 text-gray-700 font-medium"
                                                >
                                                    Expired
                                                </td>
                                            );

                                        if (data && typeof data === "object") {
                                            const total = Object.keys(data).length;
                                            const available = Object.values(data).filter(Boolean)
                                                .length;
                                            const fullyBooked = available === 0;
                                            const partial = available > 0 && available < total;
                                            const bg = fullyBooked
                                                ? "bg-red-200"
                                                : partial
                                                    ? "bg-yellow-100"
                                                    : "bg-green-200";
                                            return (
                                                <td
                                                    key={date}
                                                    className={`p-3 border text-center font-medium ${bg}`}
                                                >
                                                    {available}/{total}
                                                </td>
                                            );
                                        }

                                        if (typeof data === "boolean") {
                                            return (
                                                <td
                                                    key={date}
                                                    className={`p-3 border text-center font-medium ${getStatusColor(
                                                        data
                                                    )}`}
                                                >
                                                    {data ? "Available" : "Booked"}
                                                </td>
                                            );
                                        }

                                        return (
                                            <td
                                                key={date}
                                                className="p-3 border text-center font-medium bg-green-100"
                                            >
                                                Available
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AvailabilityCalendar;
