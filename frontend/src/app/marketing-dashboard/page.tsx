/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Table from "./components/Table";
import "../book-hostels-in-guwahati/Components/landing.css"
import LoginPage from "@/components/Pages/Login";
import { useAuth } from "../../authContext";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function MarketingDashboard() {
    const [data, setData] = useState<any[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`${baseUrl}/api/landingQuery`);
                const json = await res.json();
                if (json.success) setData(json.data);
            } catch (err) {
                console.error("❌ Failed to fetch data", err);
            }
        };
        fetchData();
    }, []);

    const filtered = data.filter(
        (d) =>
            d.name?.toLowerCase().includes(search.toLowerCase()) ||
            d.phone?.includes(search)
    );

    // login
        const { user, loading } = useAuth();
    
        const ADMIN_EMAIL = "sahuprayag229@gmail.com";
    
        // States
        const [showLoginPopup, setShowLoginPopup] = useState(false);
        const [authErrorMsg, setAuthErrorMsg] = useState("");
    
        // -------------------------
        // AUTH CHECK
        // -------------------------
        useEffect(() => {
            if (loading) return;
    
            // Not logged in → show login popup
            if (!user) {
                setAuthErrorMsg("Please login to access the admin dashboard.");
                setShowLoginPopup(true);
                return;
            }
    
            // Logged in but not admin
            if (user.email !== ADMIN_EMAIL) {
                setAuthErrorMsg("Only admin can access this page.");
                setShowLoginPopup(true);
                return;
            }
    
            // If admin is logged in correctly
            setShowLoginPopup(false);
            setAuthErrorMsg("");
        }, [user, loading]);
    
    
        // While Firebase is checking user
        if (loading) {
            return <p className="text-center w-full h-full light-brown-bg text-2xl brown-text">Checking authentication...</p>;
        }
    
    
        // -------------------------
        // LOGIN POPUP (Single popup only)
        // -------------------------
        if (showLoginPopup) {
            return (
                <>
                    {/* Background overlay */}
                    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                        <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative shadow-xl">
    
                            {/* Close Button */}
                            <button
                                aria-label="close login popup"
                                onClick={() => setShowLoginPopup(false)}
                                className="absolute top-2 right-2 text-gray-600 hover:text-black"
                            >
                                ✕
                            </button>
    
                            {/* Error message */}
                            {authErrorMsg && (
                                <p className="text-center text-red-600 font-medium mb-4">
                                    {authErrorMsg}
                                </p>
                            )}
    
                            {/* LOGIN FORM */}
                            <LoginPage
                                onLoginSuccess={() => {
                                    setShowLoginPopup(false);
                                    setAuthErrorMsg("");
    
                                    // re-check admin access
                                }}
                            />
                        </div>
                    </div>
                </>
            );
        }

    return (
        <>
        <div className="h-20 w-full bg-ghotul-gradient">

        </div>
        <div id="inquiry" className="min-h-screen bg-[#fffaf3] px-3 sm:px-6 py-6 ">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                <h1 className="text-xl sm:text-2xl font-bold text-[#8B3B0F]">
                    📊 Marketing Dashboard
                </h1>
                <h1 className="text-xl sm:text-2xl font-bold text-[#8B3B0F]">
                    Form Submission Data :-
                </h1>
                <input
                    type="text"
                    placeholder="Search by name or phone..."
                    className="border border-[#8B3B0F]/30 px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#8B3B0F]/30"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {/* Table */}
            <Table data={filtered} />
        </div>
        </>
    );
}
