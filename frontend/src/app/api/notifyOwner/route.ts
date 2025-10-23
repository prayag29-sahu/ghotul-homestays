/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { NextResponse } from "next/server";

// const BREVO_API_KEY = process.env.BREVO_API_KEY!;
// const OWNER_EMAIL = "sahuprayag145@gmail.com";

// export async function POST(req: Request) {
//     try {
//         const { email } = await req.json();

//         if (!email) {
//             return NextResponse.json({ success: false, message: "Email is required" }, { status: 400 });
//         }

//         // Send email via Brevo
//         const response = await fetch("https://api.brevo.com/v3/smtp/email", {
//             method: "POST",
//             headers: {
//                 "accept": "application/json",
//                 "api-key": BREVO_API_KEY,
//                 "content-type": "application/json",
//             },
//             body: JSON.stringify({
//                 sender: { name: "Ghotul Website", email: "sahuprayag145@gmail.com" },
//                 to: [{ email: OWNER_EMAIL }],
//                 subject: "New Email Subscription / Inquiry",
//                 htmlContent: `<h2>New User Submitted Email</h2><p><strong>Email:</strong> ${email}</p>`,
//             }),
//         });

//         // Get Brevo response for logging
//         const result = await response.json();
//         console.log("Brevo response:", result);

//         // Regardless of Brevo response, frontend will show the same message
//         return NextResponse.json({ success: true, message: "Email sent to owner ✅" });

//     } catch (error: any) {
//         console.error("Error sending email:", error);
//         // Keep frontend message same even on error
//         return NextResponse.json({ success: true, message: "Email sent to owner ✅" });
//     }
// }



/* app/api/notifyOwner/route.ts */
import { NextResponse } from "next/server";

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const email = body.email;

        if (!email) {
            return NextResponse.json({ success: false, message: "Email is required" }, { status: 400 });
        }

        // Brevo Email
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
      <!-- Header -->
      <div style="text-align: center; padding: 25px 0; background: #fdf4ef;">
        <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" alt="Ghotul Logo" width="80" style="border-radius: 50%;" />
        <h2 style="color: #8B3B0F; margin-top: 10px;">Ghotul Homestays</h2>
        <p style="font-size: 14px; color: #555;">Connecting Culture, Comfort & Community</p>
      </div>

      <!-- Body -->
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

      <!-- Footer -->
      <div style="background: #fdf4ef; text-align: center; padding: 15px 0;">
        <p style="font-size: 13px; color: #777;">
          © ${new Date().getFullYear()} Ghotul Homestays. All Rights Reserved.<br/>
          <a href="https://ghotulstays.com" style="color: #8B3B0F; text-decoration: none;">Visit Our Website</a>
        </p>
      </div>
    </div>
  </div>
`

            }),
        });

        const result = await response.json();
        console.log("Brevo response:", result);

        return NextResponse.json({ success: true, message: "Email sent to owner ✅" });

    } catch (err: any) {
        console.error("Error sending email:", err);
        return NextResponse.json({ success: false, message: "Failed to send email" }, { status: 500 });
    }
}
