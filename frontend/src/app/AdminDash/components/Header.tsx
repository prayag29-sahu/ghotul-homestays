"use client";

import Image from "next/image";

export default function Header() {
    return (
        <header className="flex items-center justify-between bg-white p-4 rounded-xl shadow-md border border-gray-100">
            {/* LEFT SIDE TEXT */}
            <div>
                <h2 className="text-2xl font-semibold text-gray-800">Welcome, Owner!</h2>
                <p className="text-sm text-gray-500">Monitor rooms, bookings & guest activity</p>
            </div>

            {/* RIGHT SIDE PROFILE + LOGO */}
            <div className="flex items-center gap-4">
                <div className="text-right leading-tight hidden sm:block">
                    <p className="font-semibold text-gray-800">Ghotul Stays</p>
                    <p className="text-xs text-gray-500">owner@ghotulstays.com</p>
                </div>

                {/* LOGO */}
                <Image
                    src="/Images/ghotul-logo.png"
                    alt="Ghotul Logo"
                    width={48}
                    height={48}
                    className="rounded-full shadow-sm"
                />
            </div>
        </header>
    );
}
