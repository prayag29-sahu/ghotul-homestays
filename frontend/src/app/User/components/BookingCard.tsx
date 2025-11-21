// "use client";

// import { Calendar, ArrowRight, MapPin } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// interface BookingCardProps {
//     id: string;
//     roomTitle: string;
//     roomImg?: string;
//     checkIn: string;
//     checkOut: string;
//     price: number;
//     status: string;
// }

// export default function BookingCard({
//     id,
//     roomTitle,
//     roomImg,
//     checkIn,
//     checkOut,
//     price,
//     status,
// }: BookingCardProps) {
//     return (
//         <div className="bg-white dark:bg-gray-900 shadow-sm border rounded-xl p-4 flex flex-col md:flex-row gap-5 hover:shadow-md transition">
//             {/* Room Image */}
//             <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden">
//                 <Image
//                     src={roomImg || "/default-room.jpg"}
//                     alt="Room"
//                     width={400}
//                     height={400}
//                     className="w-full h-full object-cover"
//                 />
//             </div>

//             {/* Content */}
//             <div className="flex flex-col justify-between flex-1">
//                 <div>
//                     <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
//                         {roomTitle}
//                     </h3>

//                     <div className="flex items-center gap-3 mt-2 text-gray-600 dark:text-gray-300 text-sm">
//                         <Calendar size={16} />
//                         <span>
//                             {checkIn} → {checkOut}
//                         </span>
//                     </div>

//                     <div className="mt-2 text-sm flex items-center gap-2 text-gray-500">
//                         <MapPin size={16} />
//                         <span>Ghotul Homestays</span>
//                     </div>
//                 </div>

//                 {/* Footer */}
//                 <div className="flex items-center justify-between mt-4">
//                     <div className="font-semibold text-blue-600 dark:text-blue-400 text-lg">
//                         ₹ {price}
//                     </div>

//                     <Link
//                         href={`/user/dashboard/bookings/${id}`}
//                         className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
//                     >
//                         View Details <ArrowRight size={16} />
//                     </Link>
//                 </div>
//             </div>

//             {/* Status Badge */}
//             <div className="absolute top-3 right-5">
//                 <span
//                     className={`px-3 py-1 text-xs rounded-full font-medium ${status === "confirmed"
//                             ? "bg-green-100 text-green-700"
//                             : status === "completed"
//                                 ? "bg-blue-100 text-blue-700"
//                                 : "bg-red-100 text-red-700"
//                         }`}
//                 >
//                     {status}
//                 </span>
//             </div>
//         </div>
//     );
// }






"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

interface Props {
    id: string;
    roomTitle: string;
    roomImg?: string;
    checkIn: string;
    checkOut: string;
    price: number;
    status: string;
}

export default function BookingCard({ id, roomTitle, roomImg, checkIn, checkOut, price, status }: Props) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 flex gap-4 relative">
            <div className="w-36 h-24 rounded-md overflow-hidden">
                <Image src={roomImg || "/default-room.jpg"} width={400} height={400} alt="room" className="object-cover w-full h-full" />
            </div>

            <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{roomTitle}</h3>
                <div className="text-sm text-gray-600 dark:text-gray-300 mt-2 flex items-center gap-2">
                    <Calendar /> <span>{checkIn} → {checkOut}</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                    <div className="text-lg font-semibold text-blue-600">₹ {price}</div>
                    <Link href={`/user/bookings/${id}`} className="flex items-center gap-2 text-sm text-blue-600">
                        View Details <ArrowRight />
                    </Link>
                </div>
            </div>

            <div className="absolute top-3 right-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${status === "confirmed" ? "bg-green-100 text-green-700" :
                        status === "completed" ? "bg-blue-100 text-blue-700" :
                            "bg-red-100 text-red-700"}`}>
                    {status}
                </span>
            </div>
        </div>
    );
}
