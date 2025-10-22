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
  <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
    <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
      
      <!-- Header -->
      <tr>
        <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
          <img src="https://ghotulstays.cloud/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" alt="Ghotul Homestays Logo" width="90" style="display:block;margin-bottom:10px;" />
          <h1 style="color:#fff;font-size:22px;margin:0;">Booking Confirmation</h1>
        </td>
      </tr>
      
      <!-- Body -->
      <tr>
        <td style="padding:30px;color:#333;">
          <p style="font-size:16px;margin-bottom:12px;">Dear <strong>${firstName} ${lastName}</strong>,</p>
          <p style="font-size:15px;line-height:1.6;">We’re excited to confirm your booking at <strong>Ghotul Homestays</strong> 🎉</p>
          
          <div style="background-color:#f9f9f9;border:1px solid #eee;padding:20px;border-radius:10px;margin:20px 0;">
            <h3 style="color:#8B3B0F;margin-bottom:10px;">Booking Details</h3>
            <p style="margin:6px 0;"><strong>🏠 Room:</strong> ${room.title}</p>
            <p style="margin:6px 0;"><strong>📅 Check-In:</strong> ${checkIn}</p>
            <p style="margin:6px 0;"><strong>📆 Check-Out:</strong> ${checkOut}</p>
            <p style="margin:6px 0;"><strong>💰 Room Charges:</strong> ₹${room.price}</p>
            <p style="margin:6px 0;"><strong>💵 Total Amount:</strong> ₹${room.totalPrice}</p>
            <p style="margin:6px 0;"><strong>🕒 Booking Date:</strong> ${bookingDate}</p>
          </div>

          <p style="font-size:15px;line-height:1.6;">We can’t wait to host you amidst the serene beauty of Chhattisgarh’s tribal heartland.  
          Should you need any assistance, our support team is just a message away.</p>

          <div style="text-align:center;margin:30px 0;">
            <a href="https://ghotulstays.cloud/Contact" 
              style="background-color:#8B3B0F;color:#fff;padding:14px 30px;border-radius:6px;
              text-decoration:none;font-size:16px;font-weight:bold;display:inline-block;">
              📞 Contact Support
            </a>
          </div>

          <p style="font-size:14px;color:#555;">Thank you for choosing <strong>Ghotul Homestays</strong> –  
          where tradition meets tranquility 🌿</p>
        </td>
      </tr>
      
      <!-- Footer -->
      <tr>
        <td align="center" style="background-color:#f9f9f9;padding:20px;color:#777;font-size:13px;">
          <p style="margin:6px 0;">📍Ghotul Backpackers Hostel Ganeshguri, Zoo Road, Guwahati – 781005, Assam, India</p>
          <p style="margin:6px 0;">📧 ghotulind@gmail.com | 📞 +91 9365737060</p>
          
          <div style="margin-top:10px;">
            <a href="https://instagram.com/ghotulstays" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Instagram</a> |
            <a href="https://ghotulstays.cloud" style="margin:0 6px;color:#8B3B0F;text-decoration:none;">Website</a>
          </div>
          
          <p style="margin-top:10px;color:#aaa;">© ${new Date().getFullYear()} Ghotul Homestays. All rights reserved.</p>
        </td>
      </tr>
    </table>
  </div>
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
          <h1 style="color:#fff;font-size:22px;margin:0;">New Booking Received</h1>
        </td>
      </tr>
      
      <!-- Body -->
      <tr>
        <td style="padding:30px;color:#333;">
          <p style="font-size:16px;margin-bottom:12px;">
            Hello <strong>Ghotul Team</strong> 👋,
          </p>
          <p style="font-size:15px;line-height:1.6;">
            You’ve just received a new booking on <strong>Ghotul Homestays</strong> 🎉  
            Here are the details:
          </p>

          <div style="background-color:#f9f9f9;border:1px solid #eee;padding:20px;border-radius:10px;margin:20px 0;">
            <h3 style="color:#8B3B0F;margin-bottom:10px;">Booking Details</h3>
            <p style="margin:6px 0;"><strong>👤 Guest Name:</strong> ${firstName} ${lastName}</p>
            <p style="margin:6px 0;"><strong>📧 Email:</strong> ${email}</p>
            <p style="margin:6px 0;"><strong>📞 Phone:</strong> ${phone}</p>
            <hr style="border:none;border-top:1px solid #ddd;margin:10px 0;">
            <p style="margin:6px 0;"><strong>🏠 Room:</strong> ${room.title}</p>
            ${subId ? `<p style="margin:6px 0;"><strong>🆔 Sub Room ID:</strong> ${subId}</p>` : ""}
            <p style="margin:6px 0;"><strong>📅 Check-In:</strong> ${checkIn}</p>
            <p style="margin:6px 0;"><strong>📆 Check-Out:</strong> ${checkOut}</p>
            <p style="margin:6px 0;"><strong>💵 Total Price:</strong> ₹${room.totalPrice}</p>
            <p style="margin:6px 0;"><strong>🕒 Booking Date:</strong> ${bookingDate}</p>
          </div>

          <p style="font-size:15px;line-height:1.6;">
            Please review this booking and ensure the room is ready for the guest’s arrival.  
            You can manage this booking in your admin dashboard.
          </p>

          <div style="text-align:center;margin:30px 0;">
            <a href="https://ghotulstays.cloud/admin/dashboard" 
              style="background-color:#8B3B0F;color:#fff;padding:14px 30px;border-radius:6px;
                     text-decoration:none;font-size:16px;font-weight:bold;display:inline-block;">
              🔍 View Booking
            </a>
          </div>

          <p style="font-size:14px;color:#555;">
            This email is automatically generated when a new user completes a booking.  
            For any system-related support, contact the tech team.
          </p>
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
