import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import { createClient } from '@supabase/supabase-js';


/* ----------------------------------------------
   UNIVERSAL PARSER (Handles email/userId safely)
---------------------------------------------- */
function parseIdentity(req: Request) {
    const email =
        (req.query.email as string) ||
        (req.body.email as string) ||
        null;

    const userId =
        (req.query.userId as string) ||
        (req.query.uid as string) ||
        (req.body.userId as string) ||
        null;

    return {
        email: email?.toLowerCase().trim() || null,
        userId: userId?.trim() || null,
    };
}

/* ---------------------------------------------
   Get Single User (Profile)
--------------------------------------------- */
export const getUser = async (req: Request, res: Response) => {
    try {
        const { email, userId } = parseIdentity(req);
        if (!email && !userId)
            return res.status(400).json({ success: false, error: "email or userId required" });

        const baseQuery = supabase.from("users").select("*");

        let finalQuery;
        if (email) {
            finalQuery = baseQuery.eq("email", email as string);
        } else {
            finalQuery = baseQuery.eq("uid", userId as string);
        }

        const { data, error } = await finalQuery.single();

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("GET USER ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

/* ---------------------------------------------
   UPDATE USER PROFILE
--------------------------------------------- */
export const updateUser = async (req: Request, res: Response) => {
    try {
        const { email, userId } = parseIdentity(req);
        if (!email && !userId)
            return res.status(400).json({ success: false, error: "email/userId required" });

        const payload = req.body;
        payload.updated_at = new Date().toISOString();

        const baseQuery = supabase.from("users").select("*");

        let finalQuery;
        if (email) {
            finalQuery = baseQuery.eq("email", email as string);
        } else {
            finalQuery = baseQuery.eq("uid", userId as string);
        }

        const { data, error } = await finalQuery.single();


        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("UPDATE USER ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

/* ---------------------------------------------
   GET USER BOOKINGS (ALL TYPES)
--------------------------------------------- */
export const getUserBookings = async (req: Request, res: Response) => {
    try {
        const { email } = parseIdentity(req);
        if (!email) return res.status(400).json({ success: false, error: "email required" });

        const { data, error } = await supabase
            .from("bookings")
            .select("*")
            .eq("email", email)
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("USER BOOKINGS ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

/* ---------------------------------------------
   USER PAYMENTS
--------------------------------------------- */
export const getUserPayments = async (req: Request, res: Response) => {
    try {
        const { email } = parseIdentity(req);
        if (!email) return res.status(400).json({ success: false, error: "email required" });

        const { data, error } = await supabase
            .from("bookings")
            .select("payment_status,total_price,razorpay_order_id,razorpay_payment_id,created_at")
            .eq("email", email)
            .not("payment_status", "eq", null)
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("USER PAYMENTS ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

/* ---------------------------------------------
   NOTIFICATIONS LIST
--------------------------------------------- */
export const getUserNotifications = async (req: Request, res: Response) => {
    try {
        const { email } = parseIdentity(req);
        if (!email) return res.status(400).json({ success: false, error: "email required" });

        const { data, error } = await supabase
            .from("notifications")
            .select("*")
            .eq("email", email)
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("NOTIFICATION ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

/* ---------------------------------------------
   MARK NOTIFICATION AS READ
--------------------------------------------- */
export const markNotificationRead = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;

        const { error } = await supabase
            .from("notifications")
            .update({ read: true })
            .eq("id", id);

        if (error) throw error;

        return res.json({ success: true });
    } catch (err: any) {
        console.error("READ NOTIFICATION ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

/* ---------------------------------------------
   TOGGLE TWO-FACTOR AUTH
--------------------------------------------- */
export const toggleTwoFactor = async (req: Request, res: Response) => {
    try {
        const { email } = parseIdentity(req);
        if (!email) return res.status(400).json({ success: false, error: "email required" });

        const { twoFactor } = req.body;

        const { data, error } = await supabase
            .from("users")
            .update({ two_factor: !!twoFactor })
            .eq("email", email)
            .select()
            .single();

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("2FA ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};
