"use client";

import { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function RevenueChart() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRevenue = async () => {
        try {
            const res = await fetch(`${baseUrl}/api/dashboard/revenue`);
            const json = await res.json();  // ✔ FIXED

            if (json.success) {
                setData(json.data || []);   // ✔ FIXED
            }
        } catch (error) {
            console.error("Revenue fetch failed:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRevenue();
    }, []);

    if (loading) {
        return (
            <div className="w-full bg-white rounded-xl shadow p-6 text-center text-gray-500">
                Loading revenue chart...
            </div>
        );
    }

    return (
        <div className="w-full bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-[#8B3B0F] mb-4">
                Revenue (Last 6 Months)
            </h2>

            <div className="w-full h-72">
                <ResponsiveContainer>
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#8B3B0F"
                            strokeWidth={3}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
