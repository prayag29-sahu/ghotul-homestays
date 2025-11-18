"use client";

import { FaChartBar, FaBed, FaUsers, FaCog, FaCalendarAlt } from "react-icons/fa";
import React from "react";

export default function Sidebar() {
    const scrollToSection = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        const yOffset = -80;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
    };

    const items = [
        { id: "dashboard", label: "Overview", icon: <FaChartBar /> },
        { id: "availability", label: "Availability", icon: <FaCalendarAlt /> },
        { id: "rooms", label: "Rooms", icon: <FaBed /> },
        { id: "bookings", label: "Bookings", icon: <FaBed /> },
        { id: "logins", label: "Users", icon: <FaUsers /> },
        { id: "settings", label: "Settings", icon: <FaCog /> },
    ];

    return (
        <aside className="hidden md:flex flex-col w-64 bg-white shadow-lg p-6 gap-6 h-screen sticky top-0">
            <div>
                <h1 className="text-2xl font-bold text-[#8B3B0F]">Ghotul Admin</h1>
                <p className="text-xs text-gray-500 mt-1">Owner Dashboard</p>
            </div>

            <nav className="flex-1">
                <ul className="space-y-2">
                    {items.map((it) => (
                        <li
                            key={it.id}
                            onClick={() => scrollToSection(it.id)}
                            className="flex items-center gap-3 text-gray-700 hover:text-[#8B3B0F] cursor-pointer px-3 py-2 rounded-lg hover:bg-[#8B3B0F]/10 transition-all"
                        >
                            <span className="text-lg">{it.icon}</span>
                            <span className="font-medium">{it.label}</span>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="text-sm text-gray-500">v1.0 • Last updated</div>
        </aside>
    );
}
