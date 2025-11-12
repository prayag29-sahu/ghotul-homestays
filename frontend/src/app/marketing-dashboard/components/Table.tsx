/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Table({ data }: { data: any[] }) {
    return (
        <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
            <table className="w-full border-collapse text-sm">
                <thead className="bg-[#8B3B0F] text-white">
                    <tr>
                        <th className="py-3 px-4 text-left">Name</th>
                        <th className="py-3 px-4 text-left">Phone</th>
                        <th className="py-3 px-4 text-left">Room Type</th>
                        <th className="py-3 px-4 text-left">Guests</th>
                        <th className="py-3 px-4 text-left">Message</th>
                        <th className="py-3 px-4 text-left">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {data.length ? (
                        data.map((item, idx) => (
                            <tr key={idx} className="border-b hover:bg-[#fff5eb]">
                                <td className="py-2 px-4">{item.name}</td>
                                <td className="py-2 px-4">{item.phone}</td>
                                <td className="py-2 px-4">{item.roomType || "—"}</td>
                                <td className="py-2 px-4">{item.persons}</td>
                                <td className="py-2 px-4 max-w-[220px] truncate">{item.message}</td>
                                <td className="py-2 px-4 text-gray-500 text-xs">
                                    {new Date(item.createdAt).toLocaleString("en-IN")}
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} className="text-center py-6 text-gray-500">
                                No inquiries found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
