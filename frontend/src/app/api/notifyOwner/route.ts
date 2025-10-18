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
                subject: "New Email Submission",
                htmlContent: `<h2>New User Email</h2><p>Email: ${email}</p>`,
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
