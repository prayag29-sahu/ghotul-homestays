/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Table from "./components/Table";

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
        // <div className="min-h-screen bg-[#fffaf3] p-6 mt-20">
        //     <div className="flex justify-between items-center mb-6">
        //         <h1 className="text-2xl font-bold text-[#8B3B0F]">📊 Marketing Dashboard</h1>
        //         <h3 className="text-2xl font-bold text-[#8B3B0F]">Form Submition Data :- </h3>
        //         <input
        //             type="text"
        //             placeholder="Search by name or phone..."
        //             className="border border-[#8B3B0F]/30 px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-[#8B3B0F]/30"
        //             value={search}
        //             onChange={(e) => setSearch(e.target.value)}
        //         />
        //     </div>

        //     <Table data={filtered} />
        // </div>
        <div className="min-h-screen bg-[#fffaf3] px-3 sm:px-6 py-6 mt-20">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                <h1 className="text-xl sm:text-2xl font-bold text-[#8B3B0F]">
                    📊 Marketing Dashboard
                </h1>
                <h1 className="text-xl sm:text-2xl font-bold text-[#8B3B0F]">
                    Form Submission Data :-
                </h1>

                {/* <div className="flex flex-col sm:flex-row items-center gap-3">
                    <input
                        type="text"
                        placeholder="Search by name or phone..."
                        className="border border-[#8B3B0F]/30 px-3 sm:px-4 py-2 text-sm rounded-md outline-none focus:ring-2 focus:ring-[#8B3B0F]/30 w-full sm:w-72"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button className="bg-[#8B3B0F] hover:bg-[#A34717] text-white px-4 py-2 rounded-md shadow-sm text-sm font-semibold">
                        + Add Entry
                    </button>
                </div> */}
            </div>

            {/* Table */}
            <Table data={filtered} />
        </div>
    );
}
