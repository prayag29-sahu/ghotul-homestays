/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

type Room = {
    id: string;
    title: string;
    type: string;
    photos?: string[];
};

type AvailabilityMap = {
    [date: string]: {
        [roomId: string]: boolean | { [subRoom: string]: boolean };
    };
};

function getWeekDates(start: Date) {
    const arr: string[] = [];
    for (let i = 0; i < 7; i++) {
        let d = new Date(start);
        d.setDate(start.getDate() + i);
        arr.push(d.toISOString().split("T")[0]);
    }
    return arr;
}

export default function AvailabilityCalendar() {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [availability, setAvailability] = useState<AvailabilityMap>({});
    const [startDate, setStartDate] = useState(() => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        return d;
    });
    const [dates, setDates] = useState<string[]>([]);

    useEffect(() => {
        setDates(getWeekDates(startDate));
    }, [startDate]);

    // LOAD ROOMS + AVAILABILITY
    useEffect(() => {
        async function fetchData() {
            try {
                // ------------------------
                // FETCH ROOMS (FIXED)
                // ------------------------
                const roomsRes = await fetch(`${baseUrl}/api/room-details`);
                const roomsJson = await roomsRes.json();
                setRooms(roomsJson.data || []);

                // ------------------------
                // FETCH AVAILABILITY (FIXED)
                // ------------------------
                const start = dates[0];
                const end = dates[6];

                if (!start || !end) return;

                const availRes = await fetch(
                    `${baseUrl}/api/availability?startDate=${start}&endDate=${end}`
                );
                const availJson = await availRes.json();

                const map: any = {};
                (availJson.data || []).forEach((item: any) => {
                    if (!map[item.date]) map[item.date] = {};
                    map[item.date][item.roomId] = item.status;
                });

                setAvailability(map);

            } catch (err) {
                console.error("Error fetching availability:", err);
            }
        }

        if (dates.length > 0) fetchData();
    }, [dates]);

    // ------------------------
    // TOGGLE STATUS (BOOKED / AVAILABLE)
    // ------------------------
    const toggleStatus = async (date: string, roomId: string) => {
        const current = availability[date]?.[roomId];
        let newStatus;

        if (current === true) newStatus = false;         // Available → Booked
        else if (current === false) newStatus = true;    // Booked → Available
        else newStatus = true;                           // Fallback

        try {
            await fetch(`${baseUrl}/api/availability/update`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ date, roomId, status: newStatus }),
            });

            // Update UI instantly
            setAvailability((prev) => ({
                ...prev,
                [date]: {
                    ...(prev[date] || {}),
                    [roomId]: newStatus,
                },
            }));
        } catch (err) {
            console.error("Update error:", err);
        }
    };

    const prevWeek = () => {
        let d = new Date(startDate);
        d.setDate(startDate.getDate() - 7);
        setStartDate(d);
    };

    const nextWeek = () => {
        let d = new Date(startDate);
        d.setDate(startDate.getDate() + 7);
        setStartDate(d);
    };

    const getColor = (status: boolean | object | undefined) => {
        if (status === true) return "bg-green-200";
        if (status === false) return "bg-red-200";
        if (typeof status === "object") return "bg-yellow-200"; // partial
        return "bg-gray-100";
    };

    return (
        <div id="availability" className="bg-white shadow rounded-xl p-6 mt-10">
            <div className="flex justify-between items-center mb-4">
                <button
                    onClick={prevWeek}
                    className="px-4 py-2 bg-[#8B3B0F] text-white rounded"
                >
                    Previous
                </button>

                <div className="text-center">
                    <h2 className="text-xl font-bold text-[#8B3B0F]">
                        Availability Calendar
                    </h2>
                    <span>
                        {/* Full Week Range Example: 18–24 Nov 2025 */}
                        {dates.length > 0 && (
                            <p className="text-xl text-gray-500 mt-1">
                                {new Date(dates[0]).toLocaleDateString("en-US", {
                                    day: "numeric",
                                    month: "short",
                                })}{" "}
                                –{" "}
                                {new Date(dates[6]).toLocaleDateString("en-US", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                })}
                            </p>
                        )}
                    </span>
                </div>


                <button
                    onClick={nextWeek}
                    className="px-4 py-2 bg-[#8B3B0F] text-white rounded"
                >
                    Next
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-[900px] w-full text-center border">
                    <thead>
                        <tr className="bg-[#8B3B0F] text-white">
                            <th className="p-3 border">Room</th>
                            {dates.map((d) => (
                                <th key={d} className="p-2 border">
                                    {new Date(d).toLocaleDateString("default", {
                                        weekday: "short",
                                        day: "numeric",
                                    })}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {rooms.map((room) => (
                            <tr key={room.id} className="border">
                                <td className="p-3 border font-semibold">
                                    {room.title}
                                </td>

                                {dates.map((date) => {
                                    const status =
                                        availability[date]?.[room.id] ?? true;

                                    return (
                                        <td
                                            key={date}
                                            className={`p-3 border cursor-pointer ${getColor(
                                                status
                                            )}`}
                                            onClick={() => toggleStatus(date, room.id)}
                                        >
                                            {typeof status === "boolean"
                                                ? status
                                                    ? "Available"
                                                    : "Booked"
                                                : "Partial"}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
