/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { FaPhone, FaEnvelope, FaUser, FaSearch, FaEye } from "react-icons/fa";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

interface Guest {
    id: string;
    name: string;
    email: string;
    phone: string;
    totalBookings: number;
    lastVisit: string;
}

interface GuestDetails {
    guest: Guest;
    bookings: any[];
}

export default function GuestManagement() {
    const [guests, setGuests] = useState<Guest[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedGuest, setSelectedGuest] = useState<GuestDetails | null>(null);

    const [openCardId, setOpenCardId] = useState<string | null>(null);

    // FETCH GUESTS
    const loadGuests = async () => {
        try {
            const res = await fetch(`${BASE_URL}/api/guests/all`);
            const json = await res.json();
            if (json.success) setGuests(json.data);
        } catch (err) {
            console.error("Error loading guests:", err);
        }
        setLoading(false);
    };

    // FETCH SINGLE GUEST DETAILS
    const loadGuestDetails = async (guestId: string) => {
        try {
            const res = await fetch(`${BASE_URL}/api/guests/${guestId}`);
            const json = await res.json();
            if (json.success) setSelectedGuest(json.data);
        } catch (err) {
            console.error("Guest details error:", err);
        }
    };

    useEffect(() => {
        loadGuests();
    }, []);

    // SEARCH FILTER
    const filteredGuests = guests.filter((g) =>
        `${g.name} ${g.email} ${g.phone}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div id="guests" className="bg-white p-6 rounded-xl shadow mt-10">

            <h2 className="text-2xl font-bold text-[#8B3B0F] mb-6">
                Guest Management
            </h2>

            {/* Search */}
            <div className="flex items-center gap-2 mb-6 border px-3 py-2 rounded-lg w-full md:w-1/2">
                <FaSearch className="text-gray-500" />
                <input
                    className="w-full outline-none"
                    placeholder="Search guest by name, email or phone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* ========================= Desktop Table ========================= */}
            <div className="hidden md:block overflow-x-auto">
                <table className="w-full min-w-[900px]">
                    <thead>
                        <tr className="bg-[#8B3B0F] text-white">
                            <th className="p-3 text-left">Guest</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">Phone</th>
                            <th className="p-3 text-left">Total Bookings</th>
                            <th className="p-3 text-left">Last Visit</th>
                            <th className="p-3 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={6} className="text-center py-4 text-gray-500">
                                    Loading...
                                </td>
                            </tr>
                        ) : filteredGuests.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-4 text-gray-500">
                                    No guests found
                                </td>
                            </tr>
                        ) : (
                            filteredGuests.map((g) => (
                                <tr key={g.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-medium flex gap-2 items-center">
                                        <FaUser className="text-[#8B3B0F]" /> {g.name}
                                    </td>
                                    <td className="p-3">{g.email}</td>
                                    <td className="p-3">{g.phone}</td>
                                    <td className="p-3">{g.totalBookings}</td>
                                    <td className="p-3">{new Date(g.lastVisit).toLocaleString()}</td>
                                    <td className="p-3 text-center">
                                        <td className="p-3 text-center">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    console.log("VIEW CLICKED:", g.id);
                                                    loadGuestDetails(g.id);
                                                }}
                                                className="relative z-50 px-4 py-1 bg-[#8B3B0F] text-white rounded-md flex items-center gap-2"
                                            >
                                                <FaEye /> View
                                            </button>
                                        </td>

                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* ========================= Mobile Card View ========================= */}
            <div className="md:hidden space-y-4 mt-4">
                {filteredGuests.map((g) => (
                    <div
                        key={g.id}
                        className="p-4 border rounded-xl shadow bg-white"
                    >
                        <div className="flex justify-between">
                            <h3 className="font-semibold text-[#8B3B0F] flex items-center gap-2">
                                <FaUser /> {g.name}
                            </h3>

                            <button
                                className="text-xs bg-[#8B3B0F] text-white px-3 py-1 rounded-lg"
                                onClick={() =>
                                    setOpenCardId(openCardId === g.id ? null : g.id)
                                }
                            >
                                {openCardId === g.id ? "Hide" : "View"}
                            </button>
                        </div>

                        <p className="text-sm text-gray-700 flex items-center gap-2">
                            <FaEnvelope /> {g.email}
                        </p>
                        <p className="text-sm text-gray-700 flex items-center gap-2">
                            <FaPhone /> {g.phone}
                        </p>

                        {openCardId === g.id && (
                            <div className="mt-3 bg-orange-50 p-3 rounded-md">
                                <p><strong>Total Bookings:</strong> {g.totalBookings}</p>
                                <p>
                                    <strong>Last Visit:</strong>{" "}
                                    {new Date(g.lastVisit).toLocaleString()}
                                </p>

                                <button
                                    className="w-full bg-[#8B3B0F] text-white py-2 rounded-md mt-2"
                                    onClick={() => loadGuestDetails(g.id)}
                                >
                                    Full Details
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* ========================= Guest Details Modal ========================= */}
            {selectedGuest && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white w-full max-w-lg rounded-xl p-6 relative">

                        <button
                            onClick={() => setSelectedGuest(null)}
                            className="absolute right-3 top-3 text-xl"
                        >
                            ×
                        </button>

                        <h2 className="text-2xl font-bold text-[#8B3B0F] mb-4">
                            Guest Details
                        </h2>

                        <div className="space-y-2">
                            <p><strong>Name:</strong> {selectedGuest.guest.name}</p>
                            <p><strong>Email:</strong> {selectedGuest.guest.email}</p>
                            <p><strong>Phone:</strong> {selectedGuest.guest.phone}</p>
                            <p><strong>Total Bookings:</strong> {selectedGuest.guest.totalBookings}</p>
                            <p>
                                <strong>Last Visit:</strong>{" "}
                                {new Date(selectedGuest.guest.lastVisit).toLocaleString()}
                            </p>
                        </div>

                        <h3 className="text-lg font-semibold text-[#8B3B0F] mt-4 mb-2">
                            Booking History
                        </h3>

                        <div className="max-h-60 overflow-y-auto space-y-3">
                            {selectedGuest.bookings.map((b, i) => (
                                <div
                                    key={i}
                                    className="p-3 bg-orange-50 rounded-md border"
                                >
                                    <p className="font-medium">{b.room.title}</p>
                                    <p>Check-in: {b.checkIn}</p>
                                    <p>Check-out: {b.checkOut}</p>
                                    <p>Total: ₹{b.room.totalPrice || b.room.price}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}
