/* eslint-disable @typescript-eslint/no-explicit-any */
// // app/User/components/Topbar.tsx
// "use client";
// import React from "react";
// import Image from "next/image";

// export default function Topbar({ user }: { user?: any }) {
//     return (
//         <header className="w-full bg-white border-b p-4">
//             <div className="max-w-6xl mx-auto flex items-center justify-between">
//                 <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100">User Dashboard</h1>

//                 <div className="flex items-center gap-4">
//                     <div className="hidden md:block text-sm text-gray-600 dark:text-gray-300">
//                         {user?.username || user?.email}
//                     </div>
//                     <div className="w-9 h-9 rounded-full overflow-hidden border">
//                         <Image src={user?.avatarUrl || "/Images/blank.jpg"} alt="avatar" width={36} height={36} />
//                     </div>
//                 </div>
//             </div>
//         </header>
//     );
// }



// app/User/components/Topbar.tsx
"use client";
import React from "react";
import Image from "next/image";
import { Bell, Sun, Moon, ChevronDown } from "lucide-react";

export default function Topbar({ user }: { user?: any }) {
    const name = user?.displayName || user?.username || (typeof window !== "undefined" ? localStorage.getItem("username") : "User");
    return (
        // <header className="flex items-center justify-between bg-white dark:bg-gray-900 p-4 border-b">
        //     <div className="flex items-center gap-4">
        //         {/* <button className="md:hidden" onClick={onMenuClick}>☰</button> */}
        //         <h2 className="font-semibold text-lg text-gray-800 dark:text-gray-100">User Dashboard</h2>
        //     </div>

        //     <div className="flex items-center gap-4">
        //         <button><Bell /></button>
        //         <div className="flex items-center gap-2 cursor-pointer">
        //             <Image src="/Images/ghotul-logo.png" alt="avatar" width={36} height={36} className="rounded-full" />
        //             <span className="hidden sm:inline">{name}</span>
        //             <ChevronDown />
        //         </div>
        //     </div>
        // </header>
        <header className="flex items-center justify-between bg-white p-4 border-b">
            <div className="flex items-center gap-4">
                {/* <button className="md:hidden" onClick={onMenuClick}>☰</button> */}
                <h2 className="font-semibold text-lg text-gray-800">User Dashboard</h2>
            </div>

            <div className="flex items-center gap-4">
                <button className="text-gray-700 hover:text-gray-900">
                    <Bell />
                </button>

                <div className="flex items-center gap-2 cursor-pointer">
                    <Image
                        src="/Images/ghotul-logo.png"
                        alt="avatar"
                        width={36}
                        height={36}
                        className="rounded-full"
                    />
                    <span className="hidden sm:inline text-gray-700">{name}</span>
                    <ChevronDown className="text-gray-700" />
                </div>
            </div>
        </header>

    );
}
