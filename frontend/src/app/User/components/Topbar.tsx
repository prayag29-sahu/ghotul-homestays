// "use client";

// import { useState, useEffect } from "react";
// import { Bell, Sun, Moon, ChevronDown } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// export default function Topbar() {
//     const [theme, setTheme] = useState("light");
//     const [openUser, setOpenUser] = useState(false);

//     // Load theme from localStorage on mount
//     useEffect(() => {
//         const savedTheme = localStorage.getItem("theme") || "light";
//         setTheme(savedTheme);

//         if (savedTheme === "dark") {
//             document.documentElement.classList.add("dark");
//         } else {
//             document.documentElement.classList.remove("dark");
//         }
//     }, []);

//     // Toggle theme and update <html> class + localStorage
//     const toggleTheme = () => {
//         const newTheme = theme === "light" ? "dark" : "light";
//         setTheme(newTheme);

//         if (newTheme === "dark") {
//             document.documentElement.classList.add("dark");
//         } else {
//             document.documentElement.classList.remove("dark");
//         }

//         localStorage.setItem("theme", newTheme);
//     };

//     return (
//         <div className="hidden lg:flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 border-b shadow-sm">
//             <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
//                 User Dashboard
//             </h2>

//             <div className="flex items-center gap-6 relative">
//                 <button className="relative">
//                     <Bell className="w-6 h-6 text-gray-700 dark:text-gray-200 hover:text-blue-600 transition" />
//                     <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
//                 </button>

//                 {/* Dark/Light Toggle */}
//                 <button
//                     onClick={toggleTheme}
//                     className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
//                 >
//                     {theme === "light" ? (
//                         <Sun className="w-5 h-5 text-yellow-500" />
//                     ) : (
//                         <Moon className="w-5 h-5 text-gray-200" />
//                     )}
//                 </button>

//                 {/* User Dropdown */}
//                 <div
//                     className="flex items-center gap-2 cursor-pointer"
//                     onClick={() => setOpenUser(!openUser)}
//                 >
//                     <Image
//                         src="/Images/blank.jpg"
//                         width={38}
//                         height={38}
//                         alt="User"
//                         className="rounded-full border"
//                     />
//                     <span className="font-medium text-gray-800 dark:text-gray-200">User</span>
//                     <ChevronDown className="w-4 h-4 text-gray-500" />
//                 </div>

//                 {openUser && (
//                     <div className="absolute right-0 top-14 w-48 bg-white dark:bg-gray-800 border rounded-xl shadow-lg py-2 z-40">
//                         <Link
//                             href="/User/profile"
//                             className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
//                             onClick={() => setOpenUser(false)}
//                         >
//                             Profile
//                         </Link>

//                         <Link
//                             href="/User/settings"
//                             className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
//                             onClick={() => setOpenUser(false)}
//                         >
//                             Account Settings
//                         </Link>

//                         <div className="h-px bg-gray-200 dark:bg-gray-700 my-2"></div>

//                         <button
//                             onClick={() => console.log("Logout")}
//                             className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
//                         >
//                             Logout
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// }







"use client";

import { useState, useEffect } from "react";
import { Bell, Sun, Moon, ChevronDown, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface TopbarProps {
    onMenuClick?: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
    const [theme, setTheme] = useState<"light" | "dark">("light");
    const [openUser, setOpenUser] = useState(false);

    useEffect(() => {
        const saved = (localStorage.getItem("theme") as "light" | "dark") || "light";
        setTheme(saved);
        document.documentElement.classList.toggle("dark", saved === "dark");
    }, []);

    const toggleTheme = () => {
        const next = theme === "light" ? "dark" : "light";
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
        localStorage.setItem("theme", next);
    };

    return (
        <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b">
            <div className="flex items-center gap-3">
                <button className="md:hidden  p-2" onClick={onMenuClick}>
                    <Menu />
                </button>
                <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100">User Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative">
                    <Bell className="w-6 h-6 text-gray-600 dark:text-gray-200" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                </button>

                {/* <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
                    {theme === "light" ? <Sun /> : <Moon />}
                </button> */}

                <div className="relative">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => setOpenUser(!openUser)}>
                        <Image src="/Images/ghotul-logo.png" width={50} height={50} alt="User" className="rounded-full" />
                        <span className="text-sm text-gray-800 dark:text-gray-100">User</span>
                        <ChevronDown />
                    </div>

                    {openUser && (
                        <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 border rounded-md shadow-md py-1 z-40">
                            <Link href="/user/profile" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200">Profile</Link>
                            <Link href="/user/settings" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200">Settings</Link>
                            <button className="w-full text-left px-4 py-2 text-sm text-red-600">Logout</button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
