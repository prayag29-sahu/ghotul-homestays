/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/components/Topbar.tsx
"use client";
import React from "react";
import Image from "next/image";

export default function Topbar({ user }: { user?: any }) {
    return (
        <header className="w-full bg-white dark:bg-gray-900 border-b p-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100">User Dashboard</h1>

                <div className="flex items-center gap-4">
                    <div className="hidden md:block text-sm text-gray-600 dark:text-gray-300">
                        {user?.username || user?.email}
                    </div>
                    <div className="w-9 h-9 rounded-full overflow-hidden border">
                        <Image src={user?.avatarUrl || "/Images/blank.jpg"} alt="avatar" width={36} height={36} />
                    </div>
                </div>
            </div>
        </header>
    );
}
