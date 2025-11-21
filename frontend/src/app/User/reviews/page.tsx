"use client";

import { useEffect, useState } from "react";
import ReviewCard from "../components/ReviewCard";

interface ReviewData {
    _id: string;
    propertyName: string;
    propertyImage?: string;
    rating: number;
    review: string;
    date: string;
}

export default function ReviewsPage() {
    const [reviews, setReviews] = useState<ReviewData[]>([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);

    // ⭐ Load userId from localStorage
useEffect(() => {
    if (typeof window !== "undefined") {
        const id = localStorage.getItem("userId");
        setUserId(id);
        setLoading(false);
    }
}, []);

    // ⭐ Fetch reviews once userId arrives
    useEffect(() => {
        if (!userId) return;

        async function fetchReviews() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/user/reviews?userId=${userId}`
                );

                const json = await res.json();
                setReviews(json.data || []);
            } catch (err) {
                console.error("Review fetch error:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchReviews();
    }, [userId]);

    // if (!userId) return <p className="text-center pt-5">Loading user...</p>;
    if (loading) return <p className="text-center">Loading...</p>;

    return (
        <div className="grid gap-5">
            {reviews.length === 0 && (
                <p className="text-center text-gray-500">No reviews found</p>
            )}

            {reviews.map((r) => (
                <ReviewCard
                    key={r._id}
                    id={r._id}
                    propertyName={r.propertyName}
                    propertyImage={r.propertyImage}
                    rating={r.rating}
                    review={r.review}
                    date={r.date}
                    onEdit={() => console.log("Edit review", r._id)}
                    onDelete={() => console.log("Delete review", r._id)}
                />
            ))}
        </div>
    );
}
