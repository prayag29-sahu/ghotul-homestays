// "use client";

// import { Star, Pencil, Trash2, Calendar } from "lucide-react";
// import Image from "next/image";

// interface ReviewCardProps {
//     id: string;
//     propertyName: string;
//     propertyImage?: string;
//     rating: number;
//     review: string;
//     date: string;
//     onEdit?: () => void;
//     onDelete?: () => void;
// }

// export default function ReviewCard({
//     id,
//     propertyName,
//     propertyImage,
//     rating,
//     review,
//     date,
//     onEdit,
//     onDelete,
// }: ReviewCardProps) {
//     return (
//         <div className="bg-white dark:bg-gray-900 shadow-sm border rounded-xl p-5 flex flex-col md:flex-row gap-5 hover:shadow-md transition">

//             {/* Left Image */}
//             <div className="w-full md:w-44 h-32 rounded-xl overflow-hidden">
//                 <Image
//                     src={propertyImage || "/default-room.jpg"}
//                     width={400}
//                     height={400}
//                     alt="Room"
//                     className="w-full h-full object-cover"
//                 />
//             </div>

//             {/* Content */}
//             <div className="flex-1 flex flex-col justify-between">
//                 <div>
//                     <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
//                         {propertyName}
//                     </h3>

//                     {/* Rating */}
//                     <div className="flex items-center mt-2">
//                         {[...Array(5)].map((_, i) => (
//                             <Star
//                                 key={i}
//                                 size={18}
//                                 className={`${i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-400"
//                                     }`}
//                             />
//                         ))}
//                     </div>

//                     {/* Review Text */}
//                     <p className="text-gray-600 dark:text-gray-300 mt-3 text-sm leading-relaxed">
//                         {review}
//                     </p>

//                     {/* Date */}
//                     <p className="text-xs mt-2 flex items-center gap-1 text-gray-500 dark:text-gray-400">
//                         <Calendar size={14} /> {date}
//                     </p>
//                 </div>

//                 {/* Buttons */}
//                 <div className="flex gap-4 mt-4">
//                     <button
//                         onClick={onEdit}
//                         className="flex items-center gap-1 text-blue-600 hover:underline text-sm"
//                     >
//                         <Pencil size={16} /> Edit
//                     </button>

//                     <button
//                         onClick={onDelete}
//                         className="flex items-center gap-1 text-red-600 hover:underline text-sm"
//                     >
//                         <Trash2 size={16} /> Delete
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// }














"use client";

import Image from "next/image";
import { Star, Pencil, Trash2, Calendar } from "lucide-react";

interface Props {
    id: string;
    propertyName: string;
    propertyImage?: string;
    rating: number;
    review: string;
    date: string;
    onEdit?: () => void;
    onDelete?: () => void;
}

export default function ReviewCard({ propertyName, propertyImage, rating, review, date, onEdit, onDelete }: Props) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 flex gap-4">
            <div className="w-36 h-24 rounded-md overflow-hidden">
                <Image src={propertyImage || "/default-room.jpg"} width={400} height={300} alt="prop" className="object-cover w-full h-full" />
            </div>

            <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{propertyName}</h3>

                <div className="flex items-center gap-1 mt-2">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`${i < rating ? "text-yellow-400" : "text-gray-300"}`} />)}
                </div>

                <p className="mt-3 text-gray-600 dark:text-gray-300">{review}</p>

                <div className="mt-3 flex items-center gap-3">
                    <div className="text-xs text-gray-500 dark:text-gray-400"><Calendar className="inline mr-1" />{date}</div>
                    <button className="text-sm text-blue-600" onClick={onEdit}><Pencil /> Edit</button>
                    <button className="text-sm text-red-600" onClick={onDelete}><Trash2 /> Delete</button>
                </div>
            </div>
        </div>
    );
}
