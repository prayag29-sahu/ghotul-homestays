/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @typescript-eslint/no-explicit-any */

// import { NextResponse } from "next/server";
// import axios from "axios";

// const BREVO_API_KEY = process.env.BREVO_API_KEY!;
// const OWNER_EMAIL = "ghotulind@gmail.com";

// export async function POST(req: Request) {
//   try {
//     const { email, name, token } = await req.json();

//     if (!email || !name || !token) {
//       return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 });
//     }

//     const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ghotulstays.cloud";
//     const verifyLink = `${baseUrl}/verify?token=${token}`;

//     // ✅ Email to user
//     const userMessage = {
//       sender: { name: "Ghotul Team", email: OWNER_EMAIL },
//       to: [{ email }],
//       subject: "🔐 Verify Your Ghotul Homestays Account",
//       htmlContent: `
//        <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
//     <table align="center" width="100%" cellpadding="0" cellspacing="0"
//       style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;
//              box-shadow:0 4px 20px rgba(0,0,0,0.1);">
      
//       <!-- Header -->
//       <tr>
//         <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
//           <img src="https://ghotulstays.cloud/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75"
//                alt="Ghotul Homestays Logo" width="90"
//                style="display:block;margin-bottom:10px;" />
//           <h1 style="color:#fff;font-size:22px;margin:0;">Verify Your Email</h1>
//         </td>
//       </tr>

//       <!-- Body -->
//       <tr>
//         <td style="padding:30px;color:#333;">
//           <p style="font-size:16px;margin-bottom:12px;">Hi <strong>${name}</strong>,</p>
//           <p style="font-size:15px;line-height:1.6;">
//             Welcome to <strong>Ghotul Homestays</strong>! 🌿  
//             To complete your registration and activate your account, please verify your email address.
//           </p>

//           <div style="text-align:center;margin:30px 0;">
//             <a href="${verifyLink}"
//               style="background-color:#8B3B0F;color:#fff;padding:14px 30px;border-radius:6px;
//                      text-decoration:none;font-size:16px;font-weight:bold;display:inline-block;">
//               ✅ Verify My Email
//             </a>
//           </div>

//           <p style="font-size:14px;line-height:1.6;color:#555;">
//             If the button above doesn’t work, you can also copy and paste this link into your browser:
//           </p>
//           <p style="word-break:break-all;font-size:14px;color:#8B3B0F;margin:10px 0;">
//             ${verifyLink}
//           </p>

//           <p style="font-size:14px;color:#555;">
//             If you didn’t create an account with <strong>Ghotul Homestays</strong>, please ignore this email.
//           </p>
//         </td>
//       </tr>

//       <!-- Footer -->
//       <tr>
//         <td align="center" style="background-color:#f9f9f9;padding:20px;color:#777;font-size:13px;">
//           <p style="margin:6px 0;">📍 Ghotul Backpackers Hostel Ganeshguri, Zoo Road, Guwahati – 781005, Assam, India</p>
//           <p style="margin:6px 0;">📧 ghotulind@gmail.com | 📞 +91 9365737060</p>

//           <div style="margin-top:10px;">
//             <a href="https://instagram.com/ghotulstays" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Instagram</a> |
//             <a href="https://ghotulstays.cloud" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Website</a>
//           </div>

//           <p style="margin-top:10px;color:#aaa;">
//             © ${new Date().getFullYear()} Ghotul Homestays. All rights reserved.
//           </p>
//         </td>
//       </tr>
//     </table>
//   </div>
//       `,
//     };

//     // ✅ Email to admin
//     const adminMessage = {
//       sender: { name: "Ghotul Registration Bot", email: OWNER_EMAIL },
//       to: [{ email: OWNER_EMAIL }],
//       subject: "New User Registered",
//       htmlContent: `
//        <div style="font-family:Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
//     <table align="center" width="100%" cellpadding="0" cellspacing="0" 
//            style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;
//                   box-shadow:0 4px 20px rgba(0,0,0,0.1);">
      
//       <!-- Header with Logo -->
//       <tr>
//         <td align="center" style="background-color:#8B3B0F;padding:20px 0;">
//           <img src="https://ghotulstays.cloud/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" 
//                alt="Ghotul Homestays Logo" width="90" style="display:block;margin-bottom:10px;" />
//           <h1 style="color:#fff;font-size:22px;margin:0;">New User Registered</h1>
//         </td>
//       </tr>

//       <!-- Body -->
//       <tr>
//         <td style="padding:30px;color:#333;">
//           <p style="font-size:16px;margin-bottom:12px;">Hello Admin,</p>
//           <p style="font-size:15px;line-height:1.6;">
//             A new user has successfully registered on <strong>Ghotul Homestays</strong>. 
//             Here are the details:
//           </p>

//           <table width="100%" style="margin-top:20px;border-collapse:collapse;">
//             <tr>
//               <td style="padding:8px 0;font-weight:bold;width:120px;">Name:</td>
//               <td style="padding:8px 0;">${name}</td>
//             </tr>
//             <tr>
//               <td style="padding:8px 0;font-weight:bold;">Email:</td>
//               <td style="padding:8px 0;">${email}</td>
//             </tr>
//             <tr>
//               <td style="padding:8px 0;font-weight:bold;">Verification Token:</td>
//               <td style="padding:8px 0;word-break:break-all;">${token}</td>
//             </tr>
//           </table>

//           <p style="font-size:14px;margin-top:20px;color:#555;">
//             You can review the user's registration in your admin panel.
//           </p>
//         </td>
//       </tr>

//       <!-- Footer -->
//       <tr>
//         <td align="center" style="background-color:#f9f9f9;padding:20px;color:#777;font-size:13px;">
//           <p style="margin:6px 0;">📍 Ghotul Backpackers Hostel, Ganeshguri, Zoo Road, Guwahati – 781005, Assam, India</p>
//           <p style="margin:6px 0;">📧 ghotulind@gmail.com | 📞 +91 9365737060</p>
//           <div style="margin-top:10px;">
//             <a href="https://instagram.com/ghotulstays" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Instagram</a> |
//             <a href="https://ghotulstays.cloud" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Website</a>
//           </div>
//           <p style="margin-top:10px;color:#aaa;">© ${new Date().getFullYear()} Ghotul Homestays. All rights reserved.</p>
//         </td>
//       </tr>
//     </table>
//   </div>
//       `,
//     };

//     // Send emails
//     await Promise.all([
//       axios.post("https://api.brevo.com/v3/smtp/email", userMessage, {
//         headers: {
//           "api-key": BREVO_API_KEY,
//           "Content-Type": "application/json",
//         },
//       }),
//       axios.post("https://api.brevo.com/v3/smtp/email", adminMessage, {
//         headers: {
//           "api-key": BREVO_API_KEY,
//           "Content-Type": "application/json",
//         },
//       }),
//     ]);

//     return NextResponse.json({ success: true, message: "Emails sent successfully ✅" });
//   } catch (error: any) {
//     console.error("Email send error:", error.message);
//     return NextResponse.json({ success: false, error: error.message }, { status: 500 });
//   }
// }




















// src/api/sendVerificationEmail/route.ts
import { NextResponse } from "next/server";
import admin from "@/server/firebaseAdmin"; // make sure firebase admin is properly initialized
import crypto from "crypto";
import fetch from "node-fetch"; // for making HTTP requests to Brevo API
import bcrypt from "bcryptjs"; // for hashing passwords

export async function POST(req: Request) {
  try {
    const { email, username, password } = await req.json();

    if (!email || !username || !password) {
      return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 });
    }

    // Hash password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate unique token for verification
    const token = crypto.randomUUID();
    const db = admin.firestore();

    // Save pre-user in Firestore
    await db.collection("preUsers").doc(token).set({
      email,
      username,
      password: hashedPassword,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      verified: false,
    });

    // Verification link
    const verifyLink = `${process.env.NEXT_PUBLIC_BASE_URL}/verify?token=${token}`;

    // Prepare email payload for Brevo
    const brevoPayload = {
      sender: { name: "Your App Name", email: "no-reply@yourapp.com" },
      to: [{ email }],
      subject: "Verify your email",
      htmlContent: `
        <h2>Hello ${username},</h2>
        <p>Thank you for registering. Please verify your email by clicking the link below:</p>
        <a href="${verifyLink}" target="_blank">Verify Email</a>
        <p>If you didn't request this, you can ignore this email.</p>
      `,
    };

    // Send email via Brevo API
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": process.env.BREVO_API_KEY!, // set your Brevo API key in .env
      },
      body: JSON.stringify(brevoPayload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Brevo email error:", errorText);
      return NextResponse.json({ success: false, error: "Failed to send verification email" }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: "Verification email sent!" });
  } catch (err: any) {
    console.error("Error in sendVerificationEmail:", err);
    return NextResponse.json({ success: false, error: err.message || "Server error" }, { status: 500 });
  }
}
