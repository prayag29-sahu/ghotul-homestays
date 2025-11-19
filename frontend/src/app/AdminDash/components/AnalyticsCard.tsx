"use client";

import React, { useEffect, useState } from "react";
import { FaCalendarCheck, FaTimesCircle, FaUserCheck } from "react-icons/fa";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function AnalyticsCards() {
    const [stats, setStats] = useState({
        checkins: 0,
        cancelled: 0,
        extended: 0,
    });

    useEffect(() => {
        let mounted = true;

        async function loadStats() {
            try {
                const res = await fetch(`${baseUrl}/api/dashboard/analytics`);
                const json = await res.json(); // ✔ fetch json

                if (!mounted) return;

                setStats({
                    checkins: json.data?.checkins || 0,
                    extended: json.data?.extended || 0,
                    cancelled: json.data?.cancelled || 0,
                });

            } catch (err) {
                console.error("Analytics load error:", err);
            }
        }

        loadStats();

        return () => {
            mounted = false;
        };
    }, []);

    const cards = [
        {
            label: "Check-ins Today",
            value: stats.checkins,
            icon: <FaCalendarCheck />,
            color: "bg-green-100",
        },
        {
            label: "Extended Stays",
            value: stats.extended,
            icon: <FaUserCheck />,
            color: "bg-blue-100",
        },
        {
            label: "Cancelled Bookings",
            value: stats.cancelled,
            icon: <FaTimesCircle />,
            color: "bg-red-100",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((c, i) => (
                <div
                    key={i}
                    className={`
                group relative flex items-center justify-between 
                rounded-xl p-6 shadow-md border border-gray-100 
                bg-white overflow-hidden cursor-pointer transition-all
                hover:shadow-xl hover:-translate-y-1
            `}
                >
                    {/* Gradient Accent on Hover */}
                    <div className={`
                absolute inset-0 opacity-0 group-hover:opacity-10 transition 
                ${c.color.replace("bg-", "bg-gradient-to-br from-").replace("-100", "-300")}
            `}></div>

                    {/* LEFT CONTENT */}
                    <div className="relative">
                        <h3 className="text-4xl font-extrabold text-[#8B3B0F] group-hover:text-[#6a2a06] transition">
                            {c.value}
                        </h3>

                        <p className="text-gray-500 text-sm font-medium mt-1 tracking-wide group-hover:text-gray-700 transition">
                            {c.label}
                        </p>
                    </div>

                    {/* ICON */}
                    <div className="
                text-4xl text-[#8B3B0F] transition-transform 
                group-hover:scale-110 group-hover:text-[#6a2a06]
            ">
                        {c.icon}
                    </div>
                </div>
            ))}
        </div>

    );
}
