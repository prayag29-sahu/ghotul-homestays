import { Request, Response } from "express";
import { supabase } from "../config/supabase";

export const getAllGuests = async (_req: Request, res: Response) => {
    try {
        const { data, error } = await supabase.rpc("get_all_guests");
        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        return res.status(500).json({ success: false, message: err.message });
    }
};

export const getGuestDetails = async (req: Request, res: Response) => {
    try {
        const email = req.params.email;

        const bookings = await supabase
            .from("bookings")
            .select("*")
            .eq("email", email)
            .order("created_at", { ascending: false });

        if (!bookings.data?.length)
            return res.json({ success: false, message: "Guest not found" });

        const totalSpent = bookings.data.reduce(
            (sum, b) => sum + Number(b.total_price || 0),
            0
        );

        const profile = {
            name: bookings.data[0].first_name + " " + bookings.data[0].last_name,
            email,
            phone: bookings.data[0].phone || "",
            lastVisit: bookings.data[0].created_at,
            totalBookings: bookings.data.length,
            totalSpent
        };

        return res.json({
            success: true,
            data: { profile, bookings: bookings.data }
        });
    } catch (err: any) {
        return res.status(500).json({ success: false, message: err.message });
    }
};
