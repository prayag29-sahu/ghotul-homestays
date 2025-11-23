/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/Sections/Overview.tsx
"use client";
import React, { useEffect, useState } from "react";

interface OverviewData {
    upcomingBookings: number;
    completedBookings: number;
    totalAmountSpent: number;
    totalReviews: number;
}

export default function OverviewSection({ user }: { user: any }) {
    const [data, setData] = useState<OverviewData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;
        setLoading(true);
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/dashboard/overview?email=${encodeURIComponent(user.email)}`)
            .then((r) => r.json())
            .then((j) => setData(j.data || null))
            .catch((e) => console.error(e))
            .finally(() => setLoading(false));
    }, [user?.email]);

    if (loading) return <div>Loading overview...</div>;
    if (!data) return <div>No overview data</div>;

    return (
        // <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        //     <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
        //         <div className="text-sm text-gray-500">Upcoming Bookings</div>
        //         <div className="text-2xl font-semibold">{data.upcomingBookings}</div>
        //     </div>

        //     <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
        //         <div className="text-sm text-gray-500">Completed Stays</div>
        //         <div className="text-2xl font-semibold">{data.completedBookings}</div>
        //     </div>

        //     <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
        //         <div className="text-sm text-gray-500">Total Amount Spent</div>
        //         <div className="text-2xl font-semibold">₹ {data.totalAmountSpent}</div>
        //     </div>

        //     <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
        //         <div className="text-sm text-gray-500">Reviews Submitted</div>
        //         <div className="text-2xl font-semibold">{data.totalReviews}</div>
        //     </div>
        // </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

    <div className="p-4 bg-white rounded shadow border">
        <div className="text-sm text-gray-600">Upcoming Bookings</div>
        <div className="text-2xl font-semibold text-gray-800">
            {data.upcomingBookings}
        </div>
    </div>

    <div className="p-4 bg-white rounded shadow border">
        <div className="text-sm text-gray-600">Completed Stays</div>
        <div className="text-2xl font-semibold text-gray-800">
            {data.completedBookings}
        </div>
    </div>

    <div className="p-4 bg-white rounded shadow border">
        <div className="text-sm text-gray-600">Total Amount Spent</div>
        <div className="text-2xl font-semibold text-gray-800">
            ₹ {data.totalAmountSpent}
        </div>
    </div>

    {/* <div className="p-4 bg-white rounded shadow border">
        <div className="text-sm text-gray-600">Reviews Submitted</div>
        <div className="text-2xl font-semibold text-gray-800">
            {data.totalReviews}
        </div>
    </div> */}

</div>

    );
}
