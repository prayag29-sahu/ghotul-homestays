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
                // const res = await api.get("/api/dashboard/analytics");
                const res = await fetch(`${baseUrl}/api/dashboard/analytics`);
                if (!mounted) return;

                setStats({
                    checkins: res.data?.checkins || 0,
                    extended: res.data?.extended || 0,
                    cancelled: res.data?.cancelled || 0,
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {cards.map((c, i) => (
                <div
                    key={i}
                    className={`flex items-center justify-between ${c.color} rounded-xl p-6 shadow-md border border-gray-100`}
                >
                    <div>
                        <h3 className="text-3xl font-bold text-[#8B3B0F]">{c.value}</h3>
                        <p className="text-gray-600 text-sm font-medium">{c.label}</p>
                    </div>

                    <div className="text-3xl text-[#8B3B0F]">{c.icon}</div>
                </div>
            ))}
        </div>
    );
}
