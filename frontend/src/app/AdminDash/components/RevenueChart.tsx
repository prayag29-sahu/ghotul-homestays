// "use client";

// import { useEffect, useState } from "react";
// import {
//     LineChart,
//     Line,
//     XAxis,
//     YAxis,
//     Tooltip,
//     CartesianGrid,
//     ResponsiveContainer
// } from "recharts";

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// export default function RevenueChart() {
//     const [data, setData] = useState([]);
//     const [loading, setLoading] = useState(true);

//     const fetchRevenue = async () => {
//         try {
//             const res = await fetch(`${baseUrl}/api/dashboard/revenue`);
//             const json = await res.json();  // ✔ FIXED

//             if (json.success) {
//                 setData(json.data || []);   // ✔ FIXED
//             }
//         } catch (error) {
//             console.error("Revenue fetch failed:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchRevenue();
//     }, []);

//     if (loading) {
//         return (
//             <div className="w-full bg-white rounded-xl shadow p-6 text-center text-gray-500">
//                 Loading revenue chart...
//             </div>
//         );
//     }

//     return (
//         <div className="w-full bg-white rounded-xl shadow p-6">
//             <h2 className="text-xl font-semibold text-[#8B3B0F] mb-4">
//                 Revenue (Last 6 Months)
//             </h2>

//             <div className="w-full h-72">
//                 <ResponsiveContainer>
//                     <LineChart data={data}>
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis dataKey="month" />
//                         <YAxis />
//                         <Tooltip />
//                         <Line
//                             type="monotone"
//                             dataKey="revenue"
//                             stroke="#8B3B0F"
//                             strokeWidth={3}
//                         />
//                     </LineChart>
//                 </ResponsiveContainer>
//             </div>
//         </div>
//     );
// }



"use client";

import { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    Area,
    AreaChart,
} from "recharts";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function RevenueChart() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRevenue = async () => {
        try {
            const res = await fetch(`${baseUrl}/api/dashboard/revenue`);
            const json = await res.json();

            if (json.success) {
                setData(json.data || []);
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

            <div className="w-full h-80">
                <ResponsiveContainer>
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#8B3B0F" stopOpacity={0.35} />
                                <stop offset="80%" stopColor="#8B3B0F" stopOpacity={0.03} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

                        <XAxis
                            dataKey="month"
                            stroke="#8B3B0F"
                            tick={{ fontSize: 12 }}
                        />

                        <YAxis
                            stroke="#8B3B0F"
                            tick={{ fontSize: 12 }}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#fff7f0",
                                borderRadius: "10px",
                                border: "1px solid #8B3B0F40",
                            }}
                            labelStyle={{ color: "#8B3B0F", fontWeight: 600 }}
                        />

                        <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#8B3B0F"
                            fill="url(#colorRev)"
                            strokeWidth={3}
                        />

                        <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#8B3B0F"
                            strokeWidth={3}
                            dot={{ r: 4, strokeWidth: 2, stroke: "#8B3B0F", fill: "#fff" }}
                            activeDot={{ r: 6, stroke: "#6a2a06", strokeWidth: 2, fill: "#fff" }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
