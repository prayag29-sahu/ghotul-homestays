/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Table from "./components/Table";
import "../book-hostels-in-guwahati/Components/landing.css"
import LoginPage from "@/components/Pages/Login";
import { useAuth } from "../../authContext";
import { useRouter } from "next/navigation";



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

    // const ADMIN_EMAIL = "sahuprayag229@gmail.com";

    // States
    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const [authErrorMsg, setAuthErrorMsg] = useState("");
    const router = useRouter();
    // -------------------------
    // AUTH CHECK
    // -------------------------
    useEffect(() => {
        if (loading) return;

        const ADMIN_EMAILS: string[] = [
            "sahuprayag229@gmail.com",
            "shivani.sahu003@gmail.com",
            "Ravikantkd@gmail.com",
        ];

        // Not logged in → show login popup
        if (!user) {
            setAuthErrorMsg("Please login to access the Marketing dashboard.");
            setShowLoginPopup(true);
            return;
        }

        const email = user.email ?? ""; // prevents null issue

        // Logged in but not admin
        if (!ADMIN_EMAILS.includes(email)) {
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
        return (
            <div className="fixed inset-0 flex flex-col justify-center items-center bg-[rgb(252,248,245)] z-50">

                {/* 🔥 Animated Brown Loader */}
                <div className="w-14 h-14 border-4 border-[#7b4b2a] border-t-transparent rounded-full animate-spin mb-5"></div>

                {/* Text */}
                <p className="text-xl font-semibold text-[#7b4b2a] tracking-wide">
                    Checking authentication...
                </p>
            </div>
        );
    }



    // -------------------------
    // LOGIN POPUP (Single popup only)
    // -------------------------
    if (showLoginPopup) {
        return (
            <>
                {/* Background overlay */}
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

                    {/* FULLSCREEN CONTAINER — prevents squeezing */}
                    <div className="bg-white w-full h-full relative shadow-xl overflow-hidden">

                        {/* RIGHT SIDE BACK BUTTON */}
                        <button
                            aria-label="close login popup"
                            onClick={() => {
                                router.push("/");   // ✅ Direct Home Page Redirect
                                setShowLoginPopup(false);
                            }}
                            className="absolute top-4 right-4 flex items-center gap-2 text-[#7b4b2a] font-semibold 
               bg-white/80 backdrop-blur-sm border border-[#d7c3ad] px-4 py-2 rounded-full 
               shadow-sm hover:bg-[#f4ece5] transition-all z-50"
                        >
                            Go Back →
                        </button>


                        {/* Error message */}
                        {authErrorMsg && (
                            <p className="absolute top-20 left-1/2 -translate-x-1/2 
                                      text-center text-red-600 font-medium z-50">
                                {authErrorMsg}
                            </p>
                        )}

                        {/* LOGIN FORM */}
                        <LoginPage
                            onLoginSuccess={() => {
                                setShowLoginPopup(false);
                                setAuthErrorMsg("");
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
