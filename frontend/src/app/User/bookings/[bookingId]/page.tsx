/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useEffect, useState } from "react";
// import Image from "next/image";
// import { Calendar, User, Wallet, Phone, Mail } from "lucide-react";

// interface BookingDetails {
//     _id: string;
//     firstName: string;
//     lastName: string;
//     email: string;
//     phone: string;
//     room: {
//         title: string;
//         price: number;
//         totalPrice: number;
//     };
//     status: string;
//     checkIn: string;
//     checkOut: string;
//     bookingDate: string;
//     payment: {
//         orderId?: string;
//         paymentId?: string;
//         status?: string;
//     };
// }

// export default function BookingDetailsPage({ params }: any) {
//     const { bookingId } = params;

//     const [booking, setBooking] = useState<BookingDetails | null>(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         async function fetchBooking() {
//             const res = await fetch(
//                 `${process.env.NEXT_PUBLIC_API_URL}/api/user/bookings/${bookingId}`
//             );
//             const json = await res.json();
//             setBooking(json.data);
//             setLoading(false);
//         }
//         fetchBooking();
//     }, [bookingId]);

//     if (loading || !booking) return <p>Loading...</p>;

//     return (
//         <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 p-6 shadow-sm border rounded-xl">

//             {/* Title */}
//             <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
//                 Booking Details
//             </h2>

//             {/* Booking Status */}
//             <div className="mb-4">
//                 <span
//                     className={`px-3 py-1 text-sm rounded-full ${booking.status === "confirmed"
//                             ? "bg-green-100 text-green-700"
//                             : booking.status === "completed"
//                                 ? "bg-blue-100 text-blue-700"
//                                 : "bg-red-100 text-red-700"
//                         }`}
//                 >
//                     {booking.status}
//                 </span>
//             </div>

//             {/* Room Section */}
//             <div className="w-full h-52 rounded-xl overflow-hidden mb-5">
//                 <Image
//                     src="/default-room.jpg"
//                     width={900}
//                     height={600}
//                     alt="Room"
//                     className="w-full h-full object-cover"
//                 />
//             </div>

//             <h3 className="text-xl font-semibold mb-3">{booking.room.title}</h3>

//             {/* Dates */}
//             <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300 mb-4">
//                 <Calendar size={18} />
//                 <span>
//                     {booking.checkIn} → {booking.checkOut}
//                 </span>
//             </div>

//             {/* Guest Info */}
//             <div className="border-b pb-4 mb-4">
//                 <h4 className="text-lg font-semibold mb-2">Guest Information</h4>
//                 <p className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
//                     <User size={17} /> {booking.firstName} {booking.lastName}
//                 </p>
//                 <p className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
//                     <Mail size={17} /> {booking.email}
//                 </p>
//                 <p className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
//                     <Phone size={17} /> {booking.phone}
//                 </p>
//             </div>

//             {/* Payment Info */}
//             <div className="border-b pb-4 mb-4">
//                 <h4 className="text-lg font-semibold mb-2">Payment Details</h4>
//                 <p className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
//                     <Wallet size={17} /> Amount: ₹ {booking.room.totalPrice}
//                 </p>

//                 <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
//                     Order ID: {booking.payment?.orderId || "N/A"}
//                 </p>
//                 <p className="text-sm text-gray-600 dark:text-gray-400">
//                     Payment ID: {booking.payment?.paymentId || "N/A"}
//                 </p>
//                 <p className="text-sm text-gray-600 dark:text-gray-400">
//                     Payment Status: {booking.payment?.status || "pending"}
//                 </p>
//             </div>

//             {/* Download + Contact */}
//             <div className="flex gap-4 mt-6">
//                 <button className="px-6 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
//                     Download Invoice
//                 </button>

//                 <button className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-xl shadow hover:bg-gray-300 dark:hover:bg-gray-600">
//                     Contact Support
//                 </button>
//             </div>
//         </div>
//     );
// }










"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function BookingDetails({ params }: any) {
    const bookingId = params?.bookingId;
    const [booking, setBooking] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        if (!bookingId) return;
        (async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/bookings/${bookingId}`);
                const json = await res.json();
                if (!json.success) { router.push("/user/bookings/upcoming"); return; }
                setBooking(json.data);
            } catch (e) { console.error(e); }
            setLoading(false);
        })();
    }, [bookingId]);

    if (loading) return <p>Loading...</p>;
    if (!booking) return <p>Booking not found</p>;

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-3">{booking.room?.title}</h2>

            <div className="w-full h-64 rounded-md overflow-hidden mb-4">
                <Image src={booking.room?.thumbnail || "/default-room.jpg"} width={1200} height={600} alt="room" className="object-cover w-full h-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h4 className="font-semibold">Guest</h4>
                    <p>{booking.firstName} {booking.lastName}</p>
                    <p>{booking.email}</p>
                    <p>{booking.phone}</p>
                </div>

                <div>
                    <h4 className="font-semibold">Dates</h4>
                    <p>{booking.checkIn} → {booking.checkOut}</p>
                    <p>Booking Date: {booking.bookingDate}</p>
                </div>
            </div>

            <div className="mt-6 border-t pt-4">
                <h4 className="font-semibold mb-2">Payment</h4>
                <p>Amount: ₹ {booking.room?.totalPrice}</p>
                <p>Order ID: {booking.payment?.orderId || "N/A"}</p>
                <p>Payment ID: {booking.payment?.paymentId || "N/A"}</p>
                <p>Status: {booking.payment?.status || booking.status}</p>
            </div>
        </div>
    );
}
