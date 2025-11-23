/* eslint-disable @typescript-eslint/no-explicit-any */
// // app/User/Sections/Reviews.tsx
// "use client";
// import React, { useEffect, useState } from "react";

// export default function ReviewsSection({ user }: { user: any }) {
//     const [reviews, setReviews] = useState<any[]>([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         if (!user?.email) return;
//         setLoading(true);
//         fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/reviews?email=${encodeURIComponent(user.email)}`)
//             .then((r) => r.json())
//             .then((j) => setReviews(j.data || []))
//             .catch(console.error)
//             .finally(() => setLoading(false));
//     }, [user?.email]);

//     if (loading) return <div>Loading reviews...</div>;

//     return (
//         // <div className="space-y-4">
//         //     {reviews.length === 0 && <div className="text-gray-500">No reviews</div>}
//         //     {reviews.map((r) => (
//         //         <div key={r._id} className="p-4 bg-white dark:bg-gray-800 rounded shadow">
//         //             <div className="flex justify-between items-center">
//         //                 <div className="font-semibold">{r.propertyName}</div>
//         //                 <div className="text-sm text-gray-500">{r.rating} ★</div>
//         //             </div>
//         //             <p className="text-sm mt-2 text-gray-600">{r.review}</p>
//         //             <div className="text-xs text-gray-400 mt-2">{new Date(r.createdAt || r.date || Date.now()).toLocaleString()}</div>
//         //         </div>
//         //     ))}
//         // </div>
//         <div className="space-y-4">
//             {reviews.length === 0 && (
//                 <div className="text-gray-500 text-sm text-center">No reviews</div>
//             )}

//             {reviews.map((r) => (
//                 <div
//                     key={r._id}
//                     className="p-4 bg-white rounded-lg shadow border hover:shadow-md transition-all"
//                 >
//                     {/* Header */}
//                     <div className="flex justify-between items-center flex-wrap gap-2">
//                         <div className="font-semibold text-gray-800">
//                             {r.propertyName || "Property"}
//                         </div>

//                         <div className="text-sm text-yellow-600 font-semibold">
//                             ⭐ {r.rating}
//                         </div>
//                     </div>

//                     {/* Review Text */}
//                     <p className="text-sm mt-2 text-gray-600 leading-relaxed">
//                         {r.review}
//                     </p>

//                     {/* Date */}
//                     <div className="text-xs text-gray-500 mt-3">
//                         {new Date(r.createdAt || r.date || Date.now()).toLocaleString()}
//                     </div>
//                 </div>
//             ))}
//         </div>

//     );
// }













"use client";
import React, { useEffect, useState } from "react";

export default function ReviewsSection({ user }: { user: any }) {
    const [reviews, setReviews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/reviews/user?email=${user.email}`)
            .then(r => r.json())
            .then(j => setReviews(j.data || []))
            .finally(() => setLoading(false));
    }, [user?.email]);

    if (loading) return <div className="py-10 text-center">Loading reviews...</div>;

    if (reviews.length === 0)
        return <div className="text-center text-gray-500 py-10">No reviews yet</div>;

    return (
        <div className="space-y-4">
            {reviews.map(r => (
                <div
                    key={r._id}
                    className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition"
                >
                    <div className="flex justify-between flex-wrap">
                        <div className="font-semibold text-gray-800">{r.propertyName}</div>
                        <div className="text-yellow-600 font-bold">⭐ {r.rating}</div>
                    </div>

                    <p className="text-gray-600 mt-2">{r.review}</p>

                    <div className="text-xs text-gray-500 mt-3">
                        {new Date(r.createdAt).toLocaleString()}
                    </div>
                </div>
            ))}
        </div>
    );
}
