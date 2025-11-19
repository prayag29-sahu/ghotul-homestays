// "use client";

// import { useEffect, useState } from "react";
// import { FaPhone, FaEnvelope, FaClock, FaUser, FaEye } from "react-icons/fa";

// const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// interface Enquiry {
//     id: string;
//     name: string;
//     email: string;
//     phone: string;
//     message: string;
//     createdAt: string;
// }

// export default function MarketingEnquiryDashboard() {

//     const [queries, setQueries] = useState<Enquiry[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [openCardId, setOpenCardId] = useState<string | null>(null);
//     const [selected, setSelected] = useState<Enquiry | null>(null);

//     const fetchQueries = async () => {
//         try {
//             const res = await fetch(`${BASE_URL}/api/landingQuery/getAllQueries`);
//             const json = await res.json();

//             if (json?.data) {
//                 setQueries(json.data);
//             }
//         } catch (err) {
//             console.error("Error loading enquiries:", err);
//         }
//         setLoading(false);
//     };

//     useEffect(() => {
//         fetchQueries();
//         const interval = setInterval(fetchQueries, 15000);
//         return () => clearInterval(interval);
//     }, []);

//     return (
//         <div id="marketing" className="bg-white shadow rounded-xl p-6 mt-10">

//             {/* Header */}
//             <h2 className="text-2xl font-bold text-[#8B3B0F] mb-6">
//                 Marketing Enquiries
//             </h2>

//             {/* Desktop Table */}
//             <div className="hidden sm:block overflow-x-auto">
//                 <table className="w-full min-w-[900px] border-collapse">
//                     <thead>
//                         <tr className="bg-[#8B3B0F] text-white text-sm">
//                             <th className="p-3 text-left">Name</th>
//                             <th className="p-3 text-left">Email</th>
//                             <th className="p-3 text-left">Phone</th>
//                             <th className="p-3 text-left">Message</th>
//                             <th className="p-3 text-left">Created</th>
//                             <th className="p-3 text-center">Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {loading ? (
//                             <tr>
//                                 <td colSpan={6} className="text-center py-5 text-gray-500">
//                                     Loading...
//                                 </td>
//                             </tr>
//                         ) : queries.length === 0 ? (
//                             <tr>
//                                 <td colSpan={6} className="text-center py-5 text-gray-500">
//                                     No enquiries found
//                                 </td>
//                             </tr>
//                         ) : (
//                             queries.map((q) => (
//                                 <tr key={q.id} className="border-b hover:bg-gray-50">
//                                     <td className="p-3 font-medium flex items-center gap-2">
//                                         <FaUser className="text-[#8B3B0F]" />
//                                         {q.name}
//                                     </td>
//                                     <td className="p-3">{q.email}</td>
//                                     <td className="p-3">{q.phone}</td>
//                                     <td className="p-3 truncate max-w-[250px]">{q.message}</td>
//                                     <td className="p-3">{new Date(q.createdAt).toLocaleString()}</td>

//                                     <td className="p-3 text-center">
//                                         <button
//                                             onClick={() => setSelected(q)}
//                                             className="px-4 py-1 bg-[#8B3B0F] text-white rounded-md flex items-center gap-2 mx-auto"
//                                         >
//                                             <FaEye /> View
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))
//                         )}
//                     </tbody>
//                 </table>
//             </div>

//             {/* Mobile Card View */}
//             <div className="sm:hidden space-y-4 mt-4">
//                 {queries.map((q) => (
//                     <div
//                         key={q.id}
//                         className="bg-white rounded-xl shadow-md border border-[#8B3B0F]/20 p-4"
//                     >
//                         <div className="flex justify-between items-center mb-2">
//                             <h3 className="text-[#8B3B0F] font-semibold text-lg flex items-center gap-2">
//                                 <FaUser /> {q.name}
//                             </h3>

//                             <button
//                                 onClick={() =>
//                                     setOpenCardId(openCardId === q.id ? null : q.id)
//                                 }
//                                 className="px-3 py-1 text-xs bg-[#8B3B0F] text-white rounded-lg"
//                             >
//                                 {openCardId === q.id ? "Hide" : "View"}
//                             </button>
//                         </div>

//                         <p className="text-sm text-gray-700 flex items-center gap-2">
//                             <FaEnvelope /> {q.email}
//                         </p>
//                         <p className="text-sm text-gray-700 flex items-center gap-2">
//                             <FaPhone /> {q.phone}
//                         </p>

//                         {openCardId === q.id && (
//                             <div className="mt-3 bg-[#fff4e6] p-3 rounded-md text-sm space-y-2">
//                                 <p><strong>Message:</strong> {q.message}</p>

//                                 <p className="flex items-center gap-2">
//                                     <FaClock />
//                                     {new Date(q.createdAt).toLocaleString()}
//                                 </p>

//                                 <button
//                                     onClick={() => setSelected(q)}
//                                     className="w-full bg-[#8B3B0F] text-white py-2 rounded-md mt-2"
//                                 >
//                                     Full Details
//                                 </button>
//                             </div>
//                         )}
//                     </div>
//                 ))}
//             </div>

//             {/* Details Modal */}
//             {selected && (
//                 <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
//                     <div className="bg-white max-w-lg w-full rounded-xl p-6 relative">

//                         <button
//                             onClick={() => setSelected(null)}
//                             className="absolute top-3 right-3 text-gray-700 text-xl"
//                         >
//                             ×
//                         </button>

//                         <h2 className="text-2xl font-bold text-[#8B3B0F] mb-4">
//                             Enquiry Details
//                         </h2>

//                         <div className="space-y-3 text-sm">
//                             <p><strong>Name:</strong> {selected.name}</p>
//                             <p><strong>Email:</strong> {selected.email}</p>
//                             <p><strong>Phone:</strong> {selected.phone}</p>
//                             <p><strong>Message:</strong> {selected.message}</p>
//                             <p>
//                                 <strong>Date:</strong>{" "}
//                                 {new Date(selected.createdAt).toLocaleString()}
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }







"use client";

import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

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

    const [openCardId, setOpenCardId] = useState<string | null>(null);

    const rows = activeTab === "pending" ? pendingUsers : verifiedUsers;

    /* ==========================================================
        FETCH USERS (Correct BASE_URL + Same Pattern You Wanted)
    =========================================================== */
    const fetchData = async () => {
        try {
            const [pendingRes, verifiedRes] = await Promise.all([
                fetch(`${BASE_URL}/api/email/pending`),
                fetch(`${BASE_URL}/api/email/verified`)
            ]);

            const pendingJson = await pendingRes.json();
            const verifiedJson = await verifiedRes.json();

            setPendingUsers(pendingJson.data || []);
            setVerifiedUsers(verifiedJson.data || []);
            setLoading(false);
        } catch (error) {
            console.error("⚠ Error fetching users:", error);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    /* ==========================================================
       UI
    =========================================================== */

    return (
        <div id="logins" className="w-full bg-white text-black shadow-lg rounded-xl p-6 sm:p-8">

            {/* TITLE + TABS */}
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

            {/* DESKTOP TABLE */}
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

            {/* MOBILE CARDS */}
            <div className="sm:hidden space-y-4 mt-4">
                {rows.length === 0 ? (
                    <p className="text-center text-gray-500">No records found</p>
                ) : (
                    rows.map((user) => (
                        <div
                            key={user.id}
                            className="bg-white rounded-xl shadow-md border border-[#8B3B0F]/20 p-4"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <h2 className="text-[#8B3B0F] font-semibold text-lg">{user.username}</h2>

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
