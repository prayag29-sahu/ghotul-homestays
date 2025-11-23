/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/components/Sidebar.tsx
"use client";
import React from "react";

export default function Sidebar({
    currentTab,
    setCurrentTab,
    user,
}: {
    currentTab: string;
    setCurrentTab: (s: any) => void;
    user?: any;
}) {
    const menu = [
        { id: "overview", label: "Overview" },
        { id: "bookings", label: "Bookings" },
        { id: "payments", label: "Payments" },
        { id: "reviews", label: "Reviews" },
        { id: "profile", label: "Profile" },
        // { id: "notifications", label: "Notifications" },
        { id: "settings", label: "Settings" },
    ];

    return (
        // <div className="h-screen p-4 bg-white dark:bg-gray-800 border-r">
        //     <div className="flex items-center gap-3 mb-6">
        //         <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-lg">
        //             {(user?.username?.charAt(0) || user?.email?.charAt(0) || "U").toUpperCase()}
        //         </div>
        //         <div>
        //             <div className="font-semibold text-gray-800 dark:text-gray-100">{user?.username || "User"}</div>
        //             <div className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</div>
        //         </div>
        //     </div>

        //     <nav className="space-y-2">
        //         {menu.map((m) => (
        //             <button
        //                 key={m.id}
        //                 onClick={() => setCurrentTab(m.id)}
        //                 className={`w-full text-left px-3 py-2 rounded-md text-sm ${currentTab === m.id ? "bg-blue-600 text-white" : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
        //                     }`}
        //             >
        //                 {m.label}
        //             </button>
        //         ))}
        //     </nav>
        // </div>
        <div className="h-screen p-4 bg-white border-r">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-lg">
                    {(user?.username?.charAt(0) || user?.email?.charAt(0) || "U").toUpperCase()}
                </div>

                <div>
                    <div className="font-semibold text-gray-800">{user?.username || "User"}</div>
                    <div className="text-xs text-gray-500">{user?.email}</div>
                </div>
            </div>

            <nav className="space-y-2">
                {menu.map((m) => (
                    <button
                        key={m.id}
                        onClick={() => setCurrentTab(m.id)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm ${currentTab === m.id
                                ? "bg-blue-600 text-white"
                                : "hover:bg-gray-100 text-gray-700"
                            }`}
                    >
                        {m.label}
                    </button>
                ))}
            </nav>
        </div>

    );
}
