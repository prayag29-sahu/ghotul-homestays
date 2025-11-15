/* eslint-disable react-hooks/rules-of-hooks */
// "use client";

// import { useEffect, useState } from "react";
// import { FaSearch, FaTimes } from "react-icons/fa";

// interface Booking {
//     id: string;
//     firstName: string;
//     lastName: string;
//     email: string;
//     phone: string;
//     room: {
//         id?: string;
//         title: string;
//         price: number;
//         totalPrice?: number;
//     };
//     checkIn: string;
//     checkOut: string;
//     subId?: string;
//     bookingDate: string;
//     createdAt: string;
// }

// export default function BookingsDashboard() {
//     const [bookings, setBookings] = useState<Booking[]>([]);
//     const [filtered, setFiltered] = useState<Booking[]>([]);
//     const [search, setSearch] = useState("");
//     const [filterRoom, setFilterRoom] = useState("All");
//     const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

//     // 🟢 Fetch all bookings on load
//     useEffect(() => {
//         fetch("/api/booking/getAllBookings")
//             .then((res) => res.json())
//             .then((data) => {
//                 if (data.success) {
//                     setBookings(data.data);
//                     setFiltered(data.data);
//                 }
//             })
//             .catch((err) => console.error("Fetch error:", err));
//     }, []);

//     // 🟢 Search + Filter logic
//     useEffect(() => {
//         let list = [...bookings];

//         if (search.trim() !== "") {
//             list = list.filter((b) =>
//                 `${b.firstName} ${b.lastName} ${b.email} ${b.phone}`
//                     .toLowerCase()
//                     .includes(search.toLowerCase())
//             );
//         }

//         if (filterRoom !== "All") {
//             list = list.filter(
//                 (b) => b.room?.title?.toLowerCase() === filterRoom.toLowerCase()
//             );
//         }

//         setFiltered(list);
//     }, [search, filterRoom, bookings]);

//     return (
//         <div id="bookings" className="p-6 text-black w-full">
//             {/* Header */}
//             <h1 className="text-3xl font-bold text-[#8B3B0F] mb-4">
//                 Booking Management
//             </h1>

//             {/* Search + Filters */}
//             <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
//                 {/* Search */}
//                 <div className="flex items-center border bg-white rounded-lg px-3 py-2 w-full sm:w-1/2">
//                     <FaSearch className="text-gray-500" />
//                     <input
//                         value={search}
//                         onChange={(e) => setSearch(e.target.value)}
//                         placeholder="Search by name, email, or phone..."
//                         className="ml-2 w-full outline-none"
//                     />
//                 </div>

//                 {/* Room Filter */}
//                 <select
//                     value={filterRoom}
//                     onChange={(e) => setFilterRoom(e.target.value)}
//                     className=" px-4 py-2 rounded-lg text-black bg-white"
//                 >
//                     <option value="All">All Rooms</option>
//                     <option value="Dormitory Beds">Dormitory Beds</option>
//                     <option value="Private Room">Private Room</option>
//                     <option value="Suite Room">Suite Room</option>
//                 </select>
//             </div>

//             {/* Table */}
//             <div className="overflow-x-auto rounded-xl border shadow-md bg-white">
//                 <table className="w-full text-sm">
//                     <thead>
//                         <tr className="bg-[#8B3B0F] text-white text-left">
//                             <th className="p-3">Guest</th>
//                             <th className="p-3">Email</th>
//                             <th className="p-3">Phone</th>
//                             <th className="p-3">Room</th>
//                             <th className="p-3">Check-In</th>
//                             <th className="p-3">Check-Out</th>
//                             <th className="p-3 text-center">Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {filtered.length === 0 ? (
//                             <tr>
//                                 <td colSpan={7} className="text-center py-6 text-gray-500">
//                                     No bookings found
//                                 </td>
//                             </tr>
//                         ) : (
//                             filtered.map((b) => (
//                                 <tr key={b.id} className="border-b hover:bg-gray-50">
//                                     <td className="p-3 font-medium">
//                                         {b.firstName} {b.lastName}
//                                     </td>
//                                     <td className="p-3">{b.email}</td>
//                                     <td className="p-3">{b.phone}</td>
//                                     <td className="p-3">{b.room?.title}</td>
//                                     <td className="p-3">{b.checkIn}</td>
//                                     <td className="p-3">{b.checkOut}</td>
//                                     <td className="p-3 text-center">
//                                         <button
//                                             onClick={() => setSelectedBooking(b)}
//                                             className="px-4 py-1 bg-[#8B3B0F] text-white rounded-md hover:bg-[#6c2e0b]"
//                                         >
//                                             View
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))
//                         )}
//                     </tbody>
//                 </table>
//             </div>

//             {/* Booking Detail Modal */}
//             {selectedBooking && (
//                 <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
//                     <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6 relative">
//                         <button
//                             onClick={() => setSelectedBooking(null)}
//                             className="absolute top-3 right-3 text-gray-600 hover:text-black"
//                         >
//                             <FaTimes size={20} />
//                         </button>

//                         <h2 className="text-2xl font-bold text-[#8B3B0F] mb-4">
//                             Booking Details
//                         </h2>

//                         <div className="space-y-3 text-sm">
//                             <p>
//                                 <strong>Guest:</strong> {selectedBooking.firstName}{" "}
//                                 {selectedBooking.lastName}
//                             </p>
//                             <p>
//                                 <strong>Email:</strong> {selectedBooking.email}
//                             </p>
//                             <p>
//                                 <strong>Phone:</strong> {selectedBooking.phone}
//                             </p>
//                             <p>
//                                 <strong>Room:</strong> {selectedBooking.room?.title}
//                             </p>
//                             <p>
//                                 <strong>Check-In:</strong> {selectedBooking.checkIn}
//                             </p>
//                             <p>
//                                 <strong>Check-Out:</strong> {selectedBooking.checkOut}
//                             </p>
//                             {selectedBooking.subId && (
//                                 <p>
//                                     <strong>Sub-Room ID:</strong> {selectedBooking.subId}
//                                 </p>
//                             )}
//                             <p>
//                                 <strong>Total Price:</strong> ₹
//                                 {selectedBooking.room?.totalPrice || selectedBooking.room?.price}
//                             </p>
//                             <p>
//                                 <strong>Booking Date:</strong> {selectedBooking.bookingDate}
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }


"use client";

import { useEffect, useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";

interface Booking {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    room: {
        id?: string;
        title: string;
        price: number;
        totalPrice?: number;
    };
    checkIn: string;
    checkOut: string;
    subId?: string;
    bookingDate: string;
    createdAt: string;
    payment?: {
        orderId: string;
        paymentId: string;
        signature: string;
        amount: number;
        status: string;
    };
}

export default function BookingsDashboard() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [filtered, setFiltered] = useState<Booking[]>([]);
    const [search, setSearch] = useState("");
    const [filterRoom, setFilterRoom] = useState("All");

    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

    // 🟢 For Mobile "open card" toggle
    const [openCardId, setOpenCardId] = useState<string | null>(null);

    // 🟢 Fetch Bookings
    useEffect(() => {
        fetch("/api/booking/getAllBookings")
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setBookings(data.data);
                    setFiltered(data.data);
                }
            })
            .catch((err) => console.error("Fetch error:", err));
    }, []);

    // 🟢 Search & Filter
    useEffect(() => {
        let list = [...bookings];

        if (search.trim()) {
            list = list.filter((b) =>
                `${b.firstName} ${b.lastName} ${b.email} ${b.phone}`
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        if (filterRoom !== "All") {
            list = list.filter((b) =>
                b.room?.title?.toLowerCase() === filterRoom.toLowerCase()
            );
        }

        setFiltered(list);
    }, [search, filterRoom, bookings]);

    return (
        <div id="bookings" className="p-6 text-black w-full">
            <h1 className="text-3xl font-bold text-[#8B3B0F] mb-4">
                Booking Management
            </h1>

            {/* Search + Filters */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
                {/* Search Bar */}
                <div className="flex items-center border bg-white rounded-lg px-3 py-2 w-full sm:w-1/2">
                    <FaSearch className="text-gray-500" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name, email, or phone..."
                        className="ml-2 w-full outline-none"
                    />
                </div>

                {/* Room Filter */}
                <select
                    value={filterRoom}
                    onChange={(e) => setFilterRoom(e.target.value)}
                    className="px-4 py-2 rounded-lg text-black bg-white"
                >
                    <option value="All">All Rooms</option>
                    <option value="Dormitory Beds">Dormitory Beds</option>
                    <option value="Private Room">Private Room</option>
                    <option value="Suite Room">Suite Room</option>
                </select>
            </div>

            {/** -------------------------
             * 🖥 DESKTOP TABLE VIEW
             ------------------------- **/}
            <div className="hidden sm:block overflow-x-auto bg-white rounded-xl shadow-lg">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-[#8B3B0F] text-white text-left">
                            <th className="p-3">Guest</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Room</th>
                            <th className="p-3">Check-In</th>
                            <th className="p-3">Check-Out</th>
                            <th className="p-3 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="text-center py-6 text-gray-500">
                                    No bookings found
                                </td>
                            </tr>
                        ) : (
                            filtered.map((b) => (
                                <tr key={b.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-medium">
                                        {b.firstName} {b.lastName}
                                    </td>
                                    <td className="p-3">{b.email}</td>
                                    <td className="p-3">{b.phone}</td>
                                    <td className="p-3">{b.room?.title}</td>
                                    <td className="p-3">{b.checkIn}</td>
                                    <td className="p-3">{b.checkOut}</td>

                                    <td className="p-3 text-center">
                                        <button
                                            onClick={() => setSelectedBooking(b)}
                                            className="px-4 py-1 bg-[#8B3B0F] text-white rounded-md hover:bg-[#6c2e0b]"
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/** -------------------------
             * 📱 MOBILE CARD VIEW
             ------------------------- **/}
            <div className="sm:hidden space-y-4 mt-4">
                {filtered.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-xl shadow-md border border-[#8B3B0F]/10 p-4"
                    >
                        {/* Title Row */}
                        <div className="flex justify-between items-center mb-2">
                            <h2 className="text-[#8B3B0F] font-semibold text-lg">
                                {item.firstName} {item.lastName}
                            </h2>

                            <button
                                onClick={() =>
                                    setOpenCardId(openCardId === item.id ? null : item.id)
                                }
                                className="text-xs px-3 py-1 bg-[#8B3B0F] text-white rounded-md"
                            >
                                {openCardId === item.id ? "Hide" : "View"}
                            </button>
                        </div>

                        <p className="text-sm text-gray-700">📧 {item.email}</p>
                        <p className="text-sm text-gray-700">📞 {item.phone}</p>
                        <p className="text-sm text-gray-700">🏠 {item.room?.title}</p>

                        {/* Expandable content */}
                        {openCardId === item.id && (
                            <div className="mt-3 bg-[#fffaf3] p-3 rounded-md text-sm">
                                <p>
                                    <strong>Check-In:</strong> {item.checkIn}
                                </p>
                                <p>
                                    <strong>Check-Out:</strong> {item.checkOut}
                                </p>
                                <p>
                                    <strong>Total Price:</strong> ₹
                                    {item.room?.totalPrice || item.room?.price}
                                </p>

                                {/* View Full Details */}
                                <button
                                    onClick={() => setSelectedBooking(item)}
                                    className="mt-3 w-full bg-[#8B3B0F] text-white py-2 rounded-md"
                                >
                                    Full Details
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/** -------------------------
             * MODAL: Full Booking Details
             ------------------------- **/}
            {selectedBooking && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
                    <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6 relative">
                        <button
                            onClick={() => setSelectedBooking(null)}
                            className="absolute top-3 right-3 text-gray-600 hover:text-black"
                        >
                            <FaTimes size={20} />
                        </button>

                        <h2 className="text-2xl font-bold text-[#8B3B0F] mb-4">
                            Booking Details
                        </h2>

                        <div className="space-y-3 text-sm">
                            <p><strong>Guest:</strong> {selectedBooking.firstName} {selectedBooking.lastName}</p>
                            <p><strong>Email:</strong> {selectedBooking.email}</p>
                            <p><strong>Phone:</strong> {selectedBooking.phone}</p>
                            <p><strong>Room:</strong> {selectedBooking.room?.title}</p>
                            <p><strong>Check-In:</strong> {selectedBooking.checkIn}</p>
                            <p><strong>Check-Out:</strong> {selectedBooking.checkOut}</p>
                            <p><strong>Total Price:</strong> ₹{selectedBooking.room?.totalPrice || selectedBooking.room?.price}</p>
                            <p><strong>Booking Date:</strong> {selectedBooking.bookingDate}</p>

                            {/* Payment Section */}
                            {selectedBooking.payment && (
                                <>
                                    <div className="border-t pt-3 mt-3" />
                                    <h3 className="text-lg font-semibold text-[#8B3B0F]">Payment Details</h3>
                                    <p><strong>Order ID:</strong> {selectedBooking.payment.orderId}</p>
                                    <p><strong>Payment ID:</strong> {selectedBooking.payment.paymentId}</p>
                                    <p><strong>Status:</strong> {selectedBooking.payment.status}</p>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
