"use client";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import { useState } from "react";
import "../../app/book-hostels-in-guwahati/Components/landing.css";
// import "./user.css"

export default function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <>
            <div className="pt-20 bg-ghotul-gradient text-white"></div>
            <div className="flex bg-ghotul-gradient min-h-screen ">

                {/* SIDEBAR (left menu) */}
                <div
                    className={`fixed md:static z-40 transition-all duration-300 
                    ${sidebarOpen ? "left-0" : "-left-64"} 
                    md:left-0`}
                >
                    <Sidebar />
                </div>

                {/* MAIN CONTENT AREA */}
                <div className="flex-1 ">

                    {/* TOPBAR */}
                    <Topbar />

                    {/* PAGE CONTENT */}
                    <div className="p-4 w-full md:p-6">
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
}
