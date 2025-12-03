import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import admin from "../config/firebaseAdmin";

export const verifySignup = async (req: Request, res: Response) => {
    try {
        const token = req.query.token as string;

        if (!token) {
            return res.status(400).json({ success: false, message: "Missing token" });
        }

        /* --------------------------------------------------
           Fetch token details from DB
        -------------------------------------------------- */
        const { data, error } = await supabase
            .from("signup_requests")
            .select("*")
            .eq("token", token)
            .single();

        if (error || !data) {
            return res.status(400).json({ success: false, message: "Invalid token" });
        }

        if (data.verified) {
            return res.json({ success: true, message: "Email already verified" });
        }

        if (new Date(data.expires_at) < new Date()) {
            return res.status(400).json({ success: false, message: "Token expired" });
        }

        /* --------------------------------------------------
           Enable Firebase User
        -------------------------------------------------- */
        await admin.auth().updateUser(data.uid, { disabled: false });

        /* --------------------------------------------------
           Update DB → verified = true
        -------------------------------------------------- */
        await supabase
            .from("signup_requests")
            .update({ verified: true })
            .eq("token", token);

        return res.json({ success: true, message: "Email verified successfully" });

    } catch (err: any) {
        console.error("verifySignup error:", err);
        return res.status(500).json({ success: false, message: "Server error", error: err.message });
    }
};
