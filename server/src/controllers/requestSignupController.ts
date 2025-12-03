import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import { randomUUID } from "crypto";
import admin from "../config/firebaseAdmin";
import { sendEmail } from "../lib/brevo";
import dotenv from "dotenv";

dotenv.config();

/* ======================================================
   POST /api/requestSignup
====================================================== */
export const requestSignup = async (req: Request, res: Response) => {
    try {
        const { email, name, password } = req.body ?? {};

        if (!email || !password) {
            return res.status(400).json({ success: false, error: "Missing email or password" });
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ success: false, error: "Invalid email format" });
        }

        /* ----------------------------------------------------
           1️⃣ Check Firebase user exists?
        ----------------------------------------------------- */
        try {
            const existingUser = await admin.auth().getUserByEmail(email);
            if (existingUser) {
                return res.status(400).json({ success: false, error: "Email already registered" });
            }
        } catch (err: any) {
            if (err.code !== "auth/user-not-found") {
                console.error("Firebase check error:", err);
                return res.status(500).json({ success: false, error: "Server error" });
            }
        }

        /* ----------------------------------------------------
           2️⃣ Firebase create user (disabled = true)
        ----------------------------------------------------- */
        const userRecord = await admin.auth().createUser({
            email,
            password,
            displayName: name || "",
            disabled: true,
        });

        /* ----------------------------------------------------
           3️⃣ Create verification token
        ----------------------------------------------------- */
        const token = randomUUID();
        const expires = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24 hours

        const { error: insertErr } = await supabase
            .from("signup_requests")
            .insert({
                token,
                uid: userRecord.uid,
                email: email.toLowerCase(),
                name: name || "",
                expires_at: expires.toISOString(),
            });

        if (insertErr) {
            console.error("DB insert error:", insertErr);
            return res.status(500).json({ success: false, error: "Failed to store token" });
        }

        /* ----------------------------------------------------
           4️⃣ Compose verification link
        ----------------------------------------------------- */
        const baseUrl = process.env.FRONTEND_URL || "https://ghotulstays.com";
        const verifyUrl = `${baseUrl}/verify?token=${token}`;

        /* ----------------------------------------------------
           5️⃣ Send Email via Brevo
        ----------------------------------------------------- */
        await sendEmail(
            email,
            name || "User",
            "Verify your email - Ghotul Homestays",
            `
            <h2>Verify Your Email</h2>
            <p>Click the button below to activate your account:</p>
            <a href="${verifyUrl}" style="background:#8B3B0F;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;">
                Verify Email
            </a>
            <p>This link expires in 12 hours.</p>
            `
        );

        return res.json({ success: true, message: "Verification email sent" });

    } catch (err: any) {
        console.error("requestSignup error:", err);
        return res.status(500).json({ success: false, error: err.message || "Server error" });
    }
};
