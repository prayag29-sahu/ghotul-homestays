// "use client";

// import React, { useEffect, useState } from "react";
// import api from "@/lib/api";

// export default function StatsHeader() {
//     const [stats, setStats] = useState({
//         bookings: 0,
//         revenue: 0,
//         rooms: 0,
//         users: 0,
//     });

//     useEffect(() => {
//         let mounted = true;

//         async function loadStats() {
//             try {
//                 const res = await api.get("/api/dashboard/summary");
//                 if (!mounted) return;

//                 setStats({
//                     bookings: res.data?.bookings || 0,
//                     revenue: res.data?.revenue || 0,
//                     rooms: res.data?.rooms || 0,
//                     users: res.data?.users || 0,
//                 });
//             } catch (err) {
//                 console.error("Failed to load dashboard summary:", err);
//             }
//         }

//         loadStats();
//         return () => {
//             mounted = false;
//         };
//     }, []);

//     const cards = [
//         { label: "Total Bookings", value: stats.bookings },
//         { label: "Total Revenue (₹)", value: stats.revenue },
//         { label: "Total Rooms", value: stats.rooms },
//         { label: "Total Users", value: stats.users },
//     ];

//     return (
//         <div id="dashboard" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//             {cards.map((c, i) => (
//                 <div
//                     key={i}
//                     className="bg-white p-5 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all"
//                 >
//                     <p className="text-sm text-gray-500">{c.label}</p>
//                     <h3 className="text-3xl font-bold text-[#8B3B0F] mt-1">{c.value}</h3>
//                 </div>
//             ))}
//         </div>
//     );
// }
import React from 'react'

const StatsHeader = () => {
  return (
    <div>StatsHeader</div>
  )
}

export default StatsHeader