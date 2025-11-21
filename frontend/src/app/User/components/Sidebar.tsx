// "use client";

// import { useState } from "react";
// import {
//     Home,
//     CalendarCheck,
//     CreditCard,
//     Star,
//     Bell,
//     Settings,
//     HelpCircle,
//     LogOut,
//     Menu,
//     X,
// } from "lucide-react";
// import Link from "next/link";

// export default function Sidebar() {
//     const [open, setOpen] = useState(false);

//     const menuItems = [
//         { name: "Dashboard Home", icon: <Home size={20} />, href: "/User" },
//         { name: "My Bookings", icon: <CalendarCheck size={20} />, href: "/User/bookings" },
//         { name: "Payments", icon: <CreditCard size={20} />, href: "/User/payments" },
//         { name: "Reviews", icon: <Star size={20} />, href: "/User/reviews" },
//         { name: "Notifications", icon: <Bell size={20} />, href: "/User/notifications" },
//         { name: "Account Settings", icon: <Settings size={20} />, href: "/User/profile" },
//         { name: "Help & Support", icon: <HelpCircle size={20} />, href: "/User/help" },
//         { name: "Account Overview", icon: <HelpCircle size={20} />, href: "/User/overview" },
//         { name: "settings", icon: <Settings size={20} />, href: "/User/settings" },
//     ];

//     return (
//         <>
//             {/* MOBILE TOPBAR */}
//             <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b shadow-sm">
//                 <button onClick={() => setOpen(true)}>
//                     <Menu size={26} />
//                 </button>
//                 <h2 className="text-xl font-semibold">User Dashboard</h2>
//             </div>

//             {/* SIDEBAR (MOBILE SLIDE + DESKTOP STATIC) */}
//             <div
//                 className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r shadow-lg transform transition-transform duration-300 
//         ${open ? "translate-x-0" : "-translate-x-full"} 
//         lg:translate-x-0 lg:static`}
//             >
//                 {/* Close Button - Mobile */}
//                 <button
//                     className="lg:hidden absolute top-4 right-4"
//                     onClick={() => setOpen(false)}
//                 >
//                     <X size={26} />
//                 </button>

//                 {/* Logo */}
//                 <div className="px-6 py-6 border-b flex items-center gap-3">
//                     <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
//                         U
//                     </div>
//                     <h1 className="text-xl font-semibold">User Panel</h1>
//                 </div>

//                 {/* Navigation Menu */}
//                 <nav className="mt-4 px-3">
//                     {menuItems.map((item, i) => (
//                         <Link
//                             key={i}
//                             href={item.href}
//                             onClick={() => setOpen(false)}
//                             className="flex items-center gap-3 px-4 py-3 mb-1 rounded-xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition"
//                         >
//                             {item.icon}
//                             <span className="font-medium">{item.name}</span>
//                         </Link>
//                     ))}

//                     {/* Logout */}
//                     <button
//                         className="flex items-center gap-3 px-4 py-3 mt-4 w-full rounded-xl text-red-600 hover:bg-red-50 transition"
//                         onClick={() => console.log("Logout")}
//                     >
//                         <LogOut size={20} />
//                         <span className="font-medium">Logout</span>
//                     </button>
//                 </nav>
//             </div>
//         </>
//     );
// }





"use client";

import Link from "next/link";
import { Home, Calendar, CreditCard, Star, Bell, HelpCircle, Settings, LogOut } from "lucide-react";

interface SidebarProps {
    closeSidebar?: () => void;
}

export default function Sidebar({ closeSidebar }: SidebarProps) {
    const items = [
        { href: "/User", label: "Dashboard Home", icon: <Home size={18} /> },
        { href: "/User/bookings/upcoming", label: "My Bookings", icon: <Calendar size={18} /> },
        { href: "/User/payments", label: "Payments", icon: <CreditCard size={18} /> },
        { href: "/User/reviews", label: "Reviews", icon: <Star size={18} /> },
        { href: "/User/notifications", label: "Notifications", icon: <Bell size={18} /> },
        { href: "/User/help", label: "Help & Support", icon: <HelpCircle size={18} /> },
        { href: "/User/settings", label: "Account Settings", icon: <Settings size={18} /> },
    ];

    return (
        <aside className="w-64 h-screen bg-white dark:bg-gray-800 border-r p-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-full text-white flex items-center justify-center font-bold">U</div>
                <div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">User Panel</div>
                    <div className="text-xs text-gray-500 dark:text-gray-300">Member</div>
                </div>
            </div>

            <nav className="flex flex-col gap-2">
                {items.map((it) => (
                    <Link
                        key={it.href}
                        href={it.href}
                        onClick={() => closeSidebar?.()}
                        className="flex items-center gap-3 px-3 py-2 rounded-md text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                    >
                        {it.icon}
                        <span className="text-sm">{it.label}</span>
                    </Link>
                ))}

                <button
                    onClick={() => { /* implement logout */ }}
                    className="mt-4 flex items-center gap-3 px-3 py-2 rounded-md text-red-600 hover:bg-red-50 dark:hover:bg-red-800 transition"
                >
                    <LogOut size={18} />
                    <span className="text-sm">Logout</span>
                </button>
            </nav>
        </aside>
    );
}
