import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const SENDER_EMAIL = "ghotulind@gmail.com";
const OWNER_EMAIL = process.env.OWNER_EMAIL || "ghotulind@gmail.com";
const BASE_URL = process.env.BASE_URL || "https://ghotulstays.com";
// const BASE_URL = "http://localhost:3000";

/* ======================================================
   Helper → generate 6-digit OTP
====================================================== */
function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

/* ======================================================
   📩 SEND OTP
====================================================== */
export const sendOtp = async (req: Request, res: Response) => {
    try {
        const { email, username, uid } = req.body;

        if (!email || !uid) {
            return res.status(400).json({ success: false, message: "email & uid required" });
        }

        const otp = generateOtp();
        const expiry = new Date(Date.now() + 5 * 60 * 1000).toISOString(); // 5 min

        // UPSERT (existing uid/email update)
        const { data, error } = await supabase
            .from("email_verifications")
            .upsert(
                {
                    email: email.toLowerCase(),
                    username: username || email.split("@")[0],
                    uid,
                    otp,
                    otp_expires: expiry,
                    verified: false,
                    updated_at: new Date().toISOString(),
                },
                { onConflict: "uid" }
            )
            .select()
            .single();

        if (error) throw error;

        /* --------------------------
           SEND EMAIL (Brevo)
        --------------------------- */
        await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                accept: "application/json",
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                sender: { name: "Ghotul Homestays", email: SENDER_EMAIL },
                to: [{ email }],
                subject: "Your Ghotul OTP Verification Code",

                htmlContent: `
        <div style="font-family:Arial,Helvetica,sans-serif;background:#f7f7f7;padding:20px 0;">
          <table align="center" width="100%" style="max-width:600px;background:#fff;border-radius:8px;overflow:hidden;">
            <tr>
              <td align="center" style="background:#8B3B0F;padding:18px;">
                <img src="${BASE_URL}/Images/ghotul-logo.png" alt="Ghotul" width="80" style="display:block;margin-bottom:8px;" />
                <h2 style="color:#fff;margin:0;">Ghotul Homestays</h2>
              </td>
            </tr>
            <tr>
              <td style="padding:20px;color:#333;">
                <p>Hi <strong>${username}</strong>,</p>
                <p>Use the code below to verify your email. This code will expire in 10 minutes.</p>
                <div style="text-align:center;margin:20px 0;">
                  <div style="display:inline-block;padding:16px 24px;border-radius:8px;background:#f3f0ec;font-size:28px;letter-spacing:6px;color:#8B3B0F;font-weight:700;">
                    ${otp}
                  </div>
                </div>
                <p style="font-size:13px;color:#666;">If you did not request this, ignore this email.</p>
              </td>
            </tr>
          </table>
        </div>
      `,
            }),
        });
        const adminMessage = {
            sender: { name: "Ghotul Registration Bot", email: OWNER_EMAIL },
            to: [{ email: OWNER_EMAIL }],
            subject: "🆕 New User Requested Verification OTP",
            htmlContent: `
        <div style="font-family:Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
          <table align="center" width="100%" cellpadding="0" cellspacing="0" 
            style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;">
            <tr>
              <td align="center" style="background-color:#8B3B0F;padding:20px 0;">
                <img src="${BASE_URL}/Images/ghotul-logo.png" width="90" />
                <h1 style="color:#fff;font-size:22px;margin:0;">New OTP Request</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:30px;color:#333;">
                <p>Name: ${username}</p>
                <p>Email: ${email}</p>
                <p>UID: ${uid}</p>
                <p>OTP: ${otp}</p>
                <p>Expires At: ${expiry}</p>
              </td>
            </tr>
          </table>
        </div>
      `,
        };

        return res.json({ success: true, message: "OTP sent successfully", data });
    } catch (err: any) {
        console.error("SEND OTP ERROR:", err);
        res.status(500).json({ success: false, message: "Failed to send OTP", error: err.message });
    }
};

/* ======================================================
   ✔ VERIFY OTP
====================================================== */
export const verifyOtp = async (req: Request, res: Response) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ success: false, message: "email & otp required" });
        }

        const { data: row, error } = await supabase
            .from("email_verifications")
            .select("*")
            .eq("email", email.toLowerCase())
            .single();

        if (error || !row) {
            return res.status(400).json({ success: false, message: "User not found" });
        }

        // OTP mismatch
        if (row.otp !== otp) {
            return res.status(400).json({ success: false, message: "Invalid OTP" });
        }

        // OTP expiry check
        if (new Date(row.otp_expires) < new Date()) {
            return res.status(400).json({ success: false, message: "OTP expired" });
        }

        // Update verified = true
        const { error: updateErr } = await supabase
            .from("email_verifications")
            .update({
                verified: true,
                otp: null,
                otp_expires: null,
                updated_at: new Date().toISOString()
            })
            .eq("email", row.email);

        if (updateErr) throw updateErr;

        return res.json({ success: true, message: "OTP Verified Successfully" });
    } catch (err: any) {
        console.error("VERIFY OTP ERROR:", err);
        res.status(500).json({ success: false, message: "Failed to verify OTP", error: err.message });
    }
};

/* ======================================================
   🔍 Get Pending Users (verified = false)
====================================================== */
export const getAllPendingUsers = async (_req: Request, res: Response) => {
    try {
        const { data, error } = await supabase
            .from("email_verifications")
            .select("*")
            .eq("verified", false)
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("PENDING USERS ERROR:", err);
        res.status(500).json({ success: false, message: err.message });
    }
};

/* ======================================================
   ✔ Get Verified Users
====================================================== */
export const getAllVerifiedUsers = async (_req: Request, res: Response) => {
    try {
        const { data, error } = await supabase
            .from("email_verifications")
            .select("*")
            .eq("verified", true)
            .order("updated_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("VERIFIED USERS ERROR:", err);
        res.status(500).json({ success: false, message: err.message });
    }
};

/* ======================================================
   ✔ Get All (Admin)
====================================================== */
export const getAllEmailVerifications = async (_req: Request, res: Response) => {
    try {
        const { data, error } = await supabase
            .from("email_verifications")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("ALL EMAIL VERIFICATIONS ERROR:", err);
        res.status(500).json({ success: false, message: err.message });
    }
};
