/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Table from "./components/Table";
import "../book-hostels-in-guwahati/Components/landing.css"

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
