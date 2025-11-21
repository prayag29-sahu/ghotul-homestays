/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useEffect, useState } from "react";
// import BookingCard from "../../components/BookingCard";

// interface BookingData {
//     _id: string;
//     room: {
//         title: string;
//         price: number;
//     };
//     thumbnail?: string;
//     checkIn: string;
//     checkOut: string;
//     status: string;
// }

// export default function UpcomingBookings() {
//     const [bookings, setBookings] = useState<BookingData[]>([]);
//     const [loading, setLoading] = useState(true);

//     const userId = "123"; // replace with real auth user id

//     useEffect(() => {
//         async function fetchBookings() {
//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/user/bookings/upcoming?userId=${userId}`
//             );
//             const json = await res.json();
//             setBookings(json.data);
//             setLoading(false);
//         }

//         fetchBookings();
//     }, []);

//     if (loading) return <p className="text-center">Loading...</p>;

//     return (
//         <div className="grid gap-5">
//             {bookings.length === 0 && (
//                 <p className="text-center text-gray-500">No upcoming bookings</p>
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

export default function Upcoming() {
    const [list, setList] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const userId = "123";

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/bookings/upcoming?userId=${userId}`);
                const json = await res.json();
                setList(json.data || []);
            } catch (e) { console.error(e); }
            setLoading(false);
        })();
    }, []);

    if (loading) return <p>Loading...</p>;

    return (
        <div className="space-y-4">
            {list.length === 0 && <p className="text-center text-gray-500">No upcoming bookings</p>}
            {list.map(b => <BookingCard key={b._id} id={b._id} roomTitle={b.room?.title || "Room"} roomImg={b.thumbnail} checkIn={b.checkIn} checkOut={b.checkOut} price={b.room?.price || 0} status={b.status} />)}
        </div>
    );
}
