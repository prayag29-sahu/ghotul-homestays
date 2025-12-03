import { Request, Response } from "express";
import { supabase } from "../config/supabase";

/**
 * 📊 Get full admin dashboard statistics
 * - Total rooms
 * - Total bookings
 * - Total revenue
 * - Total users (verified + pending)
 */
export const getDashboardSummary = async (_req: Request, res: Response) => {
    try {
        /* -----------------------------
           1️⃣ TOTAL ROOMS
        ----------------------------- */
        const { count: totalRooms, error: roomError } = await supabase
            .from("rooms")
            .select("*", { count: "exact", head: true })
            .eq("is_deleted", false);

        if (roomError) throw roomError;


        /* -----------------------------
           2️⃣ TOTAL BOOKINGS
        ----------------------------- */
        const { count: totalBookings, error: bookingError } = await supabase
            .from("bookings")
            .select("*", { count: "exact", head: true });

        if (bookingError) throw bookingError;


        /* -----------------------------
           3️⃣ TOTAL USERS 
           (verified + pending signups)
        ----------------------------- */
        const { count: verifiedUsers, error: userError } = await supabase
            .from("users")
            .select("*", { count: "exact", head: true });

        if (userError) throw userError;

        const { count: pendingUsers, error: signupError } = await supabase
            .from("request_signup")
            .select("*", { count: "exact", head: true });

        if (signupError) throw signupError;

        const totalUsers = Number(verifiedUsers || 0) + Number(pendingUsers || 0);


        /* -----------------------------
           4️⃣ TOTAL REVENUE  
           Sum all paid booking total_price
        ----------------------------- */
        const { data: revenueAgg, error: revenueError } = await supabase
            .from("bookings")
            .select("total_price, payment_status");

        if (revenueError) throw revenueError;

        let totalRevenue = 0;

        revenueAgg?.forEach((row) => {
            if (row.payment_status === "paid" && row.total_price) {
                totalRevenue += Number(row.total_price);
            }
        });


        /* -----------------------------
           FINAL RESPONSE
        ----------------------------- */
        return res.json({
            success: true,
            data: {
                rooms: totalRooms || 0,
                bookings: totalBookings || 0,
                users: totalUsers,
                revenue: totalRevenue,
            }
        });

    } catch (err: any) {
        console.error("🔥 Dashboard Summary Error:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to load dashboard summary",
            error: err.message
        });
    }
};
