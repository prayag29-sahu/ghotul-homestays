import dotenv from "dotenv";
import fetch from "node-fetch";
import { Request, Response } from "express";

dotenv.config();

// ✅ Controller: Handle contact form submission
export const sendContactMessage = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, lastName, email, contact, message } = req.body;

        // ✅ Validate required fields
        if (!name || !email || !message) {
            res.status(400).json({
                type: "error",
                text: "Please fill in all required fields.",
            });
            return;
        }

        // ✅ Environment variables
        const BREVO_API_KEY = process.env.BREVO_API_KEY;
        const TO_EMAIL = process.env.TO_EMAIL;
        const FROM_EMAIL = process.env.FROM_EMAIL;
        const FROM_NAME = process.env.FROM_NAME;

        if (!BREVO_API_KEY || !TO_EMAIL || !FROM_EMAIL || !FROM_NAME) {
            console.error("❌ Missing environment variables for Brevo email setup");
            res.status(500).json({
                type: "error",
                text: "Email configuration missing on server.",
            });
            return;
        }

        // ✅ Compose Email
        const subject = "📩 New Contact Form Submission - Ghotul Homestays";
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
                    <p><strong>👤 First Name:</strong> ${name}</p>
                    <p><strong>👥 Last Name:</strong> ${lastName || "N/A"}</p>
                    <p><strong>📧 Email:</strong> ${email}</p>
                    <p><strong>📞 Phone:</strong> ${contact || "N/A"}</p>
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

        // ✅ Send via Brevo API
        const response = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                "accept": "application/json",
                "api-key": BREVO_API_KEY,
                "content-type": "application/json",
            },
            body: JSON.stringify({
                sender: { name: FROM_NAME, email: FROM_EMAIL },
                to: [{ email: TO_EMAIL }],
                subject,
                htmlContent: emailContent,
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("❌ Brevo API Error:", errorText);
            res.status(500).json({
                type: "error",
                text: "Failed to send email, please try again later.",
            });
            return;
        }

        // ✅ Success
        res.status(200).json({
            type: "success",
            text: "Message sent successfully!",
        });
    } catch (error) {
        console.error("❌ Contact Form Error:", error);
        res.status(500).json({
            type: "error",
            text: "Something went wrong, please try again.",
        });
    }
};
