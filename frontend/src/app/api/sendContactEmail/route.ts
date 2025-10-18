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
        const emailContent = `
      <h2>📩 New Contact Form Submission</h2>
      <p><strong>First Name:</strong> ${name}</p>
      <p><strong>Last Name:</strong> ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${contact}</p>
      <p><strong>Message:</strong><br/> ${message}</p>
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
