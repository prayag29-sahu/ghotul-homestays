import { Request, Response } from "express";
import { supabase } from "../config/supabase";

export const getRevenueStats = async (_req: Request, res: Response) => {
    try {
        const today = new Date().toISOString().split("T")[0];

        // 1️⃣ Total revenue
        const totalRevQuery = await supabase
            .from("bookings")
            .select("total_price")
            .eq("payment_status", "paid");

        const totalRevenue = totalRevQuery.data?.reduce((sum, b) => sum + Number(b.total_price), 0) || 0;

        // 2️⃣ Today revenue
        const todayRevQuery = await supabase
            .from("bookings")
            .select("total_price")
            .eq("payment_status", "paid")
            .gte("created_at", `${today}T00:00:00`)
            .lte("created_at", `${today}T23:59:59`);

        const todayRevenue = todayRevQuery.data?.reduce((sum, b) => sum + Number(b.total_price), 0) || 0;

        // 3️⃣ Monthly revenue
        const monthStart = today.slice(0, 7) + "-01";

        const monthlyQuery = await supabase
            .from("bookings")
            .select("total_price")
            .eq("payment_status", "paid")
            .gte("created_at", `${monthStart}T00:00:00`);

        const monthlyRevenue = monthlyQuery.data?.reduce((sum, b) => sum + Number(b.total_price), 0) || 0;

        // 4️⃣ Payment count stats
        const paidCount = totalRevQuery.data?.length || 0;
        const totalBookings = (await supabase.from("bookings").select("id")).data?.length || 0;

        return res.json({
            success: true,
            data: {
                totalRevenue,
                todayRevenue,
                monthlyRevenue,
                paidCount,
                totalBookings
            }
        });

    } catch (err: any) {
        console.error("REVENUE ERROR:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch revenue stats",
            error: err.message
        });
    }
};
