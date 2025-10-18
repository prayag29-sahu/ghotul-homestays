/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { NextResponse } from "next/server";

// const BREVO_API_KEY = process.env.BREVO_API_KEY!;
// const OWNER_EMAIL = "ghotulind@gmail.com";

// export async function POST(req: Request) {
//     try {
//         const { firstName, lastName, email, phone, room, checkIn, checkOut, subId } = await req.json();

//         if (!email || !firstName || !lastName || !room) {
//             return NextResponse.json({ success: false, message: "Missing booking details" }, { status: 400 });
//         }

//         const bookingDate = new Date().toLocaleString("en-IN", {
//             timeZone: "Asia/Kolkata",
//             weekday: "short",
//             year: "numeric",
//             month: "short",
//             day: "numeric",
//             hour: "2-digit",
//             minute: "2-digit",
//         });

//         // ------------------ 1️⃣ Confirmation Email to User ------------------
//         const userMail = await fetch("https://api.brevo.com/v3/smtp/email", {
//             method: "POST",
//             headers: {
//                 accept: "application/json",
//                 "api-key": BREVO_API_KEY,
//                 "content-type": "application/json",
//             },
//             body: JSON.stringify({
//                 sender: { name: "Ghotul Homestays", email: "sahuprayag145@gmail.com" },
//                 to: [{ email }],
//                 subject: `Booking Confirmation - ${room.title}`,
//                 htmlContent: `
//           <div style="font-family: Arial, sans-serif; color: #333;">
//             <h2>Dear ${firstName} ${lastName},</h2>
//             <p>Thank you for booking with <strong>Ghotul Homestays</strong> 🏡</p>
//             <p>Your booking has been successfully confirmed. Below are your details:</p>
//             <hr/>
//             <h3>📘 Booking Summary:</h3>
//             <p><strong>Room:</strong> ${room.title}</p>
//             ${subId ? `<p><strong>Sub Room ID:</strong> ${subId}</p>` : ""}
//             <p><strong>Price:</strong> ₹${room.price}</p>
//             <p><strong>Check-In:</strong> ${checkIn}</p>
//             <p><strong>Check-Out:</strong> ${checkOut}</p>
//             <p><strong>Booking Date:</strong> ${bookingDate}</p>
//             <hr/>
//             <h3>👤 Guest Details:</h3>
//             <p><strong>Name:</strong> ${firstName} ${lastName}</p>
//             <p><strong>Email:</strong> ${email}</p>
//             <p><strong>Phone:</strong> ${phone}</p>
//             <hr/>
//             <p>We look forward to hosting you soon!</p>
//             <p>Warm regards,<br/><strong>Ghotul Homestays Team</strong></p>
//           </div>
//         `,
//             }),
//         });

//         const userResult = await userMail.json();
//         console.log("✅ Brevo user email response:", userResult);

//         // ------------------ 2️⃣ Admin Notification Email ------------------
//         const adminMail = await fetch("https://api.brevo.com/v3/smtp/email", {
//             method: "POST",
//             headers: {
//                 accept: "application/json",
//                 "api-key": BREVO_API_KEY,
//                 "content-type": "application/json",
//             },
//             body: JSON.stringify({
//                 sender: { name: "Ghotul Homestays", email: "sahuprayag145@gmail.com" },
//                 to: [{ email: OWNER_EMAIL }],
//                 subject: `📩 New Booking Received - ${room.title}`,
//                 htmlContent: `
//           <div style="font-family: Arial, sans-serif; color: #222;">
//             <h2>📬 New Booking Alert</h2>
//             <p>A new booking has been made via your website.</p>
//             <hr/>
//             <h3>🏡 Booking Details:</h3>
//             <p><strong>Room:</strong> ${room.title}</p>
//             ${subId ? `<p><strong>Sub Room ID:</strong> ${subId}</p>` : ""}
//             <p><strong>Price:</strong> ₹${room.price}</p>
//             <p><strong>Check-In:</strong> ${checkIn}</p>
//             <p><strong>Check-Out:</strong> ${checkOut}</p>
//             <p><strong>Booking Time:</strong> ${bookingDate}</p>
//             <hr/>
//             <h3>👤 Guest Information:</h3>
//             <p><strong>Name:</strong> ${firstName} ${lastName}</p>
//             <p><strong>Email:</strong> ${email}</p>
//             <p><strong>Phone:</strong> ${phone}</p>
//             <hr/>
//             <h3>📍 Additional Info:</h3>
//             <ul>
//               <li>Booking Source: Website Form</li>
//               <li>Payment Mode: Pending / On Arrival</li>
//               <li>Booking ID: <strong>${Math.floor(100000 + Math.random() * 900000)}</strong></li>
//             </ul>
//             <hr/>
//             <p>Please verify and mark the sub-room (<strong>${subId || "N/A"}</strong>) as <b>booked</b> in your records.</p>
//             <p>— <strong>System Notification</strong> from Ghotul Homestays</p>
//           </div>
//         `,
//             }),
//         });

//         const adminResult = await adminMail.json();
//         console.log("📧 Brevo admin email response:", adminResult);

//         // ------------------ ✅ Response ------------------
//         return NextResponse.json({ success: true, message: "Emails sent successfully ✅" });

//     } catch (error: any) {
//         console.error("❌ Error sending booking email:", error);
//         return NextResponse.json({ success: false, message: "Failed to send emails" });
//     }
// }







import { NextResponse } from "next/server";

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

export async function POST(req: Request) {
    try {
        const { firstName, lastName, email, phone, room, checkIn, checkOut, subId } = await req.json();

        console.log("Received booking:", { firstName, lastName, email, phone, room, checkIn, checkOut, subId });

        if (!email || !firstName || !lastName || !room?.title) {
            return NextResponse.json({ success: false, message: "Missing booking details" }, { status: 400 });
        }

        const bookingDate = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

        // --- 1️⃣ User Email ---
        const userResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                accept: "application/json",
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
                to: [{ email }],
                subject: `Booking Confirmation - ${room.title}`,
                htmlContent: `
                    <h2>Dear ${firstName} ${lastName}</h2>
                    <p>Your booking for <strong>${room.title}</strong> is confirmed ✅</p>
                    <p>Check-In: ${checkIn}<br/>Check-Out: ${checkOut}</p>
                    <p>Room Charges: ₹${room.price}</p>
                    <p>Total Charges: ₹${room.totalPrice}</p>
                    <p>Booking Date: ${bookingDate}</p>
                    <hr/>
                    <p>Thank you for choosing Ghotul Homestays!</p>
                `,
            }),
        });

        const userResult = await userResponse.json();
        console.log("✅ Brevo user email response:", userResult);

        // --- 2️⃣ Admin Email ---
        const adminResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                accept: "application/json",
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
                to: [{ email: OWNER_EMAIL }],
                subject: `New Booking Received - ${room.title}`,
                htmlContent: `
                    <h2>New Booking Alert</h2>
                    <p>Guest: ${firstName} ${lastName}</p>
                    <p>Email: ${email} | Phone: ${phone}</p>
                    <p>Room: ${room.title}</p>
                    <p>Check-In: ${checkIn} | Check-Out: ${checkOut}</p>
                    <p>Booking Date: ${bookingDate}</p>
                    ${subId ? `<p>Sub Room ID: ${subId}</p>` : ""}
                    <p>Room Charges: ₹${room.price}</p>
                    <p>Total Charges: ₹${room.totalPrice}</p>
                `,
            }),
        });

        const adminResult = await adminResponse.json();
        console.log("✅ Brevo admin email response:", adminResult);

        return NextResponse.json({ success: true, message: "Emails sent successfully ✅", userResult, adminResult });

    } catch (error: any) {
        console.error("❌ Error sending booking email:", error);
        return NextResponse.json({ success: false, message: "Failed to send emails", error: error.message });
    }
}
