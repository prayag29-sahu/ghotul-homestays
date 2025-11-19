// "use client";

// import React from "react";
// import Sidebar from "@/components/Admin/Sidebar";
// import Header from "@/components/Admin/Header";
// import StatsHeader from "@/components/Admin/StatsHeader";
// import AnalyticsCards from "@/components/Admin/AnalyticsCards";
// import RevenueChart from "@/components/Admin/RevenueChart";
// import AvailabilityCalendar from "@/components/Admin/AvailabilityCalendar";
// import RoomsDashboard from "@/components/Admin/RoomsDashboard";
// import BookingsDashboard from "@/components/Admin/BookingsDashboard";
// import AdminUsersTable from "@/components/Admin/AdminUsersTable";

// export default function AdminDashboard() {
//     return (
//         <div className="min-h-screen bg-gray-50 flex">

//             {/* LEFT SIDEBAR */}
//             <Sidebar />

//             {/* MAIN CONTENT AREA */}
//             <main className="flex-1 p-4 sm:p-8 lg:p-10">

//                 {/* TOP HEADER */}
//                 <Header />

//                 {/* STATS (Bookings, Revenue, Rooms, Users) */}
//                 <section id="dashboard" className="mt-8">
//                     <StatsHeader />
//                 </section>

//                 {/* ANALYTICS — Revenue Chart + Cards */}
//                 <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
//                     <div className="lg:col-span-2">
//                         <RevenueChart />
//                     </div>
//                     <div>
//                         <AnalyticsCards />
//                     </div>
//                 </section>

//                 {/* ROOM AVAILABILITY CALENDAR */}
//                 <section id="availability" className="mt-10">
//                     <AvailabilityCalendar />
//                 </section>

//                 {/* ROOMS + BOOKINGS */}
//                 <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
//                     <div id="rooms">
//                         <RoomsDashboard />
//                     </div>
//                     <div id="bookings">
//                         <BookingsDashboard />
//                     </div>
//                 </section>

//                 {/* USER VERIFICATION & USERS LIST */}
//                 <section id="logins" className="mt-10">
//                     <AdminUsersTable />
//                 </section>

//             </main>
//         </div>
//     );
// }



"use client";

import React from "react";

// CORE LAYOUT
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

// TOP SECTION
import StatsHeader from "./components/StatsHeader";
import AnalyticsCards from "./components/AnalyticsCard";
import RevenueChart from "./components/RevenueChart";

// MID SECTION
import AvailabilityCalendar from "./components/Availability";
import RoomsDashboard from "./components/RoomsDashboard";
// import BookingsDashboard from "./components/BookingsDashboard";

// USER & MARKETING
import AdminUsersTable from "./components/AdminUsersTable";
import MarketingEnquiryDashboard from "./components/MarketingEnquiryDashboard";
import GuestManagement from "./components/GuestManagement";
import UsersLoginData from "./components/UsersLoginData";
import OwnerProfileSettings from "./components/OwnerProfileSettings";

import "../../app/book-hostels-in-guwahati/Components/landing.css"


export default function AdminDashboard() {
    return (
        <>
            <div className="pt-20 bg-ghotul-gradient text-white"></div>
            <div className="min-h-screen bg-gray-100 flex">

                {/* 🌟 LEFT SIDEBAR */}
                <Sidebar />

                {/* 🌟 MAIN CONTENT */}
                <main className="flex-1 w-full max-w-full p-4 sm:p-8 lg:p-10 overflow-x-hidden">

                    {/* ============================
                    TOP HEADER
                ============================ */}
                    <Header />

                    {/* ============================
                    STATS SUMMARY
                ============================ */}
                    <section id="dashboard" className="mt-8">
                        <StatsHeader />
                    </section>

                    {/* ============================
                    ANALYTICS: Revenue + Key Cards
                ============================ */}
                    <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
                        {/* Revenue Chart */}
                        <div className="lg:col-span-2">
                            <RevenueChart />
                        </div>

                        {/* Analytics Cards */}
                        <div className="w-full">
                            <AnalyticsCards />
                        </div>
                    </section>

                    {/* ============================
                    ROOM AVAILABILITY CALENDAR
                ============================ */}
                    <section id="availability" className="mt-12">
                        <AvailabilityCalendar />
                    </section>

                    {/* ============================
                    ROOMS MANAGEMENT + BOOKINGS
                ============================ */}
                    <section className="grid grid-cols-1 2xl:grid-cols-2 gap-10 mt-12">

                        {/* Rooms */}
                        <div id="rooms">
                            <RoomsDashboard />
                        </div>

                        {/* Bookings */}
                        <div id="bookings">
                            {/* <BookingsDashboard /> */}
                        </div>

                    </section>

                    {/* ============================
                    MARKETING / ENQUIRY MANAGEMENT
                ============================ */}
                    <section id="inquiry" className="mt-12">
                        <MarketingEnquiryDashboard />
                    </section>

                    {/* ============================
                    ALL USERS LOGIN DATA (Admin Only)
                ============================ */}
                    <section className="mt-12">
                        <UsersLoginData />
                    </section>

                    {/* ============================
                    USER VERIFICATION (Pending / Verified)
                ============================ */}
                    {/* <section id="logins" className="mt-12">
                        <AdminUsersTable />
                    </section> */}

                    {/* ============================
                    GUEST MANAGEMENT PANEL
                ============================ */}
                    <section id="guests" className="mt-12">
                        <GuestManagement />
                    </section>

                    {/* ============================
                    OWNER SETTINGS (Profile + Password)
                ============================ */}
                    <section id="settings" className="mt-12 mb-16">
                        <OwnerProfileSettings />
                    </section>

                </main>
            </div>
        </>
    );
}
