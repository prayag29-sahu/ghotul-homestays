/* eslint-disable @typescript-eslint/no-explicit-any */
// import { NextResponse } from "next/server";

// export async function POST(req: Request) {
//     try {
//         const { name, lastName, email, contact, message } = await req.json();

//         const BREVO_API_KEY = process.env.BREVO_API_KEY!;
//         const TO_EMAIL = process.env.TO_EMAIL!;
//         const FROM_EMAIL = process.env.FROM_EMAIL!;
//         const FROM_NAME = process.env.FROM_NAME!;

//         const emailContent = `
//       <h2>📩 New Contact Form Submission</h2>
//       <p><strong>First Name:</strong> ${name}</p>
//       <p><strong>Last Name:</strong> ${lastName}</p>
//       <p><strong>Email:</strong> ${email}</p>
//       <p><strong>Phone:</strong> ${contact}</p>
//       <p><strong>Message:</strong><br/> ${message}</p>
//     `;

//         const response = await fetch("https://api.brevo.com/v3/smtp/email", {
//             method: "POST",
//             headers: {
//                 "accept": "application/json",
//                 "api-key": BREVO_API_KEY,
//                 "content-type": "application/json",
//             },
//             body: JSON.stringify({
//                 sender: { name: FROM_NAME, email: FROM_EMAIL },
//                 to: [{ email: TO_EMAIL }],
//                 subject: "New Contact Form Message - Ghotul Homestays",
//                 htmlContent: emailContent,
//             }),
//         });

//         if (!response.ok) {
//             const err = await response.text();
//             console.error("Brevo error:", err);
//             return NextResponse.json(
//                 { text: "Failed to send email", type: "error" },
//                 { status: 500 }
//             );
//         }

//         return NextResponse.json({
//             text: "Message sent successfully!",
//             type: "success",
//         });
//     } catch (error) {
//         console.error(error);
//         return NextResponse.json(
//             { text: "Something went wrong", type: "error" },
//             { status: 500 }
//         );
//     }
// }


import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { name, lastName, email, contact, message } = await req.json();

        // Validate required fields
        if (!name || !email || !message) {
            return NextResponse.json(
                { text: "Please fill in all required fields.", type: "error" },
                { status: 400 }
            );
        }

        // Environment variables
        const BREVO_API_KEY = process.env.BREVO_API_KEY!;
        const TO_EMAIL = process.env.TO_EMAIL!;
        const FROM_EMAIL = process.env.FROM_EMAIL!;
        const FROM_NAME = process.env.FROM_NAME!;

        // Compose HTML email
        const subject = "📩 New Contact Form Submission - Ghotul Homestays";

const emailContent = `
  <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
    <table align="center" width="100%" cellpadding="0" cellspacing="0" 
      style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;
             box-shadow:0 4px 20px rgba(0,0,0,0.1);">
      
      <!-- Header -->
      <tr>
        <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
          <img src="https://ghotulstays.cloud/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" 
               alt="Ghotul Homestays Logo" width="90" 
               style="display:block;margin-bottom:10px;" />
          <h1 style="color:#fff;font-size:22px;margin:0;">New Contact Form Submission</h1>
        </td>
      </tr>
      
      <!-- Body -->
      <tr>
        <td style="padding:30px;color:#333;">
          <p style="font-size:16px;margin-bottom:12px;">
            Hello <strong>Ghotul Team</strong> 👋,
          </p>
          <p style="font-size:15px;line-height:1.6;">
            A new user has submitted the contact form on <strong>Ghotul Homestays</strong>.  
            Below are the details:
          </p>

          <div style="background-color:#f9f9f9;border:1px solid #eee;padding:20px;border-radius:10px;margin:20px 0;">
            <h3 style="color:#8B3B0F;margin-bottom:10px;">🧾 Contact Details</h3>
            <p style="margin:6px 0;"><strong>👤 First Name:</strong> ${name}</p>
            <p style="margin:6px 0;"><strong>👥 Last Name:</strong> ${lastName}</p>
            <p style="margin:6px 0;"><strong>📧 Email:</strong> ${email}</p>
            <p style="margin:6px 0;"><strong>📞 Phone:</strong> ${contact}</p>
            <hr style="border:none;border-top:1px solid #ddd;margin:10px 0;">
            <p style="margin:6px 0;"><strong>💬 Message:</strong></p>
            <p style="background:#fff;padding:10px;border-radius:6px;border:1px solid #eee;font-style:italic;">
              ${message}
            </p>
          </div>

          <p style="font-size:15px;line-height:1.6;">
            Please reach out to this person as soon as possible.  
            You can reply directly to their email address.
          </p>

          <div style="text-align:center;margin:30px 0;">
            <a href="mailto:${email}" 
              style="background-color:#8B3B0F;color:#fff;padding:14px 30px;border-radius:6px;
                     text-decoration:none;font-size:16px;font-weight:bold;display:inline-block;">
              📬 Reply Now
            </a>
          </div>
        </td>
      </tr>
      
      <!-- Footer -->
      <tr>
        <td align="center" style="background-color:#f9f9f9;padding:20px;color:#777;font-size:13px;">
          <p style="margin:6px 0;">📍 Ghotul Backpackers Hostel Ganeshguri, Zoo Road, Guwahati – 781005, Assam, India</p>
          <p style="margin:6px 0;">📧 ghotulind@gmail.com | 📞 +91 9365737060</p>

          <div style="margin-top:10px;">
            <a href="https://instagram.com/ghotulstays" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Instagram</a> |
            <a href="https://ghotulstays.cloud" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Website</a>
          </div>

          <p style="margin-top:10px;color:#aaa;">
            © ${new Date().getFullYear()} Ghotul Homestays. All rights reserved.
          </p>
        </td>
      </tr>
    </table>
  </div>
`;


        // Send email via Brevo SMTP API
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
                subject: "New Contact Form Message - Ghotul Homestays",
                htmlContent: emailContent,
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error("Brevo error:", errText);
            return NextResponse.json(
                { text: "Failed to send email, please try again later.", type: "error" },
                { status: 500 }
            );
        }

        return NextResponse.json({
            text: "Message sent successfully!",
            type: "success",
        });
    } catch (error: any) {
        console.error("Contact email error:", error);
        return NextResponse.json(
            { text: "Something went wrong, please try again.", type: "error" },
            { status: 500 }
        );
    }
}
