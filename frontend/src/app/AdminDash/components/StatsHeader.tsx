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
                    className="
                relative bg-white p-6 rounded-2xl 
                shadow-sm border border-gray-200 
                group overflow-hidden transition-all
                hover:shadow-xl hover:-translate-y-1
                hover:border-[#8B3B0F]/40
            "
                >
                    {/* Light gradient highlight on hover */}
                    <div
                        className="
                    absolute inset-0 opacity-0 
                    bg-gradient-to-br from-[#8B3B0F]/10 to-transparent 
                    group-hover:opacity-100 transition-opacity
                "
                    ></div>

                    {/* Label */}
                    <p
                        className="
                    text-sm text-gray-500 font-medium 
                    group-hover:text-gray-700 transition
                "
                    >
                        {c.label}
                    </p>

                    {/* Value */}
                    <h3
                        className="
                    text-4xl font-extrabold text-[#8B3B0F] mt-1
                    group-hover:text-[#6a2a06] transition
                "
                    >
                        {c.value}
                    </h3>

                    {/* Bottom bar accent */}
                    <div
                        className="
                    absolute bottom-0 left-0 w-full h-1 
                    bg-[#8B3B0F]/20 group-hover:bg-[#8B3B0F] 
                    transition-all
                "
                    ></div>
                </div>
            ))}
        </div>

    );
}
