"use client";

import { useEffect, useState } from "react";
import { FaUser, FaEnvelope, FaKey, FaClock, FaCheck, FaTimes } from "react-icons/fa";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

interface User {
    id: string;
    username: string;
    email: string;
    uid: string;
    otp?: string;
    otpExpires?: string;
    verified: boolean;
    createdAt: string;
}

export default function AdminUsersTable() {
    const [pendingUsers, setPendingUsers] = useState<User[]>([]);
    const [verifiedUsers, setVerifiedUsers] = useState<User[]>([]);
    const [activeTab, setActiveTab] = useState<"pending" | "verified">("pending");
    const [loading, setLoading] = useState(true);

    const [openCardId, setOpenCardId] = useState<string | null>(null);
    const [search, setSearch] = useState("");

    const rows = activeTab === "pending" ? pendingUsers : verifiedUsers;

    // ================ FETCH USERS =================
    const loadData = async () => {
        try {
            const p = await fetch(`${BASE_URL}/api/email/pending`);
            const v = await fetch(`${BASE_URL}/api/email/verified`);

            const pending = await p.json();
            const verified = await v.json();

            setPendingUsers(pending.data || []);
            setVerifiedUsers(verified.data || []);

        } catch (err) {
            console.error("User fetch error:", err);
        }
        setLoading(false);
    };

    useEffect(() => {
        loadData();
        const i = setInterval(loadData, 10000);
        return () => clearInterval(i);
    }, []);

    // ================ SEARCH =================
    const filteredRows = rows.filter((u) =>
        `${u.username} ${u.email} ${u.uid}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div id="logins" className="bg-white shadow-xl rounded-xl p-6 mt-10">

            {/* Header */}
            <div className="flex justify-between items-center flex-wrap gap-4">
                <h2 className="text-2xl font-bold text-[#8B3B0F]">
                    User Verification & Logins
                </h2>

                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab("pending")}
                        className={`px-4 py-2 rounded-lg border text-sm ${
                            activeTab === "pending"
                                ? "bg-[#8B3B0F] text-white"
                                : "border-[#8B3B0F] text-[#8B3B0F]"
                        }`}
                    >
                        Pending
                    </button>

                    <button
                        onClick={() => setActiveTab("verified")}
                        className={`px-4 py-2 rounded-lg border text-sm ${
                            activeTab === "verified"
                                ? "bg-[#8B3B0F] text-white"
                                : "border-[#8B3B0F] text-[#8B3B0F]"
                        }`}
                    >
                        Verified
                    </button>
                </div>
            </div>

            {/* Search Input */}
            <div className="mt-4 border px-3 py-2 rounded-lg w-full md:w-1/2 flex gap-2">
                <FaUser className="text-gray-500" />
                <input
                    placeholder="Search by name, email, UID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full outline-none"
                />
            </div>

            {/* ================= Desktop Table ================= */}
            <div className="hidden md:block mt-6 overflow-x-auto">
                <table className="w-full min-w-[900px] border-collapse">
                    <thead>
                        <tr className="bg-[#8B3B0F] text-white text-sm">
                            <th className="p-3 text-left">Name</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">UID</th>
                            {activeTab === "pending" && <th className="p-3 text-left">OTP</th>}
                            {activeTab === "pending" && <th className="p-3 text-left">Expiry</th>}
                            <th className="p-3 text-left">Created</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={6} className="text-center py-6">Loading...</td>
                            </tr>
                        ) : filteredRows.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-6">No users found</td>
                            </tr>
                        ) : filteredRows.map((u) => (
                            <tr key={u.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 flex items-center gap-2">
                                    <FaUser className="text-[#8B3B0F]" /> {u.username}
                                </td>
                                <td className="p-3 flex items-center gap-2">
                                    <FaEnvelope className="text-gray-600" /> {u.email}
                                </td>
                                <td className="p-3">{u.uid}</td>

                                {activeTab === "pending" && (
                                    <>
                                        <td className="p-3 text-[#8B3B0F] font-semibold">{u.otp}</td>
                                        <td className="p-3">
                                            {new Date(u.otpExpires || "").toLocaleString()}
                                        </td>
                                    </>
                                )}

                                <td className="p-3">
                                    {new Date(u.createdAt).toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ================= Mobile Card View ================= */}
            <div className="md:hidden space-y-4 mt-6">
                {filteredRows.map((u) => (
                    <div
                        key={u.id}
                        className="border rounded-xl shadow p-4 bg-white"
                    >
                        <div className="flex justify-between">
                            <h3 className="font-semibold text-[#8B3B0F] flex items-center gap-2">
                                <FaUser /> {u.username}
                            </h3>

                            <button
                                className="text-xs bg-[#8B3B0F] text-white px-3 py-1 rounded-lg"
                                onClick={() =>
                                    setOpenCardId(openCardId === u.id ? null : u.id)
                                }
                            >
                                {openCardId === u.id ? "Hide" : "View"}
                            </button>
                        </div>

                        <p className="text-sm flex items-center gap-2 text-gray-700 mt-2">
                            <FaEnvelope /> {u.email}
                        </p>
                        <p className="text-sm flex items-center gap-2 text-gray-700">
                            <FaKey /> {u.uid}
                        </p>

                        {openCardId === u.id && (
                            <div className="mt-3 bg-orange-50 p-3 rounded-md space-y-2 text-sm">

                                {activeTab === "pending" && (
                                    <>
                                        <p><strong>OTP:</strong> {u.otp}</p>
                                        <p>
                                            <strong>OTP Expires:</strong>{" "}
                                            {new Date(u.otpExpires || "").toLocaleString()}
                                        </p>
                                    </>
                                )}

                                <p>
                                    <strong>Created:</strong>{" "}
                                    {new Date(u.createdAt).toLocaleString()}
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
