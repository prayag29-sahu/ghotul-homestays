"use client";

import { useEffect, useState } from "react";
import { FaClock, FaEnvelope, FaUser, FaCheckCircle } from "react-icons/fa";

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

export default function UsersLoginData() {
    const [pending, setPending] = useState<UserData[]>([]);
    const [verified, setVerified] = useState<UserData[]>([]);
    const [activeTab, setActiveTab] = useState<"pending" | "verified">("pending");
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [openCardId, setOpenCardId] = useState<string | null>(null);

    const rows = activeTab === "pending" ? pending : verified;

    const fetchUsers = async () => {
        try {
            const p = await fetch(`${BASE_URL}/api/email/pending`);
            const v = await fetch(`${BASE_URL}/api/email/verified`);

            const pendingJson = await p.json();
            const verifiedJson = await v.json();

            setPending(pendingJson.data || []);
            setVerified(verifiedJson.data || []);
        } catch (err) {
            console.error("User fetch error:", err);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchUsers();
        const interval = setInterval(fetchUsers, 10000);
        return () => clearInterval(interval);
    }, []);

    const filteredRows = rows.filter((u) =>
        `${u.username} ${u.email} ${u.uid}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (
        <div id="logins" className="bg-white shadow rounded-xl p-6 mt-10">

            {/* HEADER */}
            <div className="flex justify-between items-center flex-wrap gap-3 mb-6">
                <h2 className="text-2xl font-bold text-[#8B3B0F]">
                    {activeTab === "pending" ? "Pending Verifications" : "Verified Users"}
                </h2>

                <div className="flex gap-3">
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
            {/* Search Input */}
            <div className="my-5 border px-3 py-2 rounded-lg w-full md:w-1/2 flex gap-2">
                <FaUser className="text-gray-500" />
                <input
                    placeholder="Search by name, email, UID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full outline-none"
                />
            </div>

            {/* ============================
                DESKTOP TABLE VIEW
            ============================ */}
            <div className="hidden sm:block overflow-x-auto">
                <table className="w-full min-w-[900px] border-collapse">
                    <thead>
                        <tr className="bg-[#8B3B0F] text-white text-sm">
                            <th className="p-3 text-left">User</th>
                            <th className="p-3 text-left">Email</th>
                            <th className="p-3 text-left">UID</th>
                            {activeTab === "pending" && (
                                <>
                                    <th className="p-3 text-left">OTP</th>
                                    <th className="p-3 text-left">Expires</th>
                                </>
                            )}
                            <th className="p-3 text-left">Created</th>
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
                                    No records found
                                </td>
                            </tr>
                        ) : (
                            rows.map((u) => (
                                <tr key={u.id} className="border-b hover:bg-gray-50 transition">
                                    <td className="p-3 flex items-center gap-2 font-medium">
                                        <FaUser className="text-[#8B3B0F]" />
                                        {u.username}
                                    </td>
                                    <td className="p-3">{u.email}</td>
                                    <td className="p-3">{u.uid}</td>

                                    {activeTab === "pending" && (
                                        <>
                                            <td className="p-3 text-[#8B3B0F] font-semibold">
                                                {u.otp}
                                            </td>
                                            <td className="p-3">
                                                {new Date(u.otpExpires || "").toLocaleString()}
                                            </td>
                                        </>
                                    )}

                                    <td className="p-3">
                                        {new Date(u.createdAt).toLocaleString()}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* ============================
                MOBILE CARD VIEW
            ============================ */}
            <div className="sm:hidden space-y-4 mt-4">
                {rows.map((user) => (
                    <div
                        key={user.id}
                        className="bg-white rounded-xl shadow-md border border-[#8B3B0F]/20 p-4"
                    >
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-[#8B3B0F] font-semibold text-lg flex items-center gap-2">
                                <FaUser /> {user.username}
                            </h3>

                            <button
                                onClick={() =>
                                    setOpenCardId(openCardId === user.id ? null : user.id)
                                }
                                className="px-3 py-1 text-xs rounded-lg bg-[#8B3B0F] text-white"
                            >
                                {openCardId === user.id ? "Hide" : "View"}
                            </button>
                        </div>

                        <p className="text-gray-700 text-sm flex items-center gap-2">
                            <FaEnvelope /> {user.email}
                        </p>

                        <p className="text-gray-700 text-sm">UID: {user.uid}</p>

                        {openCardId === user.id && (
                            <div className="mt-3 bg-[#fff8ee] p-3 rounded-md text-sm space-y-2">
                                {activeTab === "pending" && (
                                    <>
                                        <p>
                                            <strong>OTP:</strong> {user.otp}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <FaClock />
                                            {new Date(user.otpExpires || "").toLocaleString()}
                                        </p>
                                    </>
                                )}

                                <p>
                                    <strong>Created:</strong>{" "}
                                    {new Date(user.createdAt).toLocaleString()}
                                </p>

                                {activeTab === "verified" && (
                                    <p className="flex items-center gap-2 text-green-700 font-semibold">
                                        <FaCheckCircle /> Verified User
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
