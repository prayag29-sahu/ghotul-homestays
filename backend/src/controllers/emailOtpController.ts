// backend/controllers/emailOtpController.ts
import dotenv from "dotenv";
import axios from "axios";
import { Request, Response } from "express";
import { db } from "../config/firebaseAdmin.js"; // your firebase admin export

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";
const BASE_URL = process.env.BASE_URL || "https://ghotulstays.com";

const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit
};

export const sendVerificationOtp = async (req: Request, res: Response) => {
    try {
        const { email, name, uid } = req.body;
        if (!email || !name || !uid) {
            res.status(400).json({ success: false, error: "Missing fields (email, name, uid required)" });
            return;
        }

        const otp = generateOtp();
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString(); // 5 minutes

        // Save/overwrite pending user doc (doc id = uid for easy lookup)
        await db.collection("pendingUsers").doc(uid).set({
            email,
            username: name,
            uid,
            otp,
            otpExpires: expiresAt,
            verified: false,
            createdAt: new Date().toISOString(),
        });

        // Prepare email HTML (simple, OTP-focused)
        const userMessage = {
            sender: { name: "Ghotul Team", email: OWNER_EMAIL },
            to: [{ email }],
            subject: "🔐 Your Ghotul Homestays verification code",
            htmlContent: `
        <div style="font-family:Arial,Helvetica,sans-serif;background:#f7f7f7;padding:30px 0;">
          <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:8px;overflow:hidden;">
            <tr>
              <td align="center" style="background:#8B3B0F;padding:20px;">
                <img src="${BASE_URL}/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" alt="Ghotul" width="80" style="display:block;margin-bottom:8px;" />
                <h2 style="color:#fff;margin:0;">Ghotul Homestays</h2>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;color:#333;">
                <p style="font-size:15px;margin:0 0 12px;">Hi <strong>${name}</strong>,</p>
                <p style="font-size:15px;margin:0 0 16px;">Use the verification code below to complete your account registration. This code will expire in 5 minutes.</p>
                <div style="text-align:center;margin:18px 0;">
                  <div style="display:inline-block;padding:18px 24px;border-radius:8px;background:#f3f0ec;border:1px solid #e6d9cf;font-size:32px;letter-spacing:6px;color:#8B3B0F;font-weight:700;">
                    ${otp}
                  </div>
                </div>
                <p style="font-size:13px;color:#666;margin-top:8px;">If you did not request this, please ignore this email.</p>
              </td>
            </tr>
            <tr>
              <td align="center" style="background:#f9f9f9;padding:14px;color:#777;font-size:13px;">
                <p>📍 Ghotul Backpackers Hostel Ganeshguri, Zoo Road, Guwahati – 781005, Assam, India</p>
                <p>📧 ghotulind@gmail.com | 📞 +91 9365737060</p>
              </td>
            </tr>
          </table>
        </div>
      `,
        };

        // Send via Brevo
        await axios.post("https://api.brevo.com/v3/smtp/email", userMessage, {
            headers: {
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json",
            },
        });

        return res.status(200).json({ success: true, message: "OTP sent" });
    } catch (error: any) {
        console.error("❌ sendVerificationOtp error:", error?.message || error);
        return res.status(500).json({ success: false, error: error?.message || "Internal Server Error" });
    }
};
