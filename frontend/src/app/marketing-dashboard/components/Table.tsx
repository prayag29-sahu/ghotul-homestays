/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react"
export default function Table({ data }: { data: any[] }) {
    return (
        <>
            {/* 🌐 Desktop View */}
            <div className="hidden sm:block overflow-x-auto bg-white text-black rounded-xl shadow-lg">
                <table className="w-full border-collapse text-sm">
                    <thead className="bg-[#8B3B0F] text-white">
                        <tr>
                            <th className="py-3 px-4 text-left">Name</th>
                            <th className="py-3 px-4 text-left">Phone</th>
                            <th className="py-3 px-4 text-left">Room Type</th>
                            <th className="py-3 px-4 text-left">Guests</th>
                            <th className="py-3 px-4 text-left">Message</th>
                            <th className="py-3 px-4 text-left">Date</th>
                            <th className="py-3 px-4 text-left">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.length ? (
                            data.map((item, idx) => {
                                const [open, setOpen] = React.useState(false);

                                return (
                                    <React.Fragment key={idx}>
                                        <tr className="border-b hover:bg-[#fff5eb] transition-colors duration-200">
                                            <td className="py-2 px-4 text-xl">{item.name}</td>
                                            <td className="py-2 px-4">{item.phone}</td>
                                            <td className="py-2 px-4">{item.roomType || "—"}</td>
                                            <td className="py-2 px-4">{item.persons}</td>
                                            <td className="py-2 px-4 max-w-[200px] truncate">{item.message}</td>
                                            <td className="py-2 px-4 text-gray-500 text-xs">
                                                {new Date(item.createdAt).toLocaleString("en-IN")}
                                            </td>

                                            <td className="py-2 px-4">
                                                <button
                                                    onClick={() => setOpen(!open)}
                                                    className="px-3 py-1 bg-[#8B3B0F] text-white rounded-md text-xs hover:bg-[#A34717] transition"
                                                >
                                                    {open ? "Hide" : "View Details"}
                                                </button>
                                            </td>
                                        </tr>

                                        {/* 🔽 Expandable UTM details row */}
                                        {open && (
                                            <tr className="bg-[#fffaf3]">
                                                <td colSpan={7} className="p-4">
                                                    <div className="grid grid-cols-2 gap-3 text-sm">

                                                        <div className="font-semibold text-gray-700">UTM Source:</div>
                                                        <div>{item.utm_source || "—"}</div>

                                                        <div className="font-semibold text-gray-700">UTM Medium:</div>
                                                        <div>{item.utm_medium || "—"}</div>

                                                        <div className="font-semibold text-gray-700">UTM Campaign:</div>
                                                        <div>{item.utm_campaign || "—"}</div>

                                                        <div className="font-semibold text-gray-700">UTM Keyword:</div>
                                                        <div>{item.utm_keyword || "—"}</div>

                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan={7} className="text-center py-6 text-gray-500 text-sm">
                                    No inquiries found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* 📱 Mobile Card View */}
            <div className="sm:hidden space-y-4">
                {data.length ? (
                    data.map((item, idx) => {
                        const [open, setOpen] = React.useState(false);

                        return (
                            <div
                                key={idx}
                                className="bg-white rounded-xl shadow-md border border-[#8B3B0F]/10 p-4"
                            >
                                <div className="flex justify-between items-center mb-2">
                                    <h2 className="text-[#8B3B0F] uppercase font-semibold text-xl">
                                        {item.name}
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        {new Date(item.createdAt).toLocaleString("en-IN")}
                                    </p>
                                </div>

                                <p className="text-sm text-gray-700">📞 {item.phone}</p>
                                <p className="text-sm text-gray-700">
                                    🏠 {item.roomType || "—"} | 👥 {item.persons}
                                </p>

                                {item.message && (
                                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                        💬 {item.message}
                                    </p>
                                )}

                                {/* Button */}
                                <button
                                    onClick={() => setOpen(!open)}
                                    className="mt-3 px-3 py-1 bg-[#8B3B0F] text-white rounded-md text-xs hover:bg-[#A34717] transition"
                                >
                                    {open ? "Hide Details" : "View Details"}
                                </button>

                                {/* Expandable UTM details */}
                                {open && (
                                    <div className="mt-3 bg-[#fffaf3] p-3 rounded-md text-sm">
                                        <div className="grid grid-cols-2 gap-2">

                                            <div className="font-semibold text-gray-700">UTM Source:</div>
                                            <div>{item.utm_source || "—"}</div>

                                            <div className="font-semibold text-gray-700">UTM Medium:</div>
                                            <div>{item.utm_medium || "—"}</div>

                                            <div className="font-semibold text-gray-700">UTM Campaign:</div>
                                            <div>{item.utm_campaign || "—"}</div>

                                            <div className="font-semibold text-gray-700">UTM Keyword:</div>
                                            <div>{item.utm_keyword || "—"}</div>

                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })
                ) : (
                    <p className="text-center text-gray-500 text-sm">No inquiries found</p>
                )}
            </div>
        </>

    );
}
