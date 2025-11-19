"use client";

import React, { useState } from "react";
import Image from "next/image";


export default function Header() {
    // const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);


    return (
        <header className="relative flex items-center justify-between bg-white p-5 rounded-xl shadow-md border border-gray-100">

            {/* LEFT SIDE */}
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Welcome Back, <span className="text-[#8B3B0F]">{"Owner"}</span> 👋
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    Manage rooms, bookings, users & analytics in one place.
                </p>
            </div>

            {/* RIGHT SIDE PROFILE */}
            <div className="flex items-center gap-4 relative">

                {/* USER TEXT (desktop only) */}
                <div className="text-right leading-tight hidden sm:block">
                    <p className="font-semibold text-2xl text-gray-800">Owner</p>
                    {/* <p className="text-xs text-gray-500">{user?.email}</p> */}
                </div>

                {/* PROFILE IMAGE */}
                <div className="relative">
                    <Image
                        src="/Images/ghotul-logo.png"
                        alt="User Avatar"
                        width={48}
                        height={48}
                        className="rounded-full border cursor-pointer shadow-md hover:scale-105 transition"
                    />

                </div>

            </div>
        </header>
    );
}
