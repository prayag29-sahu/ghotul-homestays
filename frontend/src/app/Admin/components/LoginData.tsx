// "use client";

// import { useEffect, useState } from "react";

// interface UserData {
//     id: string;
//     email: string;
//     username: string;
//     uid: string;
//     otp?: string;
//     otpExpires?: string;
//     verified: boolean;
//     createdAt: string;
// }

// export default function AdminUsersTable() {
//     const [pendingUsers, setPendingUsers] = useState<UserData[]>([]);
//     const [verifiedUsers, setVerifiedUsers] = useState<UserData[]>([]);
//     const [activeTab, setActiveTab] = useState<"pending" | "verified">("pending");
//     const [loading, setLoading] = useState(true);

//     // 🔄 Fetch function
//     const fetchData = async () => {
//         try {
//             const [pendingRes, verifiedRes] = await Promise.all([
//                 fetch("/api/email/pending"),
//                 fetch("/api/email/verified"),
//             ]);

//             const pendingJson = await pendingRes.json();
//             const verifiedJson = await verifiedRes.json();

//             setPendingUsers(pendingJson.data || []);
//             setVerifiedUsers(verifiedJson.data || []);
//             setLoading(false);
//         } catch (error) {
//             console.error("⚠ Error fetching dashboard data:", error);
//         }
//     };

//     // First load + auto-refresh every 10 sec
//     useEffect(() => {
//         fetchData();
//         const interval = setInterval(fetchData, 10000);
//         return () => clearInterval(interval);
//     }, []);

//     const rows = activeTab === "pending" ? pendingUsers : verifiedUsers;

//     return (
//         <div id="logins" className="w-full bg-white text-black shadow-lg rounded-xl p-5 sm:p-8">
//             {/* HEADER */}
//             <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
//                 <h2 className="text-xl sm:text-2xl font-bold text-[#8B3B0F]">
//                     {activeTab === "pending" ? "Pending User Verifications" : "Verified Users"}
//                 </h2>

//                 <div className="flex gap-2">
//                     <button
//                         onClick={() => setActiveTab("pending")}
//                         className={`px-4 py-2 rounded-lg border ${activeTab === "pending"
//                                 ? "bg-[#8B3B0F] text-white"
//                                 : "border-[#8B3B0F] text-[#8B3B0F]"
//                             }`}
//                     >
//                         Pending
//                     </button>

//                     <button
//                         onClick={() => setActiveTab("verified")}
//                         className={`px-4 py-2 rounded-lg border ${activeTab === "verified"
//                                 ? "bg-[#8B3B0F] text-white"
//                                 : "border-[#8B3B0F] text-[#8B3B0F]"
//                             }`}
//                     >
//                         Verified
//                     </button>
//                 </div>
//             </div>

//             {/* TABLE */}
//             <div className="overflow-x-auto">
//                 <table className="w-full min-w-[700px] border-collapse">
//                     <thead>
//                         <tr className="bg-[#8B3B0F] text-white text-sm">
//                             <th className="p-3 text-left">Username</th>
//                             <th className="p-3 text-left">Email</th>
//                             <th className="p-3 text-left">UID</th>
//                             {activeTab === "pending" && (
//                                 <>
//                                     <th className="p-3 text-left">OTP</th>
//                                     <th className="p-3 text-left">Expires</th>
//                                 </>
//                             )}
//                             <th className="p-3 text-left">Created At</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {loading ? (
//                             <tr>
//                                 <td
//                                     colSpan={6}
//                                     className="text-center py-5 text-gray-500 font-medium"
//                                 >
//                                     Loading...
//                                 </td>
//                             </tr>
//                         ) : rows.length === 0 ? (
//                             <tr>
//                                 <td
//                                     colSpan={6}
//                                     className="text-center py-5 text-gray-500 font-medium"
//                                 >
//                                     No records found.
//                                 </td>
//                             </tr>
//                         ) : (
//                             rows.map((user) => (
//                                 <tr
//                                     key={user.id}
//                                     className="border-b hover:bg-gray-50 transition"
//                                 >
//                                     <td className="p-3">{user.username}</td>
//                                     <td className="p-3">{user.email}</td>
//                                     <td className="p-3">{user.uid}</td>
//                                     {activeTab === "pending" && (
//                                         <>
//                                             <td className="p-3 font-semibold text-[#8B3B0F]">
//                                                 {user.otp}
//                                             </td>
//                                             <td className="p-3">
//                                                 {new Date(user.otpExpires || "").toLocaleString()}
//                                             </td>
//                                         </>
//                                     )}
//                                     <td className="p-3">
//                                         {new Date(user.createdAt).toLocaleString()}
//                                     </td>
//                                 </tr>
//                             ))
//                         )}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// }



"use client";

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";

interface UserData {
    id: string;
    email: string;
    username: string;
    uid: string;
    otp?: string;
    otpExpires?: string;
    verified: boolean;
    createdAt: string;
}

export default function AdminUsersTable() {
    const [pendingUsers, setPendingUsers] = useState<UserData[]>([]);
    const [verifiedUsers, setVerifiedUsers] = useState<UserData[]>([]);
    const [activeTab, setActiveTab] = useState<"pending" | "verified">("pending");
    const [loading, setLoading] = useState(true);

    // Mobile card toggle
    const [openCardId, setOpenCardId] = useState<string | null>(null);

    const rows = activeTab === "pending" ? pendingUsers : verifiedUsers;

    // Fetch Data
    const fetchData = async () => {
        try {
            const [pendingRes, verifiedRes] = await Promise.all([
                fetch("/api/email/pending"),
                fetch("/api/email/verified"),
            ]);

            const pendingJson = await pendingRes.json();
            const verifiedJson = await verifiedRes.json();

            setPendingUsers(pendingJson.data || []);
            setVerifiedUsers(verifiedJson.data || []);
            setLoading(false);
        } catch (error) {
            console.error("⚠ Error fetching dashboard data:", error);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div id="logins" className="w-full bg-white text-black shadow-lg rounded-xl p-6 sm:p-8">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#8B3B0F]">
                    {activeTab === "pending" ? "Pending User Verifications" : "Verified Users"}
                </h2>

                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab("pending")}
                        className={`px-4 py-2 rounded-lg border ${activeTab === "pending"
                                ? "bg-[#8B3B0F] text-white"
                                : "border-[#8B3B0F] text-[#8B3B0F]"
                            }`}
                    >
                        Pending
                    </button>

                    <button
                        onClick={() => setActiveTab("verified")}
                        className={`px-4 py-2 rounded-lg border ${activeTab === "verified"
                                ? "bg-[#8B3B0F] text-white"
                                : "border-[#8B3B0F] text-[#8B3B0F]"
                            }`}
                    >
                        Verified
                    </button>
                </div>
            </div>

            {/* ============================================
              🖥 DESKTOP VIEW (TABLE)
            ============================================= */}
            <div className="hidden sm:block overflow-x-auto">
                <table className="w-full min-w-[800px] border-collapse">
                    <thead>
                        <tr className="bg-[#8B3B0F] text-white text-sm">
                            <th className="p-3 text-left">Username</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">UID</th>
                            {activeTab === "pending" && (
                                <>
                                    <th className="p-3 text-left">OTP</th>
                                    <th className="p-3 text-left">Expires</th>
                                </>
                            )}
                            <th className="p-3 text-left">Created At</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={6} className="text-center py-5 text-gray-500">
                                    Loading...
                                </td>
                            </tr>
                        ) : rows.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-5 text-gray-500">
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            rows.map((user) => (
                                <tr key={user.id} className="border-b hover:bg-gray-50 transition">
                                    <td className="p-3">{user.username}</td>
                                    <td className="p-3">{user.email}</td>
                                    <td className="p-3">{user.uid}</td>

                                    {activeTab === "pending" && (
                                        <>
                                            <td className="p-3 text-[#8B3B0F] font-semibold">{user.otp}</td>
                                            <td className="p-3">
                                                {new Date(user.otpExpires || "").toLocaleString()}
                                            </td>
                                        </>
                                    )}

                                    <td className="p-3">
                                        {new Date(user.createdAt).toLocaleString()}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* ============================================
              📱 MOBILE VIEW (CARDS)
            ============================================= */}
            <div className="sm:hidden space-y-4 mt-4">
                {rows.length === 0 ? (
                    <p className="text-center text-gray-500">No records found</p>
                ) : (
                    rows.map((user) => (
                        <div
                            key={user.id}
                            className="bg-white rounded-xl shadow-md border border-[#8B3B0F]/20 p-4"
                        >
                            {/* Header Row */}
                            <div className="flex justify-between items-center mb-2">
                                <h2 className="text-[#8B3B0F] font-semibold text-lg">
                                    {user.username}
                                </h2>

                                <button
                                    onClick={() =>
                                        setOpenCardId(openCardId === user.id ? null : user.id)
                                    }
                                    className="text-xs px-3 py-1 bg-[#8B3B0F] text-white rounded-md"
                                >
                                    {openCardId === user.id ? "Hide" : "View"}
                                </button>
                            </div>

                            <p className="text-sm text-gray-700">📧 {user.email}</p>
                            <p className="text-sm text-gray-700">🆔 {user.uid}</p>

                            {/* Expandable Content */}
                            {openCardId === user.id && (
                                <div className="mt-3 bg-[#fffaf3] p-3 rounded-md text-sm space-y-2">
                                    {activeTab === "pending" && (
                                        <>
                                            <p><strong>OTP:</strong> {user.otp}</p>
                                            <p>
                                                <strong>Expires:</strong>{" "}
                                                {new Date(user.otpExpires || "").toLocaleString()}
                                            </p>
                                        </>
                                    )}

                                    <p>
                                        <strong>Created:</strong> {new Date(user.createdAt).toLocaleString()}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
