"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCircle, AlertCircle, Info, Calendar } from "lucide-react";

interface NotificationData {
    _id: string;
    title: string;
    message: string;
    type: "booking" | "payment" | "alert" | "info";
    createdAt: string;
    read: boolean;
}

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<NotificationData[]>([]);
    const [loading, setLoading] = useState(true);
    const [userId, setUserId] = useState<string | null>(null);

    // ⭐ Load actual userId from localStorage
    useEffect(() => {
        const id = localStorage.getItem("userId");
        setUserId(id);
    }, []);

    // ⭐ Fetch Notifications when userId available
    useEffect(() => {
        if (!userId) return; // Wait for userId

        async function fetchNotifications() {
            try {
                const res = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/user/notifications?userId=${userId}`
                );

                const json = await res.json();
                setNotifications(json.data || []);
            } catch (error) {
                console.error("Failed to fetch notifications:", error);
            }

            setLoading(false);
        }

        fetchNotifications();
    }, [userId]);

    // ⭐ Mark notification as read
    async function markAsRead(id: string) {
        try {
            await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/user/notifications/read/${id}`,
                { method: "PUT" }
            );

            // Update UI
            setNotifications((prev) =>
                prev.map((n) => (n._id === id ? { ...n, read: true } : n))
            );
        } catch (err) {
            console.error("Mark as read failed:", err);
        }
    }

    // USER LOADING
    if (!userId) return <p className="text-center">Loading user...</p>;

    // DATA LOADING
    if (loading) return <p className="text-center">Loading...</p>;

    return (
        <div className="max-w-3xl mx-auto">

            <h2 className="text-2xl font-semibold mb-5 text-gray-800 dark:text-gray-100">
                Notifications
            </h2>

            {notifications.length === 0 && (
                <p className="text-gray-500 text-center">No notifications found</p>
            )}

            <div className="space-y-4">
                {notifications.map((noti) => (
                    <div
                        key={noti._id}
                        className={`flex items-start gap-4 p-4 rounded-xl border shadow-sm transition 
                            bg-white dark:bg-gray-900 
                            ${!noti.read ? "border-blue-400" : "border-gray-200 dark:border-gray-700"}`}
                    >
                        {/* ICON */}
                        <div>
                            {noti.type === "booking" && <Calendar className="text-blue-600" />}
                            {noti.type === "payment" && (
                                <CheckCircle className="text-green-600" />
                            )}
                            {noti.type === "alert" && <AlertCircle className="text-red-600" />}
                            {noti.type === "info" && <Info className="text-yellow-600" />}
                        </div>

                        {/* CONTENT */}
                        <div className="flex-1">
                            <h4 className="font-semibold text-gray-800 dark:text-gray-100">
                                {noti.title}
                            </h4>

                            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                                {noti.message}
                            </p>

                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                {new Date(noti.createdAt).toLocaleString()}
                            </p>
                        </div>

                        {/* ACTION BUTTON */}
                        {!noti.read && (
                            <button
                                onClick={() => markAsRead(noti._id)}
                                className="text-xs px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Mark as Read
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}








// "use client";

// import { useEffect, useState } from "react";

// export default function NotificationsPage() {
//     const [list, setList] = useState<any[]>([]);
//     const [loading, setLoading] = useState(true);
//     const userId = "123";

//     useEffect(() => {
//         (async () => {
//             try {
//                 const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/notifications?userId=${userId}`);
//                 const json = await res.json();
//                 setList(json.data || []);
//             } catch (e) { console.error(e); }
//             setLoading(false);
//         })();
//     }, []);

//     if (loading) return <p>Loading...</p>;

//     return (
//         <div className="space-y-3">
//             {list.length === 0 && <p className="text-center text-gray-500">No notifications</p>}
//             {list.map(n => (
//                 <div key={n._id} className={`p-3 rounded-md border ${n.read ? "border-gray-200 dark:border-gray-700" : "border-blue-400"}`}>
//                     <div className="font-medium text-gray-800 dark:text-gray-100">{n.title}</div>
//                     <p className="text-sm text-gray-600 dark:text-gray-300">{n.message}</p>
//                     <div className="text-xs text-gray-500">{new Date(n.createdAt).toLocaleString()}</div>
//                 </div>
//             ))}
//         </div>
//     );
// }
