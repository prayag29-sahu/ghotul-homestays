// /* eslint-disable @next/next/no-img-element */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useEffect, useState } from "react";
// import { FaEdit, FaEye, FaToggleOn, FaToggleOff } from "react-icons/fa";
// import RoomDetails from "./RoomDetails";

// const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

// export default function RoomsDashboard() {
//     const [rooms, setRooms] = useState<any[]>([]);
//     const [loading, setLoading] = useState(true);

//     const [editRoom, setEditRoom] = useState<any>(null);
//     const [showDetailsModal, setShowDetailsModal] = useState(false);

//     // Fetch rooms using normal fetch()
//     const fetchRooms = async () => {
//         try {
//             const res = await fetch(`${BASE_URL}/api/rooms`);
//             const json = await res.json();
//             setRooms(json.data || []);
//         } catch (err) {
//             console.error("Room fetch failed:", err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchRooms();
//     }, []);

//     // 🔄 Toggle Active/Inactive status
//     const toggleRoomStatus = async (room: any) => {
//         const newStatus = !room.active;

//         try {
//             await fetch(`${BASE_URL}/api/rooms/${room.id}`, {
//                 method: "PATCH",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ active: newStatus }),
//             });

//             setRooms((prev) =>
//                 prev.map((r) =>
//                     r.id === room.id ? { ...r, active: newStatus } : r
//                 )
//             );
//         } catch (err) {
//             console.error("Status toggle error:", err);
//         }
//     };

//     if (loading) {
//         return (
//             <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
//                 Loading rooms...
//             </div>
//         );
//     }

//     return (
//         <div id="rooms" className="mt-10 bg-white shadow rounded-xl p-6">
//             <h2 className="text-2xl font-bold text-[#8B3B0F] mb-6">
//                 Manage Rooms
//             </h2>

//             {/* GRID */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {rooms.map((room) => (
//                     <div
//                         key={room.id}
//                         className="bg-white border border-[#8B3B0F]/20 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
//                     >
//                         {/* Image */}
//                         <img
//                             src={room.photos?.[0] || "/Images/placeholder-room.jpg"}
//                             alt="Room"
//                             className="w-full h-44 object-cover"
//                         />

//                         <div className="p-4">
//                             <h3 className="text-xl font-semibold text-[#8B3B0F]">
//                                 {room.title}
//                             </h3>

//                             <p className="text-sm text-gray-500">
//                                 {room.type} • {room.size} • {room.adults} Adults
//                             </p>

//                             <p className="mt-2 text-lg font-bold text-gray-800">
//                                 ₹{room.price}
//                             </p>

//                             {/* Status */}
//                             <div className="mt-2 flex items-center gap-2">
//                                 {room.active ? (
//                                     <>
//                                         <FaToggleOn className="text-green-600 text-2xl" />
//                                         <span className="text-green-700 font-medium">Active</span>
//                                     </>
//                                 ) : (
//                                     <>
//                                         <FaToggleOff className="text-red-600 text-2xl" />
//                                         <span className="text-red-700 font-medium">Inactive</span>
//                                     </>
//                                 )}
//                             </div>

//                             {/* Buttons */}
//                             <div className="mt-4 flex justify-between">
//                                 <button
//                                     onClick={() => setEditRoom(room)}
//                                     className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B3B0F] text-white hover:bg-[#6e2f09]"
//                                 >
//                                     <FaEdit /> Edit
//                                 </button>

//                                 <button
//                                     onClick={() => {
//                                         setEditRoom(room);
//                                         setShowDetailsModal(true);
//                                     }}
//                                     className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#8B3B0F] text-[#8B3B0F] hover:bg-[#f1e7dd]"
//                                 >
//                                     <FaEye /> Details
//                                 </button>

//                                 <button
//                                     onClick={() => toggleRoomStatus(room)}
//                                     className="flex items-center gap-2 px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-100"
//                                 >
//                                     {room.active ? (
//                                         <>
//                                             <FaToggleOn /> Disable
//                                         </>
//                                     ) : (
//                                         <>
//                                             <FaToggleOff /> Enable
//                                         </>
//                                     )}
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             {/* ROOM DETAILS MODAL */}
//             {showDetailsModal && editRoom && (
//                 <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
//                     <div className="bg-white rounded-xl shadow-2xl max-w-5xl w-full overflow-hidden">
//                         <div className="flex justify-between items-center p-4 bg-[#8B3B0F] text-white">
//                             <h3 className="text-xl font-semibold">
//                                 Room Details — {editRoom.title}
//                             </h3>
//                             <button
//                                 onClick={() => setShowDetailsModal(false)}
//                                 className="text-xl font-bold"
//                             >
//                                 ✕
//                             </button>
//                         </div>

//                         <div className="p-4 h-[75vh] overflow-y-auto">
//                             <RoomDetails roomId={editRoom.id} />
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* MAIN ROOM EDIT MODAL */}
//             {editRoom && !showDetailsModal && (
//                 <RoomMainEditModal
//                     room={editRoom}
//                     onClose={() => setEditRoom(null)}
//                     onUpdated={fetchRooms}
//                 />
//             )}
//         </div>
//     );
// }

// /* ===========================
//    MAIN ROOM EDIT MODAL 
// =========================== */

// function RoomMainEditModal({ room, onClose, onUpdated }: any) {
//     const [form, setForm] = useState(room);

//     const handleChange = (field: string, value: any) =>
//         setForm((prev: any) => ({ ...prev, [field]: value }));

//     const save = async () => {
//         try {
//             await fetch(`${BASE_URL}/api/rooms/${room.id}`, {
//                 method: "PATCH",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(form),
//             });

//             onUpdated();
//             onClose();
//         } catch (err) {
//             console.error("Room update failed:", err);
//         }
//     };

//     return (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
//             <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
//                 <h2 className="text-xl font-bold text-[#8B3B0F] mb-4">
//                     Edit Room – {room.title}
//                 </h2>

//                 <div className="space-y-3">
//                     <input
//                         className="w-full border p-2 rounded"
//                         value={form.title}
//                         onChange={(e) => handleChange("title", e.target.value)}
//                         placeholder="Title"
//                     />

//                     <input
//                         className="w-full border p-2 rounded"
//                         value={form.type}
//                         onChange={(e) => handleChange("type", e.target.value)}
//                         placeholder="Type"
//                     />

//                     <input
//                         type="number"
//                         className="w-full border p-2 rounded"
//                         value={form.price}
//                         onChange={(e) => handleChange("price", Number(e.target.value))}
//                         placeholder="Price"
//                     />

//                     <input
//                         className="w-full border p-2 rounded"
//                         value={form.size}
//                         onChange={(e) => handleChange("size", e.target.value)}
//                         placeholder="Room Size"
//                     />

//                     <input
//                         type="number"
//                         className="w-full border p-2 rounded"
//                         value={form.adults}
//                         onChange={(e) =>
//                             handleChange("adults", Number(e.target.value))
//                         }
//                         placeholder="Adults"
//                     />
//                 </div>

//                 <div className="mt-6 flex justify-end gap-3">
//                     <button
//                         onClick={onClose}
//                         className="px-4 py-2 border rounded-lg"
//                     >
//                         Cancel
//                     </button>

//                     <button
//                         onClick={save}
//                         className="px-6 py-2 bg-[#8B3B0F] text-white rounded-lg"
//                     >
//                         Save
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// }
















/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaEye, FaToggleOn, FaToggleOff } from "react-icons/fa";
import RoomDetails from "./RoomDetails";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.com";

export default function RoomsDashboard() {
    const [rooms, setRooms] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [editRoom, setEditRoom] = useState<any>(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);

    // 🔵 FETCH ROOMS
    const fetchRooms = async () => {
        try {
            const res = await fetch(`${BASE_URL}/api/rooms`);
            const json = await res.json();
            setRooms(json.data || []);
        } catch (err) {
            console.error("Room fetch failed:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRooms();
    }, []);

    // 🔵 TOGGLE ACTIVE/INACTIVE
    const toggleRoomStatus = async (room: any) => {
        const newStatus = !room.active;
        try {
            await fetch(`${BASE_URL}/api/rooms/${room.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ active: newStatus }),
            });

            setRooms((prev) =>
                prev.map((r) =>
                    r.id === room.id ? { ...r, active: newStatus } : r
                )
            );
        } catch (err) {
            console.error("Toggle error:", err);
        }
    };

    if (loading) {
        return (
            <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
                Loading rooms...
            </div>
        );
    }

    return (
        <div id="rooms" className="mt-10 bg-white shadow rounded-xl p-6">
            <h2 className="text-2xl font-bold text-[#8B3B0F] mb-6">
                Manage Rooms
            </h2>

            {/* FIXED GRID WIDTH FOR CHROME + EDGE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {rooms.map((room) => (
                    <div
                        key={room.id}
                        className="bg-white border border-[#8B3B0F]/20 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all"
                    >
                        {/* IMAGE */}
                        <img
                            src={room.photos?.[0] || "/Images/placeholder-room.jpg"}
                            alt="Room"
                            className="w-full h-44 object-cover"
                        />

                        <div className="p-4">
                            <h3 className="text-xl font-semibold text-[#8B3B0F]">
                                {room.title}
                            </h3>

                            <p className="text-sm text-gray-500">
                                {room.type} • {room.size} • {room.adults} Adults
                            </p>

                            <p className="mt-2 text-lg font-bold text-gray-800">
                                ₹{room.price}
                            </p>

                            {/* STATUS */}
                            <div className="mt-2 flex items-center gap-2">
                                {room.active ? (
                                    <>
                                        <FaToggleOn className="text-green-600 text-2xl" />
                                        <span className="text-green-700 font-medium">Active</span>
                                    </>
                                ) : (
                                    <>
                                        <FaToggleOff className="text-red-600 text-2xl" />
                                        <span className="text-red-700 font-medium">Inactive</span>
                                    </>
                                )}
                            </div>

                            {/* ACTION BUTTONS */}
                            <div className="mt-4 flex flex-wrap gap-2 justify-between">
                                <button
                                    onClick={() => setEditRoom(room)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#8B3B0F] text-white hover:bg-[#6e2f09]"
                                >
                                    <FaEdit /> Edit
                                </button>

                                <button
                                    onClick={() => {
                                        setEditRoom(room);
                                        setShowDetailsModal(true);
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#8B3B0F] text-[#8B3B0F] hover:bg-[#f8efe7]"
                                >
                                    <FaEye /> Details
                                </button>

                                <button
                                    onClick={() => toggleRoomStatus(room)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-100"
                                >
                                    {room.active ? (
                                        <>
                                            <FaToggleOn /> Disable
                                        </>
                                    ) : (
                                        <>
                                            <FaToggleOff /> Enable
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* DETAILS MODAL */}
            {showDetailsModal && editRoom && (
                <FullDetailsModal
                    room={editRoom}
                    onClose={() => setShowDetailsModal(false)}
                />
            )}

            {/* EDIT ROOM MODAL */}
            {editRoom && !showDetailsModal && (
                <RoomMainEditModal
                    room={editRoom}
                    onClose={() => setEditRoom(null)}
                    onUpdated={fetchRooms}
                />
            )}
        </div>
    );
}


/* --------------------------------------------------------------------
   📌 FULL DETAILS MODAL
-------------------------------------------------------------------- */

function FullDetailsModal({ room, onClose }: any) {
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl max-w-5xl w-full overflow-hidden">
                <div className="flex justify-between items-center p-4 bg-[#8B3B0F] text-white">
                    <h3 className="text-xl font-semibold">
                        Room Details — {room.title}
                    </h3>
                    <button onClick={onClose} className="text-xl font-bold">
                        ✕
                    </button>
                </div>

                <div className="p-4 h-[75vh] overflow-y-auto">
                    <RoomDetails roomId={room.id} />
                </div>
            </div>
        </div>
    );
}


/* --------------------------------------------------------------------
   📌 MAIN ROOM EDITOR MODAL
-------------------------------------------------------------------- */

function RoomMainEditModal({ room, onClose, onUpdated }: any) {
    const [form, setForm] = useState(room);

    const handleChange = (field: string, value: any) =>
        setForm((prev: any) => ({ ...prev, [field]: value }));

    const save = async () => {
        try {
            await fetch(`${BASE_URL}/api/rooms/${room.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            onUpdated();
            onClose();
        } catch (err) {
            console.error("Room update failed:", err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6">
                <h2 className="text-xl font-bold text-[#8B3B0F] mb-4">
                    Edit Room – {room.title}
                </h2>

                <div className="space-y-3">
                    <input
                        className="w-full border p-2 rounded"
                        value={form.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                        placeholder="Title"
                    />
                    <input
                        className="w-full border p-2 rounded"
                        value={form.type}
                        onChange={(e) => handleChange("type", e.target.value)}
                        placeholder="Type"
                    />
                    <input
                        type="number"
                        className="w-full border p-2 rounded"
                        value={form.price}
                        onChange={(e) => handleChange("price", Number(e.target.value))}
                        placeholder="Price"
                    />
                    <input
                        className="w-full border p-2 rounded"
                        value={form.size}
                        onChange={(e) => handleChange("size", e.target.value)}
                        placeholder="Room Size"
                    />
                    <input
                        type="number"
                        className="w-full border p-2 rounded"
                        value={form.adults}
                        onChange={(e) => handleChange("adults", Number(e.target.value))}
                        placeholder="Adults"
                    />
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 border rounded-lg">
                        Cancel
                    </button>
                    <button
                        onClick={save}
                        className="px-6 py-2 bg-[#8B3B0F] text-white rounded-lg"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}
