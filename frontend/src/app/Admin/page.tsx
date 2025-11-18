/* eslint-disable react-hooks/rules-of-hooks */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// // import { Button } from '../../components/ui/button';
// // import { Card } from '../../components/ui/card';
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
// // import { Input } from '../../components/ui/input';
// // import { Label } from '../../components/ui/label';
// // import { Textarea } from '../../components/ui/textarea';
// // import { Badge } from '../../components/ui/badge';
// // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
// import { Sparkles, Calendar, CreditCard, Users, Home, LogOut, Plus, Edit, Trash2, BarChart } from 'lucide-react';
// import { toast } from 'sonner';
// import { format } from 'date-fns';
// import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// export default function AdminDashboard() {
//     // const navigate = useNavigate();
//     const { user, logout } = useAuth();

//     const [stats, setStats] = useState(null);
//     const [bookings, setBookings] = useState([]);
//     const [rooms, setRooms] = useState([]);
//     const [leads, setLeads] = useState([]); // 🔹 NEW
//     const [loading, setLoading] = useState(true);
//     const [showRoomDialog, setShowRoomDialog] = useState(false);
//     const [editingRoom, setEditingRoom] = useState(null);
//     const [roomForm, setRoomForm] = useState({
//         name: '',
//         description: '',
//         price_per_night: '',
//         capacity: '',
//         facilities: '',
//         images: ''
//     });

//     // useEffect(() => {
//     //     fetchData();
//     // }, []);

//     // const fetchData = async () => {
//     //     try {
//     //         const [statsRes, bookingsRes, roomsRes, leadsRes] = await Promise.all([
//     //             api.get('/admin/stats'),
//     //             api.get('/bookings'),
//     //             api.get('/rooms'),
//     //             api.get('/leads') // 🔹 NEW: backend must return lead list
//     //         ]);
//     //         setStats(statsRes.data);
//     //         setBookings(bookingsRes.data);
//     //         setRooms(roomsRes.data);
//     //         setLeads(leadsRes.data || []);
//     //     } catch (error) {
//     //         toast.error('Failed to load data');
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };

//     // const handleUpdateBookingStatus = async (bookingId: any, status: any) => {
//     //     try {
//     //         await api.patch(`/bookings/${bookingId}/status`, { status });
//     //         toast.success('Booking status updated');
//     //         fetchData();
//     //     } catch (error) {
//     //         toast.error('Failed to update status');
//     //     }
//     // };
//     // const utmData = Object.entries(
//     //     leads.reduce((acc, lead) => {
//     //         const src = lead.utm_source || "Unknown";
//     //         acc[src] = (acc[src] || 0) + 1;
//     //         return acc;
//     //     }, {})
//     // ).map(([source, count]) => ({ source, count }));

//     // const handleSaveRoom = async () => {
//     //     try {
//     //         const roomData = {
//     //             ...roomForm,
//     //             price_per_night: parseFloat(roomForm.price_per_night),
//     //             capacity: parseInt(roomForm.capacity),
//     //             facilities: roomForm.facilities.split(',').map(f => f.trim()).filter(f => f),
//     //             images: roomForm.images.split(',').map(i => i.trim()).filter(i => i)
//     //         };

//     //         if (editingRoom) {
//     //             await api.put(`/rooms/${editingRoom.id}`, roomData);
//     //             toast.success('Room updated successfully');
//     //         } else {
//     //             await api.post('/rooms', roomData);
//     //             toast.success('Room created successfully');
//     //         }

//     //         setShowRoomDialog(false);
//     //         setEditingRoom(null);
//     //         setRoomForm({ name: '', description: '', price_per_night: '', capacity: '', facilities: '', images: '' });
//     //         fetchData();
//     //     } catch (error: any) {
//     //         toast.error(error.response?.data?.detail || 'Failed to save room');
//     //     }
//     // };

//     // const handleEditRoom = (room: any) => {
//     //     setEditingRoom(room);
//     //     setRoomForm({
//     //         name: room.name,
//     //         description: room.description,
//     //         price_per_night: room.price_per_night.toString(),
//     //         capacity: room.capacity.toString(),
//     //         facilities: room.facilities.join(', '),
//     //         images: room.images.join(', ')
//     //     });
//     //     setShowRoomDialog(true);
//     // };

//     // const handleDeleteRoom = async (roomId: any) => {
//     //     if (!window.confirm('Are you sure you want to delete this room?')) return;
//     //     try {
//     //         await api.delete(`/rooms/${roomId}`);
//     //         toast.success('Room deleted successfully');
//     //         fetchData();
//     //     } catch (error) {
//     //         toast.error('Failed to delete room');
//     //     }
//     // };

//     // const getStatusBadge = (status : any) => {
//     //     const variants = {
//     //         pending: 'bg-yellow-100 text-yellow-800',
//     //         confirmed: 'bg-green-100 text-green-800',
//     //         cancelled: 'bg-red-100 text-red-800',
//     //         completed: 'bg-blue-100 text-blue-800'
//     //     };
//     //     return <Badge className={variants[status] || 'bg-gray-100 text-gray-800'} variant={undefined}>{status.toUpperCase()}</Badge>;
//     // };
//     // type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

//     // const getStatusBadge = (status: BookingStatus) => {
//     //     const variants: Record<BookingStatus, string> = {
//     //         pending: 'bg-yellow-100 text-yellow-800',
//     //         confirmed: 'bg-green-100 text-green-800',
//     //         cancelled: 'bg-red-100 text-red-800',
//     //         completed: 'bg-blue-100 text-blue-800'
//     //     };
//     //     // return <Badge className={variants[status] || 'bg-gray-100 text-gray-800'} variant={undefined}>{status.toUpperCase()}</Badge>;
//     // };

//     // if (loading) {
//     //     return (
//     //         <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
//     //             <div className="text-center">
//     //                 <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-amber-800 mx-auto"></div>
//     //                 <p className="mt-4 text-amber-900 font-semibold">Loading admin panel...</p>
//     //             </div>
//     //         </div>
//     //     );
//     // }

//     // 🔹 NEW: Process leads by utm_source for chart
//     const utmData = Object.entries(
//         leads.reduce((acc: any, lead: any) => {
//             const src = lead.utm_source || 'unknown';
//             acc[src] = (acc[src] || 0) + 1;
//             return acc;
//         }, {})
//     ).map(([source, count]) => ({ source, count }));

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
//             {/* Navigation */}
//             <nav className="bg-white/80 backdrop-blur-md border-b border-amber-200 sticky top-0 z-50">
//                 <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
//                     <div className="flex items-center space-x-2 cursor-pointer" >
//                         <Sparkles className="w-8 h-8 text-amber-700" />
//                         <span className="text-2xl font-bold text-amber-900" style={{ fontFamily: 'Playfair Display, serif' }}>Ghotul Admin</span>
//                     </div>
//                     <div className="flex items-center gap-4">
//                         <button  className="text-amber-900">
//                             <Home className="w-5 h-5 mr-2" /> Home
//                         </button>
//                         <button onClick={logout} className="text-amber-900" data-testid="admin-logout-btn">
//                             <LogOut className="w-5 h-5 mr-2" /> Logout
//                         </button>
//                     </div>
//                 </div>
//             </nav>

//             <div className="max-w-7xl mx-auto px-6 py-12">
//                 {/* Header */}
//                 <div className="mb-8">
//                     <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>Ghotul Owner Dashboard</h1>
//                     <p className="text-xl text-amber-700">Manage your bookings, rooms, and leads</p>
//                 </div>

//                 {/* Stats */}
//                 {stats && (
//                     <div className="grid md:grid-cols-4 gap-6 mb-8">
//                         <div className="bg-white border-2 border-amber-200 shadow-lg p-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-amber-700 text-sm font-medium">Total Bookings</p>
//                                     <p className="text-3xl font-bold text-amber-900 mt-1">{ }</p>
//                                 </div>
//                                 <Calendar className="w-12 h-12 text-amber-700 opacity-50" />
//                             </div>
//                         </div>
//                         <div className="bg-white border-2 border-amber-200 shadow-lg p-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-amber-700 text-sm font-medium">Pending</p>
//                                     <p className="text-3xl font-bold text-amber-900 mt-1">{ }</p>
//                                 </div>
//                                 <Sparkles className="w-12 h-12 text-yellow-600 opacity-50" />
//                             </div>
//                         </div>
//                         <div className="bg-white border-2 border-amber-200 shadow-lg p-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-amber-700 text-sm font-medium">Customers</p>
//                                     <p className="text-3xl font-bold text-amber-900 mt-1">{ }</p>
//                                 </div>
//                                 <Users className="w-12 h-12 text-amber-700 opacity-50" />
//                             </div>
//                         </div>
//                         <div className="bg-white border-2 border-amber-200 shadow-lg p-6">
//                             <div className="flex items-center justify-between">
//                                 <div>
//                                     <p className="text-amber-700 text-sm font-medium">Revenue</p>
//                                     <p className="text-3xl font-bold text-amber-900 mt-1">₹{ }</p>
//                                 </div>
//                                 <CreditCard className="w-12 h-12 text-amber-700 opacity-50" />
//                             </div>
//                         </div>
//                     </div>
//                 )}

//                 {/* Tabs */}
//                 <section className="space-y-8 py-8">
//                     {/* Section Heading */}
//                     <h2 className="text-3xl font-bold text-amber-900" style={{ fontFamily: "Playfair Display, serif" }}>
//                         Lead Analytics
//                     </h2>

//                     {/* Chart Card */}
//                     <div className="bg-white border-2 border-amber-200 shadow-lg rounded-xl p-6">
//                         <h3 className="text-lg font-semibold mb-4 text-amber-800 flex items-center gap-2">
//                             📊 Leads by Source (UTM)
//                         </h3>

//                         {utmData.length === 0 ? (
//                             <p className="text-amber-700 text-center py-10">No lead data available yet.</p>
//                         ) : (
//                             <ResponsiveContainer width="100%" height={300}>
//                                 <BarChart >
//                                     <CartesianGrid strokeDasharray="3 3" />
//                                     <XAxis dataKey="source" />
//                                     <YAxis />
//                                     <Tooltip />
//                                     <Bar dataKey="count" fill="#d97706" radius={[6, 6, 0, 0]} />
//                                 </BarChart>
//                             </ResponsiveContainer>
//                         )}
//                     </div>

//                     {/* Table Card */}
//                     <div className="bg-white border-2 border-amber-200 shadow-lg rounded-xl p-6 overflow-x-auto">
//                         <h3 className="text-lg font-semibold mb-4 text-amber-800">Leads Table</h3>

//                         {leads.length === 0 ? (
//                             <p className="text-amber-700 text-center py-10">No leads found.</p>
//                         ) : (
//                             <table className="min-w-full border-collapse text-amber-900">
//                                 <thead>
//                                     <tr className="bg-amber-100 text-left text-sm uppercase tracking-wider">
//                                         <th className="py-2 px-4 border-b border-amber-200">Name</th>
//                                         <th className="py-2 px-4 border-b border-amber-200">Email</th>
//                                         <th className="py-2 px-4 border-b border-amber-200">Source</th>
//                                         <th className="py-2 px-4 border-b border-amber-200">Campaign</th>
//                                         <th className="py-2 px-4 border-b border-amber-200">Message</th>
//                                         <th className="py-2 px-4 border-b border-amber-200">Date</th>
//                                     </tr>
//                                 </thead>
//                                 <tbody>
//                                     {leads.map((lead, i) => (
//                                         <tr key={i} className="hover:bg-amber-50">
//                                             <td className="py-2 px-4 border-b border-amber-100">{}</td>
//                                             <td className="py-2 px-4 border-b border-amber-100">{}</td>
//                                             <td className="py-2 px-4 border-b border-amber-100">{}</td>
//                                             <td className="py-2 px-4 border-b border-amber-100">{}</td>
//                                             <td className="py-2 px-4 border-b border-amber-100 line-clamp-2">{}</td>
//                                             <td className="py-2 px-4 border-b border-amber-100">
//                                                 {}
//                                             </td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         )}
//                     </div>
//                 </section>
//             </div>
//         </div>
//     );
// }





"use client";

import Sidebar from "../Admin/components/Sidebar";
import Header from "../Admin/components/Header";
import RoomCard from "../Admin/components/RoomCard";
import LoginData from "../Admin/components/LoginData";
import BookingsDashboard from "../Admin/components/BookingDetails";
import MarketingDashboard from "../marketing-dashboard/page";


import React, { useEffect, useState } from "react";
import { useAuth } from "../../authContext";
import LoginPage from "@/components/Pages/Login";
import { useRouter } from "next/navigation";



export default function OwnerDashboard() {
    const { user, loading } = useAuth();

    // const ADMIN_EMAIL = "sahuprayag229@gmail.com";

    // States
    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const [authErrorMsg, setAuthErrorMsg] = useState("");

    // -------------------------
    // AUTH CHECK
    // -------------------------
    useEffect(() => {
        if (loading) return;

        const ADMIN_EMAILS: string[] = [
            "sahuprayag229@gmail.com",
            "shivani.sahu003@gmail.com",
        ];

        // ❌ Not logged in
        if (!user) {
            setAuthErrorMsg("Please login to access the admin dashboard.");
            setShowLoginPopup(true);
            return;
        }

        const email = user.email ?? ""; // ⬅️ Converts null → empty string safely

        // ❌ Logged in but not admin
        if (!ADMIN_EMAILS.includes(email)) {
            setAuthErrorMsg("Only admin can access this page.");
            setShowLoginPopup(true);
            return;
        }

        // ✅ Logged in & admin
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


    const router = useRouter();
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
                                router.push("/");
                                setShowLoginPopup(false);   // ✅ Direct Home Page Redirect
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



    // -------------------------
    // ADMIN DASHBOARD CONTENT
    // -------------------------
    return (
        <div className="pt-20 bg-ghotul-gradient text-white">
            <div className="flex bg-[#f7f8fa] min-h-screen">
                <Sidebar />

                <main className="flex-1 p-5 sm:p-10 overflow-y-auto">
                    <Header />

                    <section className="mt-10">
                        <LoginData />
                    </section>

                    <section className="mt-10">
                        <MarketingDashboard />
                    </section>

                    <section className="mt-10">
                        <RoomCard />
                    </section>
                    <section className="mt-10">
                        <BookingsDashboard />
                    </section>

                </main>
            </div>
        </div>
    );
}
