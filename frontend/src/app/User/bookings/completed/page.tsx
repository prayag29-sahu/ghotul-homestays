/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useEffect, useState } from "react";
// import BookingCard from "../../components/BookingCard";

// interface BookingData {
//     _id: string;
//     room: { title: string; price: number };
//     thumbnail?: string;
//     checkIn: string;
//     checkOut: string;
//     status: string;
// }

// export default function CompletedBookings() {
//     const [bookings, setBookings] = useState<BookingData[]>([]);
//     const [loading, setLoading] = useState(true);

//     const userId = "123";

//     useEffect(() => {
//         async function fetchData() {
//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/user/bookings/completed?userId=${userId}`
//             );
//             const json = await res.json();
//             setBookings(json.data);
//             setLoading(false);
//         }
//         fetchData();
//     }, []);

//     if (loading) return <p>Loading...</p>;

//     return (
//         <div className="grid gap-5">
//             {bookings.length === 0 && (
//                 <p className="text-gray-500 text-center">No completed bookings</p>
//             )}

//             {bookings.map((b) => (
//                 <BookingCard
//                     key={b._id}
//                     id={b._id}
//                     roomTitle={b.room.title}
//                     roomImg={b.thumbnail}
//                     checkIn={b.checkIn}
//                     checkOut={b.checkOut}
//                     price={b.room.price}
//                     status={b.status}
//                 />
//             ))}
//         </div>
//     );
// }

"use client";

import { useEffect, useState } from "react";
import BookingCard from "../../components/BookingCard";

export default function Completed() {
    const [list, setList] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [userId, setUserId] = useState<string | null>(null);

    // ⭐ 1. Load real userId from localStorage
    useEffect(() => {
        const id = localStorage.getItem("userId");
        setUserId(id);
    }, []);

    // ⭐ 2. Fetch completed bookings when userId is available
    useEffect(() => {
        if (!userId) return; // wait until userId is loaded

        (async () => {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/user/bookings/completed?userId=${userId}`
                );

                const json = await res.json();
                setList(json.data || []);
            } catch (e) {
                console.error("Error fetching completed bookings:", e);
            }

            setLoading(false);
        })();
    }, [userId]);

    // 🕒 User ID not loaded yet
    if (!userId) return <p>Loading user...</p>;

    // 🕒 Bookings still loading
    if (loading) return <p>Loading...</p>;

    return (
        <div className="space-y-4">
            {list.length === 0 && (
                <p className="text-center text-gray-500">No completed bookings</p>
            )}

            {list.map((b) => (
                <BookingCard
                    key={b._id}
                    id={b._id}
                    roomTitle={b.room?.title || "Room"}
                    roomImg={b.thumbnail}
                    checkIn={b.checkIn}
                    checkOut={b.checkOut}
                    price={b.room?.price || 0}
                    status={b.status}
                />
            ))}
        </div>
    );
}
