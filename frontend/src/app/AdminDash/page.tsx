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
import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page