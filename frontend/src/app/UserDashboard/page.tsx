// /* eslint-disable @next/next/no-img-element */
// "use client";

// import { useState, useEffect } from "react";
// import {
//     FaBed,
//     FaUserFriends,
//     FaMoneyBill,
//     FaClipboardList,
//     FaUserCog,
//     FaLifeRing,
//     FaCalendarCheck,
//     FaCheckCircle,
//     FaTimesCircle,
// } from "react-icons/fa";

// interface Room {
//     id: string;
//     type: string;
//     title: string;
//     image: string;
//     description: string;
//     adults: number;
//     size: string;
//     price: string;
//     photos: string[];
// }

// const UserDashboard = () => {
//     const [activeTab, setActiveTab] = useState("dashboard");
//     const [rooms, setRooms] = useState<Room[]>([]);
//     const [darkMode, setDarkMode] = useState(false);

//     useEffect(() => {
//         const fetchRooms = async () => {
//             const res = await fetch("/data/Rooms.json");
//             const data = await res.json();
//             setRooms(data);
//         };
//         fetchRooms();
//     }, []);

//     // Dummy Data
//     const bookings = [
//         { id: 1, room: "Bunk Mixed Bed", date: "2025-10-05", status: "Confirmed" },
//         { id: 2, room: "Private Double Room", date: "2025-10-12", status: "Pending" },
//     ];

//     const payments = [
//         { id: 1, amount: "₹1500", date: "2025-09-20", status: "Paid" },
//         { id: 2, amount: "₹2200", date: "2025-08-14", status: "Refunded" },
//     ];

//     return (
//         <section
//             className={`${darkMode ? "bg-gray-900 text-black" : "bg-white text-gray-800"} py-6 px-4 mt-20 lg:px-10 min-h-screen`}
//         >
//             <div className="container mx-auto flex flex-col lg:flex-row gap-6">
//                 {/* Sidebar */}
//                 <aside
//                     className={`${darkMode ? "bg-gray-800" : "light-brown-bg"} shadow-lg rounded-2xl p-4`}
//                 >
//                     <div className="flex items-center justify-between mb-6">
//                         <h3 className="text-xl font-bold brown-text">My Account</h3>
//                     </div>
//                     <button
//                     aria-label="change mode"
//                         onClick={() => setDarkMode(!darkMode)}
//                         className="px-2 py-1 text-xs rounded-lg border brown-text"
//                     >
//                         {darkMode ? "🌞 Light" : "🌙 Dark"}
//                     </button>
//                     <ul className="space-y-3 mt-5">
//                         <li>
//                             <button
//                             aria-label="Dashboard"
//                                 onClick={() => setActiveTab("dashboard")}
//                                 className={`flex items-center gap-2 p-3 w-full rounded-lg ${activeTab === "dashboard"
//                                     ? "brown-bg text-white"
//                                     : "light-brown-bg hover:opacity-80"
//                                     }`}
//                             >
//                                 <FaClipboardList className="text-blue-500" /> Dashboard
//                             </button>
//                         </li>
//                         <li>
//                             <button
//                             aria-label="My booking"
//                                 onClick={() => setActiveTab("bookings")}
//                                 className={`flex items-center gap-2 p-3 w-full rounded-lg ${activeTab === "bookings"
//                                     ? "brown-bg text-white"
//                                     : "light-brown-bg hover:opacity-80"
//                                     }`}
//                             >
//                                 <FaBed className="text-green-500" /> My Bookings
//                             </button>
//                         </li>
//                         <li>
//                             <button
//                              aria-label="My rooms"
//                                 onClick={() => setActiveTab("rooms")}
//                                 className={`flex items-center gap-2 p-3 w-full rounded-lg ${activeTab === "rooms"
//                                     ? "brown-bg text-white"
//                                     : "light-brown-bg hover:opacity-80"
//                                     }`}
//                             >
//                                 <FaUserFriends className="text-purple-500" /> My Rooms
//                             </button>
//                         </li>
//                         <li>
//                             <button
//                              aria-label="Payment history"
//                                 onClick={() => setActiveTab("payments")}
//                                 className={`flex items-center gap-2 p-3 w-full rounded-lg ${activeTab === "payments"
//                                     ? "brown-bg text-white"
//                                     : "light-brown-bg hover:opacity-80"
//                                     }`}
//                             >
//                                 <FaMoneyBill className="text-red-500" /> Payment History
//                             </button>
//                         </li>
//                         <li>
//                             <button
//                              aria-label="profile settings"
//                                 onClick={() => setActiveTab("profile")}
//                                 className={`flex items-center gap-2 p-3 w-full rounded-lg ${activeTab === "profile"
//                                     ? "brown-bg text-white"
//                                     : "light-brown-bg hover:opacity-80"
//                                     }`}
//                             >
//                                 <FaUserCog className="text-indigo-500" /> Profile Settings
//                             </button>
//                         </li>
//                         <li>
//                             <button
//                              aria-label="support"
//                                 onClick={() => setActiveTab("support")}
//                                 className={`flex items-center gap-2 p-3 w-full rounded-lg ${activeTab === "support"
//                                     ? "brown-bg text-white"
//                                     : "light-brown-bg hover:opacity-80"
//                                     }`}
//                             >
//                                 <FaLifeRing className="text-pink-500" /> Support
//                             </button>
//                         </li>
//                     </ul>
//                 </aside>

//                 {/* Content */}
//                 <main
//                     className={`${darkMode ? "bg-gray-700" : "light-brown-bg"} flex-1 shadow-lg rounded-2xl p-6`}
//                 >
//                     {/* Dashboard */}
//                     {activeTab === "dashboard" && (
//                         <div>
//                             <div className="flex items-center gap-4 mb-6">
//                                 <img
//                                     src="/Images/review-3.jpg"
//                                     alt="User"
//                                     className="w-20 h-20 rounded-full border-2 border-brown"
//                                 />
//                                 <div>
//                                     <h2 className="text-2xl font-bold brown-text">Welcome Back, User!</h2>
//                                     <p className="brown-text font-bold opacity-100">Your hotel account overview.</p>
//                                 </div>
//                             </div>
//                             <div className="grid md:grid-cols-3 gap-4">
//                                 <div className="p-4 bg-yellow-200 rounded-lg">
//                                     <FaCalendarCheck className="text-yellow-600 text-2xl" />
//                                     <p className="font-bold">2 Active Bookings</p>
//                                 </div>
//                                 <div className="p-4 bg-green-200 rounded-lg">
//                                     <FaMoneyBill className="text-green-600 text-2xl" />
//                                     <p className="font-bold">₹ 3700 Spent</p>
//                                 </div>
//                                 <div className="p-4 bg-blue-200 rounded-lg">
//                                     <FaBed className="text-blue-600 text-2xl" />
//                                     <p className="font-bold">6 Rooms Available</p>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     {/* Bookings */}
//                     {activeTab === "bookings" && (
//                         <div>
//                             <h2 className="text-2xl font-bold brown-text mb-4">My Bookings</h2>
//                             <ul className="space-y-4">
//                                 {bookings.map((b) => (
//                                     <li
//                                         key={b.id}
//                                         className={`flex items-center justify-between p-4 rounded-lg border dark:border-gray-700 ${darkMode ? "bg-gray-700 border dark:border-white text-white" : "light-brown-bg"}`}
//                                     >
//                                         <span>
//                                             {b.room} - {b.date}
//                                         </span>
//                                         {b.status === "Confirmed" ? (
//                                             <FaCheckCircle className="text-green-500" />
//                                         ) : (
//                                             <FaTimesCircle className="text-red-500" />
//                                         )}
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     )}

//                     {/* Rooms */}
//                     {activeTab === "rooms" && (
//                         <div>
//                             <h2 className="text-2xl font-bold brown-text mb-4">My Rooms</h2>
//                             <div className="grid md:grid-cols-2 gap-6">
//                                 {rooms.map((room) => (
//                                     <div
//                                         key={room.id}
//                                         className={`${darkMode ? "bg-gray-700 border dark:border-white text-white" : "light-brown-bg"} border rounded-xl shadow-md overflow-hidden`}
//                                     >
//                                         <img src={room.image} alt={room.title} className="w-full h-40 object-cover" />
//                                         <div className="p-4">
//                                             <h3 className="font-bold text-lg brown-text">{room.title}</h3>
//                                             <p className="text-sm">{room.description}</p>
//                                             <div className="flex justify-between mt-3 text-sm">
//                                                 <span>👥 {room.adults} Adults</span>
//                                                 <span>📏 {room.size}</span>
//                                             </div>
//                                             <p className="mt-2 font-semibold">₹ {room.price}</p>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}

//                     {/* Payments */}
//                     {activeTab === "payments" && (
//                         <div>
//                             <h2 className="text-2xl font-bold brown-text mb-4">Payment History</h2>
//                             <ul className="space-y-4">
//                                 {payments.map((p) => (
//                                     <li
//                                         key={p.id}
//                                         className={`flex items-center justify-between p-4 rounded-lg ${darkMode ? "bg-gray-700 border dark:border-white text-white" : "light-brown-bg border dark:border-black text-black"}`}
//                                     >
//                                         <span>
//                                             {p.date} - {p.amount}
//                                         </span>
//                                         <span
//                                             className={`font-bold ${p.status === "Paid" ? "text-green-500" : "text-red-500"
//                                                 }`}
//                                         >
//                                             {p.status}
//                                         </span>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     )}

//                     {/* Profile */}
//                     {activeTab === "profile" && (
//                         <div>
//                             <h2 className="text-2xl font-bold brown-text mb-4">Profile Settings</h2>
//                             <form className="space-y-4">
//                                 <input
//                                     type="text"
//                                     placeholder="Full Name"
//                                     defaultValue="User name"
//                                     className={`w-full border p-2 rounded-lg ${darkMode ? "bg-gray-700 border dark:border-white text-white" : "light-brown-bg"}`}
//                                 />
//                                 <input
//                                     type="email"
//                                     placeholder="Email"
//                                     defaultValue="user123@example.com"
//                                     className={`w-full border p-2 rounded-lg ${darkMode ? "bg-gray-700 text-gray-200" : "light-brown-bg"}`}
//                                 />
//                                 <button  aria-label="save changes" className="brown-bg px-4 py-2 rounded-lg text-white">
//                                     Save Changes
//                                 </button>
//                             </form>
//                         </div>
//                     )}

//                     {/* Support */}
//                     {activeTab === "support" && (
//                         <div>
//                             <h2 className="text-2xl font-bold brown-text mb-4">Support</h2>
//                             <p>Need help? Contact our support team anytime.</p>
//                             <button
//                              aria-label="Contact support"
//                              className="mt-4 brown-bg text-white px-4 py-2 rounded-lg">
//                                 Contact Support
//                             </button>
//                         </div>
//                     )}
//                 </main>
//             </div>
//         </section>
//     );
// };

// export default UserDashboard;
















// File: frontend/src/app/User-Dashboard/page.tsx
import React from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import AnalyticsCards from './components/AnalyticsCard'
import Accounts from './components/Accounts'
import Bookings from './components/Bookings'
import OrdersTable from './components/OrdersTable'
import "./../book-hostels-in-guwahati/Components/landing.css"

export default function Page() {
  return (
    <>
    <div className='h-20 bg-ghotul-gradient text-white '></div>
    <div className="min-h-screen bg-[#f6f8f7]  text-gray-800">
      <div className="max-w-[1200px] mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar (left) */}
          <aside className="w-full lg:w-72">
            <Sidebar />
          </aside>

          {/* Main content */}
          <main className="flex-1">
            <Header />

            {/* Top analytics cards */}
            <AnalyticsCards />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              <div className="col-span-1 lg:col-span-1">
                <Accounts />
              </div>

              <div className="col-span-2">
                <Bookings />
                <OrdersTable />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
    </>
  )
}