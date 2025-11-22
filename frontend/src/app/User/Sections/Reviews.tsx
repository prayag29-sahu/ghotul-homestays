/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/Sections/Reviews.tsx
"use client";
import React, { useEffect, useState } from "react";

export default function ReviewsSection({ user }: { user: any }) {
    const [reviews, setReviews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;
        setLoading(true);
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/reviews?email=${encodeURIComponent(user.email)}`)
            .then((r) => r.json())
            .then((j) => setReviews(j.data || []))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [user?.email]);

    if (loading) return <div>Loading reviews...</div>;

    return (
        <div className="space-y-4">
            {reviews.length === 0 && <div className="text-gray-500">No reviews</div>}
            {reviews.map((r) => (
                <div key={r._id} className="p-4 bg-white dark:bg-gray-800 rounded shadow">
                    <div className="flex justify-between items-center">
                        <div className="font-semibold">{r.propertyName}</div>
                        <div className="text-sm text-gray-500">{r.rating} ★</div>
                    </div>
                    <p className="text-sm mt-2 text-gray-600">{r.review}</p>
                    <div className="text-xs text-gray-400 mt-2">{new Date(r.createdAt || r.date || Date.now()).toLocaleString()}</div>
                </div>
            ))}
        </div>
    );
}
