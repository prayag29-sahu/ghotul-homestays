import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import fetch from "node-fetch";

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

/**
 * POST /api/contact
 * Save contact message + send owner email + send user thank you email
 */
export const sendContactMessage = async (req: Request, res: Response) => {
    try {
        const {
            fullName,
            email,
            phone,
            subject,
            message,
            sourcePage,
            utm_source,
            utm_medium,
            utm_campaign,
            utm_term,
            utm_content,
            geo_location
        } = req.body;

        if (!email || !message) {
            return res.status(400).json({ success: false, message: "Email & message required" });
        }

        const ip = req.ip;
        const userAgent = req.headers["user-agent"] || "";

        /* ---------------------------------------------------
          1️⃣ Save message in PostgreSQL
        --------------------------------------------------- */

        const payload = {
            full_name: fullName,
            email,
            phone,
            subject,
            message,
            source_page: sourcePage || null,

            utm_source,
            utm_medium,
            utm_campaign,
            utm_term,
            utm_content,

            ip_address: ip,
            user_agent: userAgent,
            geo_location: geo_location || {},

            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };

        const { data, error } = await supabase
            .from("contact_messages")
            .insert([payload])
            .select()
            .single();

        if (error) throw error;

        console.log("📨 Contact saved →", data);
        const emailContent = `
          <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
            <table align="center" width="100%" cellpadding="0" cellspacing="0" 
              style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;
                     box-shadow:0 4px 20px rgba(0,0,0,0.1);">
              
              <tr>
                <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
                  <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" 
                       alt="Ghotul Homestays Logo" width="90" style="display:block;margin-bottom:10px;" />
                  <h1 style="color:#fff;font-size:22px;margin:0;">New Contact Form Submission</h1>
                </td>
              </tr>
              
              <tr>
                <td style="padding:30px;color:#333;">
                  <p>Hello <strong>Ghotul Team</strong> 👋,</p>
                  <p>A new user has submitted the contact form on <strong>Ghotul Homestays</strong>.</p>

                  <div style="background-color:#f9f9f9;border:1px solid #eee;padding:20px;border-radius:10px;margin:20px 0;">
                    <h3 style="color:#8B3B0F;margin-bottom:10px;">🧾 Contact Details</h3>
                    <p><strong>👤 First Name:</strong> ${fullName || "Not provided"}</p>
                    <p><strong>📧 Email:</strong> ${email}</p>
                    <p><strong>📞 Phone:</strong> ${phone || "Not provided"}</p>
                     <p><strong>Subject:</strong> ${subject || "Not provided"}</p>
          <p><strong>Message:</strong> ${message}</p>

          <h3>Tracking Information</h3>
          <p><b>Source Page:</b> ${sourcePage || "Unknown"}</p>
          <p><b>UTM Source:</b> ${utm_source || "N/A"}</p>
          <p><b>UTM Campaign:</b> ${utm_campaign || "N/A"}</p>
          <p><b>IP:</b> ${ip}</p>
          <p><b>User Agent:</b> ${userAgent}</p>
                    <hr style="border:none;border-top:1px solid #ddd;margin:10px 0;">
                    <p><strong>💬 Message:</strong></p>
                    <p style="background:#fff;padding:10px;border-radius:6px;border:1px solid #eee;font-style:italic;">
                      ${message}
                    </p>
                  </div>

                  <div style="text-align:center;margin:30px 0;">
                    <a href="mailto:${email}" 
                      style="background-color:#8B3B0F;color:#fff;padding:14px 30px;border-radius:6px;
                             text-decoration:none;font-size:16px;font-weight:bold;display:inline-block;">
                      📬 Reply Now
                    </a>
                  </div>
                </td>
              </tr>
              
              <tr>
                <td align="center" style="background-color:#f9f9f9;padding:20px;color:#777;font-size:13px;">
                  <p>📍 Ghotul Backpackers Hostel Ganeshguri, Zoo Road, Guwahati – 781005, Assam, India</p>
                  <p>📧 ghotulind@gmail.com | 📞 +91 9365737060</p>
                  <div style="margin-top:10px;">
                    <a href="https://instagram.com/ghotulstays" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Instagram</a> |
                    <a href="https://ghotulstays.com" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Website</a>
                  </div>
                  <p style="margin-top:10px;color:#aaa;">© ${new Date().getFullYear()} Ghotul Homestays. All rights reserved.</p>
                </td>
              </tr>
            </table>
          </div>
        `;
        /* ---------------------------------------------------
          2️⃣ Send Email to Owner
        --------------------------------------------------- */

        const ownerEmail = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                accept: "application/json",
                "api-key": BREVO_API_KEY,
            },
            body: JSON.stringify({
                sender: { name: "Ghotul Website", email: OWNER_EMAIL },
                to: [{ email: OWNER_EMAIL }],
                subject: `📩 New Contact Message from ${fullName || email}`,
                htmlContent: emailContent
            })
        });

        const ownerEmailResult = await ownerEmail.json();
        console.log("📧 Owner email sent →", ownerEmailResult);

        /* ---------------------------------------------------
          3️⃣ Auto Thank You Email to User
        --------------------------------------------------- */

        const userEmailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                accept: "application/json",
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
                to: [{ email }],
                subject: "Thank You for Contacting Ghotul Homestays 🌿",
                htmlContent: `
          <h2>Thank You, ${fullName || ""}!</h2>
          <p>We have received your message and our team will reach out soon.</p>
          <p><b>Your Query:</b> ${message}</p>
          <br/>
          <p>Warm Regards,<br/>Ghotul Homestays</p>
        `,
            })
        });

        const userEmailResult = await userEmailResponse.json();
        console.log("📧 User email sent →", userEmailResult);

        return res.json({
            success: true,
            message: "Message saved + emails sent",
            data,
        });

    } catch (err: any) {
        console.error("❌ CONTACT ERROR:", err);

        return res.status(500).json({
            success: false,
            message: "Contact request failed",
            error: err.message
        });
    }
};
