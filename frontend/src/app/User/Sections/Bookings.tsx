// /* eslint-disable @next/next/no-img-element */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// // app/User/Sections/Bookings.tsx
// "use client";
// import React, { useEffect, useState } from "react";

// function BookingCard({ b }: any) {
//     return (
//         <div className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded shadow items-center">
//             <img src={b.room?.image || "/default-room.jpg"} className="w-28 h-20 object-cover rounded" alt="room" />
//             <div className="flex-1">
//                 <div className="font-semibold">{b.room?.title || "Room"}</div>
//                 <div className="text-sm text-gray-500">Check-in: {b.checkIn} • Check-out: {b.checkOut}</div>
//                 <div className="text-sm text-gray-700 mt-1">₹ {b.room?.totalPrice || b.room?.price || 0}</div>
//             </div>
//             <div>
//                 <div className={`px-3 py-1 rounded ${b.status === "cancelled" ? "bg-red-100 text-red-600" : b.status === "completed" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
//                     {b.status || "upcoming"}
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default function BookingsSection({ user }: { user: any }) {
//     const [tab, setTab] = useState<"upcoming" | "completed" | "cancelled">("upcoming");
//     const [list, setList] = useState<any[]>([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         if (!user?.email) return;
//         setLoading(true);
//         fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/bookings/${tab}?email=${encodeURIComponent(user.email)}`)
//             .then((r) => r.json())
//             .then((j) => setList(j.data || []))
//             .catch(console.error)
//             .finally(() => setLoading(false));
//     }, [user?.email, tab]);

//     return (
//         <div>
//             <div className="flex gap-2 mb-4">
//                 <button onClick={() => setTab("upcoming")} className={`px-3 py-1 rounded ${tab === "upcoming" ? "bg-blue-600 text-white" : "bg-white dark:bg-gray-800"}`}>Upcoming</button>
//                 <button onClick={() => setTab("completed")} className={`px-3 py-1 rounded ${tab === "completed" ? "bg-blue-600 text-white" : "bg-white dark:bg-gray-800"}`}>Completed</button>
//                 <button onClick={() => setTab("cancelled")} className={`px-3 py-1 rounded ${tab === "cancelled" ? "bg-blue-600 text-white" : "bg-white dark:bg-gray-800"}`}>Cancelled</button>
//             </div>

//             {loading ? <div>Loading bookings...</div> : (
//                 <div className="space-y-4">
//                     {list.length === 0 && <div className="text-gray-500">No bookings</div>}
//                     {list.map((b) => <BookingCard key={b._id} b={b} />)}
//                 </div>
//             )}
//         </div>
//     );
// }








/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/Sections/Bookings.tsx
"use client";

import React, { useEffect, useState } from "react";

// -------------------------------
// SINGLE BOOKING CARD (LIGHT MODE)
// -------------------------------
function BookingCard({ b }: any) {
    console.log("Thumbnail coming →", b.room?.thumbnail);
    const thumb = b.room?.thumbnail;

    const imageUrl =
        thumb?.startsWith("http")
            ? thumb
            : thumb
                ? `${process.env.NEXT_PUBLIC_API_URL}/${thumb.replace(/^\/+/, "")}`
                : "/default-room.jpg";


    return (
        <div className="flex gap-4 p-4 bg-white rounded shadow items-center border">
            <img
                 src={imageUrl}
                className="w-28 h-20 object-cover rounded"
                alt="room"
            />

            <div className="flex-1">
                <div className="font-semibold text-gray-800">
                    {b.room?.title || "Room"}
                </div>

                <div className="text-sm text-gray-600">
                    Check-in: {b.checkIn} • Check-out: {b.checkOut}
                </div>

                <div className="text-sm text-gray-800 mt-1">
                    ₹ {b.room?.totalPrice || b.room?.price || 0}
                </div>
            </div>

            <div>
                <div
                    className={`px-3 py-1 rounded text-sm font-medium ${b.status === "cancelled"
                        ? "bg-red-100 text-red-600"
                        : b.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                >
                    {b.status || "upcoming"}
                </div>
            </div>
        </div>
    );
}

// -------------------------------
// BOOKING SECTION (LIGHT MODE)
// -------------------------------
export default function BookingsSection({ user }: { user: any }) {
    const [tab, setTab] = useState<"upcoming" | "completed" | "cancelled">(
        "upcoming"
    );
    const [list, setList] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;

        setLoading(true);

        fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/user/bookings/${tab}?email=${encodeURIComponent(
                user.email
            )}`
        )
            .then((r) => r.json())
            .then((j) => setList(j.data || []))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [user?.email, tab]);

    return (
        <div>
            {/* TABS */}
            <div className="flex gap-2 mb-4">
                <button
                    onClick={() => setTab("upcoming")}
                    className={`px-3 py-1 rounded border ${tab === "upcoming"
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700"
                        }`}
                >
                    Upcoming
                </button>

                <button
                    onClick={() => setTab("completed")}
                    className={`px-3 py-1 rounded border ${tab === "completed"
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700"
                        }`}
                >
                    Completed
                </button>

                <button
                    onClick={() => setTab("cancelled")}
                    className={`px-3 py-1 rounded border ${tab === "cancelled"
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700"
                        }`}
                >
                    Cancelled
                </button>
            </div>

            {/* LIST */}
            {loading ? (
                <div className="text-gray-600">Loading bookings...</div>
            ) : (
                <div className="space-y-4">
                    {list.length === 0 && (
                        <div className="text-gray-500">No bookings</div>
                    )}

                    {list.map((b) => (
                        <BookingCard key={b._id} b={b} />
                    ))}
                </div>
            )}
        </div>
    );
}
