// /* eslint-disable @typescript-eslint/no-explicit-any */
// // app/User/Sections/Notifications.tsx
// "use client";
// import React, { useEffect, useState } from "react";

// export default function NotificationsSection({ user }: { user: any }) {
//     const [notes, setNotes] = useState<any[]>([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         if (!user?.email) return;
//         setLoading(true);
//         fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/notifications?email=${encodeURIComponent(user.email)}`)
//             .then((r) => r.json())
//             .then((j) => setNotes(j.data || []))
//             .catch(console.error)
//             .finally(() => setLoading(false));
//     }, [user?.email]);

//     if (loading) return <div>Loading notifications...</div>;

//     return (
//         <div className="space-y-3">
//             {notes.length === 0 && <div className="text-gray-500">No notifications</div>}
//             {notes.map((n) => (
//                 <div key={n._id} className="p-3 bg-white dark:bg-gray-800 rounded shadow">
//                     <div className="font-medium">{n.title}</div>
//                     <div className="text-sm text-gray-600">{n.message}</div>
//                     <div className="text-xs text-gray-400 mt-2">{new Date(n.createdAt).toLocaleString()}</div>
//                 </div>
//             ))}
//         </div>
//     );
// }





/* eslint-disable @typescript-eslint/no-explicit-any */
// app/User/Sections/Notifications.tsx
"use client";

import React, { useEffect, useState } from "react";

export default function NotificationsSection({ user }: { user: any }) {
    const [notes, setNotes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.email) return;

        setLoading(true);

        fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/user/notifications?email=${encodeURIComponent(
                user.email
            )}`
        )
            .then((r) => r.json())
            .then((j) => setNotes(j.data || []))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [user?.email]);

    if (loading)
        return <div className="text-gray-600">Loading notifications...</div>;

    return (
        <div className="space-y-3">
            {notes.length === 0 && (
                <div className="text-gray-500">No notifications</div>
            )}

            {notes.map((n) => (
                <div
                    key={n._id}
                    className="p-4 bg-white rounded shadow border"
                >
                    <div className="font-semibold text-gray-800">
                        {n.title}
                    </div>

                    <div className="text-sm text-gray-600 mt-1">
                        {n.message}
                    </div>

                    <div className="text-xs text-gray-500 mt-2">
                        {new Date(n.createdAt).toLocaleString()}
                    </div>
                </div>
            ))}
        </div>
    );
}
