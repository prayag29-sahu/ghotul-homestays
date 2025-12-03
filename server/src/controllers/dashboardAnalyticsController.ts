import { Request, Response } from "express";
import { supabase } from "../config/supabase";

export const getDashboardAnalytics = async (_req: Request, res: Response) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayISO = today.toISOString().split("T")[0]; // YYYY-MM-DD

        // 1️⃣ CHECK-INS TODAY
        const { count: checkins, error: c1 } = await supabase
            .from("bookings")
            .select("*", { count: "exact", head: true })
            .eq("check_in", todayISO)
            .eq("status", "upcoming");

        if (c1) throw c1;

        // 2️⃣ CHECK-OUTS TODAY
        const { count: checkouts, error: c2 } = await supabase
            .from("bookings")
            .select("*", { count: "exact", head: true })
            .eq("check_out", todayISO)
            .eq("status", "completed");

        if (c2) throw c2;

        // 3️⃣ EXTENDED BOOKINGS
        const { count: extended, error: c3 } = await supabase
            .from("bookings")
            .select("*", { count: "exact", head: true })
            .eq("payment_status", "extended");

        if (c3) throw c3;

        // 4️⃣ CANCELLED BOOKINGS
        const { count: cancelled, error: c4 } = await supabase
            .from("bookings")
            .select("*", { count: "exact", head: true })
            .eq("status", "cancelled");

        if (c4) throw c4;

        // 5️⃣ OCCUPANCY RATE
        // active_rooms
        const { count: totalRooms, error: r1 } = await supabase
            .from("rooms")
            .select("*", { count: "exact", head: true })
            .eq("status", "active")
            .eq("is_deleted", false);

        if (r1) throw r1;

        // booked rooms today
        const { count: occupiedToday, error: r2 } = await supabase
            .from("bookings")
            .select("*", { count: "exact", head: true })
            .eq("check_in", todayISO);

        if (r2) throw r2;

        const occupancyRate =
            totalRooms && occupiedToday
                ? Math.round((occupiedToday / totalRooms) * 100)
                : 0;

        // 6️⃣ AVAILABLE ROOMS TODAY
        const availableRooms = totalRooms - occupiedToday;

        // 7️⃣ GUEST COUNT TODAY
        const { data: guestsToday, error: g1 } = await supabase
            .from("bookings")
            .select("guest_count")
            .eq("check_in", todayISO);

        if (g1) throw g1;

        const totalGuestsToday = guestsToday.reduce(
            (sum, row) => sum + (row.guest_count || 1),
            0
        );

        // 8️⃣ UPCOMING ARRIVALS (Next 3 Days)
        const next3 = new Date();
        next3.setDate(today.getDate() + 3);
        const next3ISO = next3.toISOString().split("T")[0];

        const { count: upcomingArrivals, error: u1 } = await supabase
            .from("bookings")
            .select("*", { count: "exact", head: true })
            .gte("check_in", todayISO)
            .lte("check_in", next3ISO);

        if (u1) throw u1;

        // 9️⃣ BOOKINGS LAST 30 DAYS
        const last30 = new Date();
        last30.setDate(today.getDate() - 30);
        const last30ISO = last30.toISOString().split("T")[0];

        const { count: last30Bookings, error: l30 } = await supabase
            .from("bookings")
            .select("*", { count: "exact", head: true })
            .gte("created_at", last30ISO);

        if (l30) throw l30;

        // FINAL RESPONSE
        return res.json({
            success: true,
            data: {
                checkinsToday: checkins,
                checkoutsToday: checkouts,
                extended,
                cancelled,
                occupancyRate,
                totalRooms,
                availableRooms,
                totalGuestsToday,
                upcomingArrivals,
                last30Bookings,
            },
        });
    } catch (err: any) {
        console.error("🔥 Dashboard Analytics Error:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to load dashboard analytics",
            error: err.message,
        });
    }
};
