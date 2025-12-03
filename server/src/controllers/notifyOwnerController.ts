import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import fetch from "node-fetch";

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

export const notifyOwner = async (req: Request, res: Response) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }

        // ------------------------------
        // 1️⃣ SAVE TO SUPABASE TABLE
        // ------------------------------
        const { error: insertError } = await supabase
            .from("owner_notifications")
            .insert([{
                type: "subscription",
                title: "New Email Subscription",
                message: `User subscribed using email: ${email}`,
                email,
                payload: { email }
            }]);

        if (insertError) throw insertError;

        // ------------------------------
        // 2️⃣ SEND EMAIL VIA BREVO
        // ------------------------------
        const response = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                "accept": "application/json",
                "api-key": BREVO_API_KEY,
                "content-type": "application/json",
            },

            body: JSON.stringify({
                sender: { name: "Ghotul Website", email: OWNER_EMAIL },
                to: [{ email: OWNER_EMAIL }],
                subject: "📩 New Email Subscription - Ghotul Website",
                htmlContent: `
        <div style="
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #f9f9f9;
          padding: 30px;
        ">
          <div style="
            max-width: 600px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            overflow: hidden;
            border-top: 6px solid #8B3B0F;
          ">
            <div style="text-align: center; padding: 25px 0; background: #fdf4ef;">
              <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" alt="Ghotul Logo" width="80" style="border-radius: 50%;" />
              <h2 style="color: #8B3B0F; margin-top: 10px;">Ghotul Homestays</h2>
              <p style="font-size: 14px; color: #555;">Connecting Culture, Comfort & Community</p>
            </div>

            <div style="padding: 30px;">
              <h3 style="color: #333; margin-bottom: 10px;">📬 New User Email Submission</h3>
              <p style="font-size: 15px; color: #444; margin-bottom: 15px;">
                You’ve received a new email submission from your website.
              </p>

              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="font-weight: bold; padding: 10px 0; width: 30%; color: #333;">Email Address:</td>
                  <td style="padding: 10px 0; color: #555;">${email}</td>
                </tr>
              </table>

              <p style="margin-top: 20px; font-size: 14px; color: #555;">
                Please reach out to the user if this email is related to booking, queries, or collaborations.
              </p>
            </div>

            <div style="background: #fdf4ef; text-align: center; padding: 15px 0;">
              <p style="font-size: 13px; color: #777;">
                © ${new Date().getFullYear()} Ghotul Homestays. All Rights Reserved.<br/>
                <a href="https://ghotulstays.com" style="color: #8B3B0F; text-decoration: none;">Visit Our Website</a>
              </p>
            </div>
          </div>
        </div>
        `,
            }),
        });

        const result = await response.json();
        console.log("Brevo response:", result);

        return res.status(200).json({
            success: true,
            message: "Email sent & stored in DB successfully"
        });

    } catch (error: any) {
        console.error("notifyOwner Error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};


export const getOwnerNotifications = async (_req: Request, res: Response) => {
    try {
        const { data, error } = await supabase
            .from("owner_notifications")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("Fetch Notifications Error:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};


export const markNotificationSeen = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;

        const { error } = await supabase
            .from("owner_notifications")
            .update({ seen: true })
            .eq("id", id);

        if (error) throw error;

        return res.json({ success: true });
    } catch (err: any) {
        console.error("Seen Error:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};
