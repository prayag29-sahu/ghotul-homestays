"use client";

import { useEffect, useState } from "react";
import OverviewCard from "../components/OverviewCard";
import { CalendarCheck, Home, Wallet, Star } from "lucide-react";

interface OverviewData {
    upcomingBookings: number;
    completedBookings: number;
    totalAmountSpent: number;
    totalReviews: number;
}

export default function OverviewPage() {
    const [data, setData] = useState<OverviewData | null>(null);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);

    // ⭐ Load actual userId from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
        const id = localStorage.getItem("userId");
        setUserId(id);
        setLoading(false);
    }
}, []);

    // ⭐ Fetch Overview once userId exists
    useEffect(() => {
        if (!userId) return; // Wait until userId is loaded

        async function fetchOverview() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/user/dashboard/overview?userId=${userId}`
                );

                const json = await res.json();
                setData(json.data);
            } catch (error) {
                console.log("Overview fetch error:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchOverview();
    }, [userId]);

    // USER ID STILL LOADING
    if (loading) {
        return (
            <div className="text-center text-gray-500">
                Loading user...
            </div>
        );
    }

    // DATA LOADING
    if (loading || !data) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                {[1, 2, 3, 4].map((i) => (
                    <div
                        key={i}
                        className="bg-gray-200 dark:bg-gray-700 animate-pulse h-28 rounded-xl"
                    ></div>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

            <OverviewCard
                title="Upcoming Bookings"
                value={data.upcomingBookings}
                icon={CalendarCheck}
                color="blue"
            />

            <OverviewCard
                title="Completed Stays"
                value={data.completedBookings}
                icon={Home}
                color="green"
            />

            <OverviewCard
                title="Total Amount Spent"
                value={`₹ ${data.totalAmountSpent}`}
                icon={Wallet}
                color="purple"
            />

            <OverviewCard
                title="Reviews Submitted"
                value={data.totalReviews}
                icon={Star}
                color="yellow"
            />
        </div>
    );
}










// "use client";

// import { useEffect, useState } from "react";
// import OverviewCard from "../components/OverviewCard";
// import { Calendar, Home, Wallet, Star } from "lucide-react";

// interface Data { upcomingBookings: number; completedBookings: number; totalAmountSpent: number; totalReviews: number; }

// export default function OverviewPage() {
//     const [data, setData] = useState<Data | null>(null);
//     const [loading, setLoading] = useState(true);
//     const userId = "123";

//     useEffect(() => {
//         async function load() {
//             try {
//                 const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/dashboard/overview?userId=${userId}`);
//                 const json = await res.json();
//                 setData(json.data);
//             } catch (e) { console.error(e); }
//             setLoading(false);
//         }
//         load();
//     }, []);

//     if (loading) return <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-xl" />)}</div>;

//     return (
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
//             <OverviewCard title="Upcoming Bookings" value={data?.upcomingBookings ?? 0} icon={Calendar} color="blue" />
//             <OverviewCard title="Completed Stays" value={data?.completedBookings ?? 0} icon={Home} color="green" />
//             <OverviewCard title="Total Amount Spent" value={`₹ ${data?.totalAmountSpent ?? 0}`} icon={Wallet} color="purple" />
//             <OverviewCard title="Reviews Submitted" value={data?.totalReviews ?? 0} icon={Star} color="yellow" />
//         </div>
//     );
// }
