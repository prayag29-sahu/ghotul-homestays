// // "use client";

// // import React from "react";
// // import Sidebar from "@/components/Admin/Sidebar";
// // import Header from "@/components/Admin/Header";
// // import StatsHeader from "@/components/Admin/StatsHeader";
// // import AnalyticsCards from "@/components/Admin/AnalyticsCards";
// // import RevenueChart from "@/components/Admin/RevenueChart";
// // import AvailabilityCalendar from "@/components/Admin/AvailabilityCalendar";
// // import RoomsDashboard from "@/components/Admin/RoomsDashboard";
// // import BookingsDashboard from "@/components/Admin/BookingsDashboard";
// // import AdminUsersTable from "@/components/Admin/AdminUsersTable";

// // export default function AdminDashboard() {
// //     return (
// //         <div className="min-h-screen bg-gray-50 flex">

// //             {/* LEFT SIDEBAR */}
// //             <Sidebar />

// //             {/* MAIN CONTENT AREA */}
// //             <main className="flex-1 p-4 sm:p-8 lg:p-10">

// //                 {/* TOP HEADER */}
// //                 <Header />

// //                 {/* STATS (Bookings, Revenue, Rooms, Users) */}
// //                 <section id="dashboard" className="mt-8">
// //                     <StatsHeader />
// //                 </section>

// //                 {/* ANALYTICS — Revenue Chart + Cards */}
// //                 <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
// //                     <div className="lg:col-span-2">
// //                         <RevenueChart />
// //                     </div>
// //                     <div>
// //                         <AnalyticsCards />
// //                     </div>
// //                 </section>

// //                 {/* ROOM AVAILABILITY CALENDAR */}
// //                 <section id="availability" className="mt-10">
// //                     <AvailabilityCalendar />
// //                 </section>

// //                 {/* ROOMS + BOOKINGS */}
// //                 <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
// //                     <div id="rooms">
// //                         <RoomsDashboard />
// //                     </div>
// //                     <div id="bookings">
// //                         <BookingsDashboard />
// //                     </div>
// //                 </section>

// //                 {/* USER VERIFICATION & USERS LIST */}
// //                 <section id="logins" className="mt-10">
// //                     <AdminUsersTable />
// //                 </section>

// //             </main>
// //         </div>
// //     );
// // }



// "use client";

// import React from "react";

// // CORE LAYOUT
// import Sidebar from "./components/Sidebar";
// import Header from "./components/Header";

// // TOP SECTION
// import StatsHeader from "./components/StatsHeader";
// import AnalyticsCards from "./components/AnalyticsCard";
// import RevenueChart from "./components/RevenueChart";

// // MID SECTION
// import AvailabilityCalendar from "./components/Availability";
// import RoomsDashboard from "./components/RoomCard";
// // import BookingsDashboard from "./components/BookingsDashboard";

// // USER & MARKETING
// import MarketingEnquiryDashboard from "../marketing-dashboard/page";
// import GuestManagement from "./components/GuestManagement";
// import UsersLoginData from "./components/UsersLoginData";
// import OwnerProfileSettings from "./components/OwnerProfileSettings";

// import "../../app/book-hostels-in-guwahati/Components/landing.css"


// export default function AdminDashboard() {
//     return (
//         <>
//             <div className="pt-20 bg-ghotul-gradient text-white"></div>
//             <div className="min-h-screen bg-gray-100 flex">

//                 {/* 🌟 LEFT SIDEBAR */}
//                 <Sidebar />

//                 {/* 🌟 MAIN CONTENT */}
//                 <main className="flex-1 w-full max-w-full p-4 sm:p-8 lg:p-10 overflow-x-hidden">

//                     {/* ============================
//                     TOP HEADER
//                 ============================ */}
//                     <Header />

//                     {/* ============================
//                     STATS SUMMARY
//                 ============================ */}
//                     <section id="dashboard" className="mt-8">
//                         <StatsHeader />
//                     </section>

//                     {/* ============================
//                     ANALYTICS: Revenue + Key Cards
//                 ============================ */}
//                     <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
//                         {/* Revenue Chart */}
//                         <div className="lg:col-span-2">
//                             <RevenueChart />
//                         </div>

//                         {/* Analytics Cards */}
//                         <div className="w-full">
//                             <AnalyticsCards />
//                         </div>
//                     </section>

//                     {/* ============================
//                     ROOM AVAILABILITY CALENDAR
//                 ============================ */}
//                     <section id="availability" className="mt-12">
//                         <AvailabilityCalendar />
//                     </section>

//                     {/* ============================
//                     ROOMS MANAGEMENT + BOOKINGS
//                 ============================ */}
//                     <section className="mt-12">

//                         {/* Rooms */}
//                         <div id="rooms">
//                             <RoomsDashboard />
//                         </div>

//                     </section>

//  {/* ============================
//                     GUEST MANAGEMENT PANEL
//                 ============================ */}
//                     <section id="bookings" className="mt-12">
//                         <GuestManagement />
//                     </section>



//                     {/* ============================
//                     ALL USERS LOGIN DATA (Admin Only)
//                 ============================ */}
//                     <section className="mt-12">
//                         <UsersLoginData />
//                     </section>

//                     {/* ============================
//                     MARKETING / ENQUIRY MANAGEMENT
//                 ============================ */}
//                     <section id="marketing" className="mt-12">
//                         <MarketingEnquiryDashboard />
//                     </section>


//                     {/* ============================
//                     USER VERIFICATION (Pending / Verified)
//                 ============================ */}
//                     {/* <section id="logins" className="mt-12">
//                         <AdminUsersTable />
//                     </section> */}


//                     {/* ============================
//                     OWNER SETTINGS (Profile + Password)
//                 ============================ */}
//                     <section id="settings" className="mt-12 mb-16">
//                         <OwnerProfileSettings />
//                     </section>

//                 </main>
//             </div>
//         </>
//     );
// }











"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "../../authContext";
import LoginPage from "@/components/Pages/Login";
import { useRouter } from "next/navigation";

// COMPONENTS
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsHeader from "./components/StatsHeader";
import AnalyticsCards from "./components/AnalyticsCard";
import RevenueChart from "./components/RevenueChart";
import AvailabilityCalendar from "./components/Availability";
import RoomsDashboard from "./components/RoomCard";
import MarketingEnquiryDashboard from "../marketing-dashboard/page";
import GuestManagement from "./components/GuestManagement";
import UsersLoginData from "./components/UsersLoginData";
import OwnerProfileSettings from "./components/OwnerProfileSettings";

import "../../app/book-hostels-in-guwahati/Components/landing.css";

export default function AdminDashboard() {
    const { user, loading } = useAuth();
    const router = useRouter();

    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const [authErrorMsg, setAuthErrorMsg] = useState("");

    // Allowed admin emails
    const ADMIN_EMAILS: string[] = [
        "sahuprayag229@gmail.com",
        "shivani.sahu003@gmail.com",
    ];

    // ==========================
    // AUTH CHECK (same as OwnerDashboard)
    // ==========================
    useEffect(() => {
        if (loading) return;

        // ❌ Not logged in
        if (!user) {
            setAuthErrorMsg("Please login to access Admin Dashboard.");
            setShowLoginPopup(true);
            return;
        }

        const email = user.email ?? "";

        // ❌ Logged in but unauthorized
        if (!ADMIN_EMAILS.includes(email)) {
            setAuthErrorMsg("You are not authorized to view this page.");
            setShowLoginPopup(true);
            return;
        }

        // ✅ Authorized
        setShowLoginPopup(false);
        setAuthErrorMsg("");

    }, [user, loading]);

    // ==========================
    // WHILE LOADING USER STATE
    // ==========================
    if (loading) {
        return (
            <div className="fixed inset-0 flex flex-col justify-center items-center bg-[rgb(252,248,245)] z-50">
                <div className="w-14 h-14 border-4 border-[#7b4b2a] border-t-transparent rounded-full animate-spin mb-5"></div>
                <p className="text-xl font-semibold text-[#7b4b2a]">Checking authentication...</p>
            </div>
        );
    }

    // ==========================
    // LOGIN POPUP IF NOT AUTHORIZED
    // ==========================
    if (showLoginPopup) {
        return (
            <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

                {/* FULLSCREEN CONTAINER */}
                <div className="bg-white w-full h-full relative shadow-xl overflow-hidden">

                    {/* BACK BUTTON */}
                    <button
                        onClick={() => {
                            router.push("/");
                            setShowLoginPopup(false);
                        }}
                        className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm 
                        border border-[#d7c3ad] px-4 py-2 rounded-full text-[#7b4b2a]
                        font-semibold shadow-sm hover:bg-[#f4ece5]"
                    >
                        Go Back →
                    </button>

                    {/* Error message */}
                    {authErrorMsg && (
                        <p className="absolute top-20 left-1/2 -translate-x-1/2 text-red-600 font-medium">
                            {authErrorMsg}
                        </p>
                    )}

                    {/* LOGIN FORM */}
                    <LoginPage
                        onLoginSuccess={() => {
                            setShowLoginPopup(false);
                            setAuthErrorMsg("");
                        }}
                    />
                </div>
            </div>
        );
    }

    // ==========================
    // MAIN ADMIN DASHBOARD
    // ==========================
    return (
        <>
        <div className="pt-20 bg-ghotul-gradient text-white"></div>
        <div className="min-h-screen bg-gray-100 flex">
            <Sidebar />

            <main className="flex-1 w-full max-w-full p-4 sm:p-8 lg:p-10 overflow-x-hidden">
                
                <Header />

                <section className="mt-8">
                    <StatsHeader />
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
                    <div className="lg:col-span-2">
                        <RevenueChart />
                    </div>
                    <AnalyticsCards />
                </section>

                <section className="mt-12">
                    <AvailabilityCalendar />
                </section>

                <section className="mt-12">
                    <RoomsDashboard />
                </section>

                <section className="mt-12">
                    <GuestManagement />
                </section>

                <section className="mt-12">
                    <UsersLoginData />
                </section>

                <section className="mt-12">
                    <MarketingEnquiryDashboard />
                </section>

                <section className="mt-12 mb-16">
                    <OwnerProfileSettings />
                </section>

            </main>
        </div>
        </>
    );
}
