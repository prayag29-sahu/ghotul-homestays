import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

/**
 * 📩 Handle landing inquiry form
 * Save → Email Owner → Email User
 */
export const sendLandingInquiry = async (req: Request, res: Response) => {
    try {
        const {
            name,
            phone,
            roomType,
            persons,
            message,
            utm_source,
            utm_medium,
            utm_campaign,
            utm_keyword,
        } = req.body;

        if (!name || !phone) {
            return res.status(400).json({ success: false, message: "Name + phone required" });
        }

        // 1️⃣ SAVE IN POSTGRESQL
        const { data: savedData, error: dbError } = await supabase
            .from("landing_inquiries")
            .insert([
                {
                    name,
                    phone,
                    room_type: roomType,
                    persons,
                    message,
                    utm_source,
                    utm_medium,
                    utm_campaign,
                    utm_keyword,
                },
            ])
            .select()
            .single();

        if (dbError) throw dbError;

        console.log("Inquiry saved:", savedData.id);

        // -------------------------------
        // 2️⃣ OWNER EMAIL (with UTM details)
        // -------------------------------
        const ownerEmailBody = {
            sender: { name: "Ghotul Website", email: OWNER_EMAIL },
            to: [{ email: OWNER_EMAIL }],
            subject: `📩 New Inquiry from ${name}`,
            htmlContent: `
                <div style="font-family:Segoe UI;background:#fdfbf8;padding:20px;">
                    <h2 style="color:#8B3B0F;">New Landing Inquiry</h2>
                    <p><b>Name:</b> ${name}</p>
                    <p><b>Phone:</b> ${phone}</p>
                    <p><b>Room Type:</b> ${roomType || "N/A"}</p>
                    <p><b>Guests:</b> ${persons}</p>
                    <p><b>Message:</b> ${message || "N/A"}</p>
                    <hr />
                    <h3>🔍 UTM Tracking</h3>
                    <p><b>Source:</b> ${utm_source || "N/A"}</p>
                    <p><b>Medium:</b> ${utm_medium || "N/A"}</p>
                    <p><b>Campaign:</b> ${utm_campaign || "N/A"}</p>
                    <p><b>Keyword:</b> ${utm_keyword || "N/A"}</p>
                    <hr/>
                    <p>Inquiry ID: ${savedData.id}</p>
                </div>
            `,
        };

        const ownerEmailRes = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(ownerEmailBody),
        });

        const ownerEmailResult = await ownerEmailRes.json();
        console.log("Owner Email Sent:", ownerEmailResult);


        // -------------------------------------
        // 3️⃣ USER AUTO THANK YOU EMAIL
        // -------------------------------------
        const userEmailRes = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
                to: [{ email: `${phone}@example.com` }], // user phone → fallback email
                subject: "🌿 We received your inquiry!",
                htmlContent: `
                    <div style="font-family:Segoe UI;padding:20px;background:#fffaf3;">
                        <h2 style="color:#8B3B0F;">Thank you, ${name}! 🌿</h2>
                        <p>Your inquiry has been received. Our team will reach out shortly.</p>
                        <p>Referral: <b>${utm_source || "Direct"}</b></p>
                        <a href="https://ghotulstays.com"
                           style="background:#8B3B0F;color:#fff;padding:10px 20px;
                                  border-radius:8px;text-decoration:none;">
                           Visit Website
                        </a>
                    </div>
                `,
            }),
        });

        console.log("User email sent");

        return res.json({
            success: true,
            message: "Saved + Emails sent",
            inquiryId: savedData.id,
        });
    } catch (err: any) {
        console.error("Landing Inquiry Error:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};


/**
 * 📊 Admin dashboard – fetch all inquiries
 */
export const getAllInquiries = async (_req: Request, res: Response) => {
    try {
        const { data, error } = await supabase
            .from("landing_inquiries")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("Inquiry fetch error:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};
