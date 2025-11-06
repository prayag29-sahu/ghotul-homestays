import express from "express";
import { randomUUID } from "crypto";
import dotenv from "dotenv";
import admin from "../config/firebaseAdmin.js"; // ✅ adjust path as per your backend folder
import { sendEmail } from "../lib/brevo.js"; // ✅ same, adjust if needed

dotenv.config();

const router = express.Router();

// POST /api/requestSignup
router.post("/landingpage", async (req, res) => {
    try {
        const { email, name, password } = req.body ?? {};

        if (!email || !password) {
            return res.status(400).json({ success: false, error: "Missing email or password" });
        }

        // Basic email format validation
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ success: false, error: "Invalid email format" });
        }

        // Check if user already exists in Firebase
        try {
            const existing = await admin.auth().getUserByEmail(email);
            if (existing) {
                return res.status(400).json({ success: false, error: "Email already registered. Please log in." });
            }
        } catch (err: any) {
            // Ignore if user-not-found
            if (err.code && err.code !== "auth/user-not-found") {
                console.error("Error checking existing user:", err);
                return res.status(500).json({ success: false, error: "Server error" });
            }
        }

        // Create disabled user (until email verified)
        const userRecord = await admin.auth().createUser({
            email,
            password,
            displayName: name || undefined,
            disabled: true,
        });

        // Generate verification token
        const token = randomUUID();
        const db = admin.firestore();
        const tokenDocRef = db.collection("signupRequests").doc(token);

        const now = admin.firestore.FieldValue.serverTimestamp();
        const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24h

        await tokenDocRef.set({
            uid: userRecord.uid,
            email,
            name: name || "",
            createdAt: now,
            expiresAt: admin.firestore.Timestamp.fromDate(expiresAt),
        });

        // Verification link
        const base = process.env.FRONTEND_URL || "https://ghotulstays.com";
        const verificationLink = `${base}/verify?token=${token}`;

        // Email content
        const subject = "Verify your email for Ghotul Homestays";
        const html = `
      <div style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color:#f4f4f4; padding: 40px 0; margin:0;">
        <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
          <tr>
            <td align="center" style="padding: 30px 0; background-color:#8B3B0F;">
              <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" alt="Ghotul Homestays Logo" width="80" style="display:block;margin-bottom:10px;" />
              <h1 style="color:#fff; margin:0; font-size:22px;">Welcome to Ghotul Homestays</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 30px; color:#333;">
              <p style="font-size:16px; margin-bottom:12px;">Hello <strong>${name || "Guest"}</strong>,</p>
              <p style="font-size:15px; line-height:1.6; margin-bottom:20px;">
                Thank you for joining <strong>Ghotul Homestays</strong>!  
                Please verify your email address to activate your account and start booking authentic tribal stays and cultural experiences.
              </p>
              <div style="text-align:center; margin:30px 0;">
                <a href="${verificationLink}"
                  style="background-color:#8B3B0F;color:#fff;padding:14px 28px;border-radius:6px;
                  text-decoration:none;font-size:16px;font-weight:bold;display:inline-block;">
                  ✅ Verify Email
                </a>
              </div>
              <p style="font-size:14px; color:#555; line-height:1.6;">
                If you didn’t request this verification, please ignore this email.
              </p>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:20px; background-color:#f9f9f9; color:#999; font-size:13px;">
              <p style="margin:4px 0;">© ${new Date().getFullYear()} Ghotul Homestays. All rights reserved.</p>
              <p style="margin:4px 0;">A tribal-inspired stay experience from Chhattisgarh, India 🌿</p>
            </td>
          </tr>
        </table>
      </div>
    `;

        // Send email via Brevo
        await sendEmail(email, name || "User", subject, html);

        res.status(200).json({ success: true });
    } catch (error: any) {
        console.error("requestSignup error:", error);
        res.status(500).json({ success: false, error: error.message || "Internal server error" });
    }
});

export default router;
