"use client";

import React, { useEffect, useState } from "react";
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function StatsHeader() {
    const [stats, setStats] = useState({
        bookings: 0,
        revenue: 0,
        rooms: 0,
        users: 0,
    });

    useEffect(() => {
        let mounted = true;

        async function loadStats() {
            try {
                const res = await fetch(`${baseUrl}/api/dashboard/summary`);
                const json = await res.json();   // ✔ fetch fix

                if (!mounted) return;

                setStats({
                    bookings: json.data?.bookings || 0,
                    revenue: json.data?.revenue || 0,
                    rooms: json.data?.rooms || 0,
                    users: json.data?.users || 0,
                });
            } catch (err) {
                console.error("Failed to load dashboard summary:", err);
            }
        }

        loadStats();
        return () => {
            mounted = false;
        };
    }, []);

    const cards = [
        { label: "Total Bookings", value: stats.bookings },
        { label: "Total Revenue (₹)", value: stats.revenue },
        { label: "Total Rooms", value: stats.rooms },
        { label: "Total Users", value: stats.users },
    ];

    return (
        <div
            id="dashboard"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
            {cards.map((c, i) => (
                <div
                    key={i}
                    className="bg-white p-5 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all"
                >
                    <p className="text-sm text-gray-500">{c.label}</p>
                    <h3 className="text-3xl font-bold text-[#8B3B0F] mt-1">
                        {c.value}
                    </h3>
                </div>
            ))}
        </div>
    );
}
