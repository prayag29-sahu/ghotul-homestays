// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React, { useEffect, useState } from "react";
// import {
//     HomeModernIcon,
//     CalendarDaysIcon,
//     UsersIcon,
//     ChartBarIcon,
//     Cog6ToothIcon,
//     ArrowRightOnRectangleIcon,
//     Squares2X2Icon,
//     UserPlusIcon,
//     BuildingOfficeIcon,
//     SunIcon,
//     MoonIcon,
//     CheckCircleIcon,
//     XCircleIcon,
//     UserGroupIcon,
// } from "@heroicons/react/24/solid";
// import { logout } from "@/firebaseauth";
// import { useRouter } from "next/navigation";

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
//     booked?: boolean;
// }

// const OwnerDashboard: React.FC = () => {
//     const [darkMode, setDarkMode] = useState(false);
//     const [rooms, setRooms] = useState<Room[]>([]);
//     const [activeTab, setActiveTab] = useState("Dashboard");
//     const router = useRouter();

//     // Toggle Dark Mode
//     const toggleTheme = () => setDarkMode(!darkMode);

//     // Dummy Stats
//     const stats = [
//         {
//             title: "Total Rooms",
//             value: 6,
//             icon: <HomeModernIcon className="h-10 w-10" />,
//             color: "from-blue-500 to-purple-600",
//         },
//         {
//             title: "Total Bookings",
//             value: 0,
//             icon: <CalendarDaysIcon className="h-10 w-10" />,
//             color: "from-green-400 to-blue-600",
//         },
//         {
//             title: "Total Customers",
//             value: 0,
//             icon: <UsersIcon className="h-10 w-10" />,
//             color: "from-orange-400 to-pink-600",
//         },
//         {
//             title: "Profit",
//             value: "0%",
//             icon: <UserPlusIcon className="h-10 w-10" />,
//             color: "from-teal-400 to-blue-500",
//         },
//     ];

//     // Sidebar Links
//     const links = [
//         { name: "Dashboard", icon: <Squares2X2Icon className="h-5 w-5" /> },
//         { name: "Rooms", icon: <HomeModernIcon className="h-5 w-5" /> },
//         { name: "Bookings", icon: <CalendarDaysIcon className="h-5 w-5" /> },
//         { name: "Customers", icon: <UsersIcon className="h-5 w-5" /> },
//         { name: "Reports", icon: <ChartBarIcon className="h-5 w-5" /> },
//         { name: "Settings", icon: <Cog6ToothIcon className="h-5 w-5" /> },
//         { name: "Logout", icon: <ArrowRightOnRectangleIcon className="h-5 w-5" /> },
//     ];

//     // Fetch Rooms.json
//     useEffect(() => {
//         fetch("/data/Rooms.json")
//             .then((res) => res.json())
//             .then((data) => {
//                 const updated = data.map((room: Room) => ({
//                     ...room,
//                     booked: Math.random() > 0.5, // random true/false
//                 }));
//                 setRooms(updated);
//             });
//     }, []);

//     // Dummy content for other tabs
//     const renderContent = () => {
//         switch (activeTab) {
//             case "Dashboard":
//                 return (
//                     <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//                         {stats.map((stat) => (
//                             <div
//                                 key={stat.title}
//                                 className={`bg-gradient-to-r ${stat.color} text-white rounded-xl p-6 shadow-lg flex items-center space-x-4`}
//                             >
//                                 {stat.icon}
//                                 <div>
//                                     <div className="text-sm font-medium">{stat.title}</div>
//                                     <div className="text-2xl font-bold">{stat.value}</div>
//                                 </div>
//                             </div>
//                         ))}
//                     </section>
//                 );
//             case "Rooms":
//                 return (
//                     <section
//                         className={`rounded-xl p-6 shadow-lg ${darkMode ? "bg-gray-800" : "bg-white"}`}
//                     >
//                         <h3 className={`text-lg font-semibold mb-4 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
//                             Rooms Availability
//                         </h3>
//                         <div className="space-y-4">
//                             {rooms.map((room) => (
//                                 <div
//                                     key={room.id}
//                                     className={`flex items-center justify-between p-4 rounded-lg border shadow-sm ${darkMode
//                                         ? "border-gray-700 bg-gray-700/30"
//                                         : "border-gray-200"
//                                         }`}
//                                 >
//                                     <div className="flex items-center space-x-4">
//                                         <img
//                                             src={room.image}
//                                             alt={room.title}
//                                             className="w-16 h-16 rounded-lg object-cover"
//                                         />
//                                         <div>
//                                             <h4 className="text-md font-semibold">{room.title}</h4>
//                                             <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
//                                                 <UserGroupIcon className="w-4 h-4 mr-1" /> {room.adults} guests
//                                             </p>
//                                         </div>
//                                     </div>
//                                     <div className="flex items-center">
//                                         {room.booked ? (
//                                             <span className="flex items-center text-green-500 font-medium">
//                                                 <CheckCircleIcon className="w-5 h-5 mr-1" />
//                                                 Booked
//                                             </span>
//                                         ) : (
//                                             <span className="flex items-center text-red-500 font-medium">
//                                                 <XCircleIcon className="w-5 h-5 mr-1" />
//                                                 Available
//                                             </span>
//                                         )}
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </section>
//                 );
//             case "Logout":
//                 return (
//                     <section className={`p-6 rounded-xl shadow-lg ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//                         <button
//                         aria-label="Logout"
//                             onClick={async () => {
//                                 await logout();
//                                 router.push("/"); // redirect to login page after logout
//                             }}
//                             className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
//                         >
//                             Logout
//                         </button>
//                     </section>
//                 );
//             default:
//                 return (
//                     <section className={`p-6 rounded-xl shadow-lg ${darkMode ? "bg-gray-800" : "bg-white"}`}>
//                         <p>Dummy content for {activeTab}</p>
//                     </section>
//                 );
//         }
//     };

//     return (
//         <div className={`flex h-screen mt-20 transition-colors duration-300 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}>
//             {/* Sidebar */}
//             <aside className={`w-64 flex flex-col ${darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"}`}>
//                 <div className="p-6 flex items-center">
//                     <BuildingOfficeIcon className="h-8 w-8" />
//                     <h1 className="text-3xl font-bold ml-3">GHOTUL</h1>
//                 </div>
//                 <ul className="flex-1 mt-6">
//                     {links.map((link) => (
//                         <li key={link.name}>
//                             <button
//                             aria-label="my dash"
//                                 onClick={() => setActiveTab(link.name)}
//                                 className={`flex items-center gap-3 p-3 w-full text-left rounded-lg transition duration-200 ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-200"} ${activeTab === link.name ? "brown-bg text-white" : ""}`}
//                             >
//                                 {link.icon} {link.name}
//                             </button>
//                         </li>
//                     ))}
//                 </ul>

//                 {/* Dark Mode Toggle */}
//                 <div className="p-4">
//                     <button
//                     aria-label="change mode"
//                         className={`flex items-center justify-center w-full rounded-lg p-2 transition ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"}`}
//                         onClick={toggleTheme}
//                     >
//                         {darkMode ? <SunIcon className="h-5 w-5 mr-2" /> : <MoonIcon className="h-5 w-5 mr-2" />}
//                         {darkMode ? "Light Mode" : "Dark Mode"}
//                     </button>
//                 </div>
//             </aside>

//             {/* Main Content */}
//             <main className="flex-1 p-6 overflow-y-auto">
//                 <header className="flex justify-between items-center mb-6">
//                     <h2 className="text-3xl font-bold">{activeTab}</h2>
//                     {/* <div className="flex items-center space-x-4">
//                         <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-full px-4">
//                             <MagnifyingGlassIcon className="h-5 w-5 text-gray-500 mr-2" />
//                             <input
//                                 type="text"
//                                 placeholder="Search..."
//                                 className={`px-2 py-2 rounded-full focus:outline-none w-56 ${darkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-black"}`}
//                             />
//                         </div>
//                         <button aria-label="search" className="px-4 py-2 rounded-lg brown-bg hover:light-brown-bg text-black">
//                             Search
//                         </button>
//                     </div> */}
//                 </header>

//                 {renderContent()}
//             </main>
//         </div>
//     );
// };

// export default OwnerDashboard;


import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page