/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { NextResponse } from "next/server";
// import { sendEmail } from "@/lib/brevo";

// export async function POST(req: Request) {
//     try {
//         const { email, name, token } = await req.json();

//         if (!email || !token) {
//             return NextResponse.json(
//                 { success: false, error: "Missing email or token" },
//                 { status: 400 }
//             );
//         }

//         const verificationLink = `${process.env.NEXT_PUBLIC_BASE_URL}/verify?token=${token}`;

//         const subject = "Verify your Ghotul Homestays account";
//         const htmlContent = `
// <table width="100%" cellpadding="0" cellspacing="0" style="font-family: Arial, sans-serif; background-color: #f5f5f5; padding: 20px;">
//   <tr>
//     <td align="center">
//       <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 10px; overflow: hidden;">
        
//         <!-- Logo -->
//         <tr>
//           <td align="center" style="padding: 20px 0; background-color: #A34717;">
//             <img src="https://your-domain.com/logo.png" alt="Ghotul Homestays" width="150" style="display: block;" />
//           </td>
//         </tr>

//         <!-- Greeting -->
//         <tr>
//           <td style="padding: 30px; text-align: center;">
//             <h2 style="color: #333333;">Welcome, ${name || "Guest"}!</h2>
//             <p style="color: #555555; font-size: 16px; line-height: 1.5;">
//               Thank you for signing up at <strong>Ghotul Homestays</strong>! We are excited to help you find and book the perfect stay.
//             </p>
//             <p style="color: #555555; font-size: 16px; line-height: 1.5;">
//               Please verify your email to activate your account and start exploring our rooms and offers.
//             </p>

//             <!-- Verify Button -->
//             <a href="${verificationLink}" style="display: inline-block; margin: 20px 0; background-color: #A34717; color: #ffffff; text-decoration: none; padding: 12px 30px; border-radius: 5px; font-weight: bold;">
//               Verify Your Email
//             </a>

//             <p style="color: #999999; font-size: 14px; line-height: 1.5;">
//               If you did not sign up for this account, please ignore this email.
//             </p>
//           </td>
//         </tr>

//         <!-- Footer -->
//         <tr>
//           <td style="background-color: #f0f0f0; padding: 20px; text-align: center; font-size: 12px; color: #666666;">
//             <p>Ghotul Homestays | <a href="https://your-domain.com" style="color:#007bff; text-decoration:none;">www.ghotulhomestays.com</a></p>
//             <p>Need help? Contact us at <a href="mailto:support@ghotulhomestays.com" style="color:#007bff; text-decoration:none;">support@ghotulhomestays.com</a></p>
//           </td>
//         </tr>

//       </table>
//     </td>
//   </tr>
// </table>
// `;


//         const response = await sendEmail(email, name, subject, htmlContent);

//         console.log("✅ Brevo email sent:", response);

//         return NextResponse.json({ success: true, data: response });
//     } catch (error: any) {
//         console.error("❌ Email send error:", error);
//         return NextResponse.json(
//             { success: false, error: error.message || "Internal Server Error" },
//             { status: 500 }
//         );
//     }
// }

import { NextResponse } from "next/server";
import axios from "axios";

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

export async function POST(req: Request) {
  try {
    const { email, name, token } = await req.json();

    if (!email || !name || !token) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 }
      );
    }

    // ✅ 1. Verification email to user
    const verifyLink = `${process.env.NEXT_PUBLIC_BASE_URL}/verify?token=${token}`;
    const userMessage = {
      sender: { name: "Ghotul Team", email: OWNER_EMAIL },
      to: [{ email }],
      subject: "Verify your Ghotul account",
      htmlContent: `
        <h2>Hi ${name},</h2>
        <p>Welcome to <b>Ghotul</b>!</p>
        <p>Please verify your account:</p>
        <a href="${verifyLink}" style="background-color:#A34717;color:white;padding:10px 20px;border-radius:5px;text-decoration:none;">Verify Email</a>
        <br/><br/>
        <p>Or copy this link: ${verifyLink}</p>
      `,
    };

    // ✅ 2. Notification email to owner
    const adminMessage = {
      sender: { name: "Ghotul Registration Bot", email: OWNER_EMAIL },
      to: [{ email: OWNER_EMAIL }],
      subject: "New User Registered on Ghotul",
      htmlContent: `
        <h3>New Account Created</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Verification Token:</b> ${token}</p>
      `,
    };

    // ✅ Send both using Brevo API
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

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Email send error:", error.message);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
