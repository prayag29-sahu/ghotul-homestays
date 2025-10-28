import dotenv from "dotenv";
import axios from "axios";
import { Request, Response } from "express";

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

// ✅ Send Verification Emails (User + Admin)
export const sendVerificationEmail = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, name, token } = req.body;

        if (!email || !name || !token) {
            res.status(400).json({ success: false, error: "Missing fields" });
            return;
        }

        const baseUrl = process.env.BASE_URL || "https://ghotulstays.com";
        // const verifyLink = `${baseUrl}/verify?token=${token}`;
        const verifyLink = `${baseUrl}/verify?email=${encodeURIComponent(email)}&token=${token}`;

        // ✅ Email to user
        const userMessage = {
            sender: { name: "Ghotul Team", email: OWNER_EMAIL },
            to: [{ email }],
            subject: "🔐 Verify Your Ghotul Homestays Account",
            htmlContent: `
                <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
                    <table align="center" width="100%" cellpadding="0" cellspacing="0"
                        style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;
                            box-shadow:0 4px 20px rgba(0,0,0,0.1);">
                        <tr>
                            <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
                                <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75"
                                    alt="Ghotul Homestays Logo" width="90" style="display:block;margin-bottom:10px;" />
                                <h1 style="color:#fff;font-size:22px;margin:0;">Verify Your Email</h1>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding:30px;color:#333;">
                                <p style="font-size:16px;margin-bottom:12px;">Hi <strong>${name}</strong>,</p>
                                <p style="font-size:15px;line-height:1.6;">
                                    Welcome to <strong>Ghotul Homestays</strong>! 🌿  
                                    Please verify your email address to activate your account.
                                </p>
                                <div style="text-align:center;margin:30px 0;">
                                    <a href="${verifyLink}"
                                        style="background-color:#8B3B0F;color:#fff;padding:14px 30px;border-radius:6px;
                                            text-decoration:none;font-size:16px;font-weight:bold;display:inline-block;">
                                        ✅ Verify My Email
                                    </a>
                                </div>
                                <p style="font-size:14px;color:#555;">If the button above doesn’t work, use this link:</p>
                                <p style="word-break:break-all;font-size:14px;color:#8B3B0F;margin:10px 0;">${verifyLink}</p>
                            </td>
                        </tr>
                        <tr>
                            <td align="center" style="background-color:#f9f9f9;padding:20px;color:#777;font-size:13px;">
                                <p>📍 Ghotul Backpackers Hostel Ganeshguri, Zoo Road, Guwahati – 781005, Assam, India</p>
                                <p>📧 ghotulind@gmail.com | 📞 +91 9365737060</p>
                            </td>
                        </tr>
                    </table>
                </div>
            `,
        };

        // ✅ Email to admin
        const adminMessage = {
            sender: { name: "Ghotul Registration Bot", email: OWNER_EMAIL },
            to: [{ email: OWNER_EMAIL }],
            subject: "New User Registered",
            htmlContent: `
                <div style="font-family:Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
                    <table align="center" width="100%" cellpadding="0" cellspacing="0" 
                        style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;
                            box-shadow:0 4px 20px rgba(0,0,0,0.1);">
                        <tr>
                            <td align="center" style="background-color:#8B3B0F;padding:20px 0;">
                                <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" 
                                    alt="Ghotul Homestays Logo" width="90" style="display:block;margin-bottom:10px;" />
                                <h1 style="color:#fff;font-size:22px;margin:0;">New User Registered</h1>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding:30px;color:#333;">
                                <p style="font-size:16px;">Hello Admin,</p>
                                <p>A new user has registered on <strong>Ghotul Homestays</strong>:</p>
                                <table width="100%" style="margin-top:20px;border-collapse:collapse;">
                                    <tr><td style="font-weight:bold;">Name:</td><td>${name}</td></tr>
                                    <tr><td style="font-weight:bold;">Email:</td><td>${email}</td></tr>
                                    <tr><td style="font-weight:bold;">Verification Token:</td><td>${token}</td></tr>
                                </table>
                            </td>
                        </tr>
                    </table>
                </div>
            `,
        };

        // ✅ Send both emails
        await Promise.all([
            axios.post("https://api.brevo.com/v3/smtp/email", userMessage, {
                headers: {
                    "api-key": BREVO_API_KEY,
                    "Content-Type": "application/json",
                },
            }),
            axios.post("https://api.brevo.com/v3/smtp/email", adminMessage, {
                headers: {
                    "api-key": BREVO_API_KEY,
                    "Content-Type": "application/json",
                },
            }),
        ]);

        res.status(200).json({ success: true, message: "Verification emails sent successfully ✅" });
    } catch (error: any) {
        console.error("❌ Email send error:", error.message);
        res.status(500).json({ success: false, error: error.message });
    }
};
