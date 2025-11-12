/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Table({ data }: { data: any[] }) {
    return (
        // <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
        //     <table className="w-full border-collapse text-sm">
        //         <thead className="bg-[#8B3B0F] text-white">
        //             <tr>
        //                 <th className="py-3 px-4 text-left">Name</th>
        //                 <th className="py-3 px-4 text-left">Phone</th>
        //                 <th className="py-3 px-4 text-left">Room Type</th>
        //                 <th className="py-3 px-4 text-left">Guests</th>
        //                 <th className="py-3 px-4 text-left">Message</th>
        //                 <th className="py-3 px-4 text-left">Date</th>
        //             </tr>
        //         </thead>
        //         <tbody>
        //             {data.length ? (
        //                 data.map((item, idx) => (
        //                     <tr key={idx} className="border-b hover:bg-[#fff5eb]">
        //                         <td className="py-2 px-4">{item.name}</td>
        //                         <td className="py-2 px-4">{item.phone}</td>
        //                         <td className="py-2 px-4">{item.roomType || "—"}</td>
        //                         <td className="py-2 px-4">{item.persons}</td>
        //                         <td className="py-2 px-4 max-w-[220px] truncate">{item.message}</td>
        //                         <td className="py-2 px-4 text-gray-500 text-xs">
        //                             {new Date(item.createdAt).toLocaleString("en-IN")}
        //                         </td>
        //                     </tr>
        //                 ))
        //             ) : (
        //                 <tr>
        //                     <td colSpan={6} className="text-center py-6 text-gray-500">
        //                         No inquiries found
        //                     </td>
        //                 </tr>
        //             )}
        //         </tbody>
        //     </table>
        // </div>
        <>
            {/* 🌐 Desktop View */}
            <div className="hidden sm:block overflow-x-auto bg-white rounded-xl shadow-lg">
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
                            data.map((item, idx) => (
                                <tr
                                    key={idx}
                                    className="border-b hover:bg-[#fff5eb] transition-colors duration-200"
                                >
                                    <td className="py-2 px-4">{item.name}</td>
                                    <td className="py-2 px-4">{item.phone}</td>
                                    <td className="py-2 px-4">{item.roomType || "—"}</td>
                                    <td className="py-2 px-4">{item.persons}</td>
                                    <td className="py-2 px-4 max-w-[200px] truncate">
                                        {item.message}
                                    </td>
                                    <td className="py-2 px-4 text-gray-500 text-xs">
                                        {new Date(item.createdAt).toLocaleString("en-IN")}
                                    </td>
                                    <td className="py-2 px-4 flex gap-2">
                                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                                            View
                                        </button>
                                        <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                                            Send
                                        </button>
                                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="text-center py-6 text-gray-500 text-sm"
                                >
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
                    data.map((item, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-xl shadow-md border border-[#8B3B0F]/10 p-4"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <h2 className="text-[#8B3B0F] font-semibold text-sm">
                                    {item.name}
                                </h2>
                                <p className="text-xs text-gray-500">
                                    {new Date(item.createdAt).toLocaleDateString("en-IN")}
                                </p>
                            </div>

                            <p className="text-sm text-gray-700">
                                📞 <span className="font-medium">{item.phone}</span>
                            </p>
                            <p className="text-sm text-gray-700">
                                🏠 {item.roomType || "—"} | 👥 {item.persons}
                            </p>

                            {item.message && (
                                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                                    💬 {item.message}
                                </p>
                            )}

                            <div className="flex justify-end gap-3 mt-3 text-sm">
                                <button className="text-blue-600 font-medium">View</button>
                                <button className="text-green-600 font-medium">Send</button>
                                <button className="text-red-600 font-medium">Delete</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 text-sm">No inquiries found</p>
                )}
            </div>
        </>
    );
}
