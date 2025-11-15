// import { Request, Response } from "express";
// import fetch from "node-fetch";
// import dotenv from "dotenv";

// dotenv.config();

// const BREVO_API_KEY = process.env.BREVO_API_KEY!;
// const OWNER_EMAIL = "ghotulind@gmail.com";

// /**
//  * ✅ Handle booking confirmation — sends emails to both guest and admin
//  */
// export const sendBookingEmails = async (req: Request, res: Response) => {
//     try {
//         const { firstName, lastName, email, phone, room, checkIn, checkOut, subId } = req.body;

//         console.log("📩 Received booking:", { firstName, lastName, email, phone, room, checkIn, checkOut, subId });

//         if (!email || !firstName || !lastName || !room?.title) {
//             return res.status(400).json({ success: false, message: "Missing booking details" });
//         }

//         const bookingDate = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

//         // =============================
//         // 1️⃣ SEND EMAIL TO USER
//         // =============================
//         const userEmailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
//             method: "POST",
//             headers: {
//                 accept: "application/json",
//                 "api-key": BREVO_API_KEY,
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//                 sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
//                 to: [{ email }],
//                 subject: `Booking Confirmation - ${room.title}`,
//                 htmlContent: `
//   <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
//     <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
//       <tr>
//         <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
//           <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" alt="Ghotul Homestays Logo" width="90" style="display:block;margin-bottom:10px;" />
//           <h1 style="color:#fff;font-size:22px;margin:0;">Booking Confirmation</h1>
//         </td>
//       </tr>
//       <tr>
//         <td style="padding:30px;color:#333;">
//           <p style="font-size:16px;margin-bottom:12px;">Dear <strong>${firstName} ${lastName}</strong>,</p>
//           <p style="font-size:15px;line-height:1.6;">We’re excited to confirm your booking at <strong>Ghotul Homestays</strong> 🎉</p>
//           <div style="background-color:#f9f9f9;border:1px solid #eee;padding:20px;border-radius:10px;margin:20px 0;">
//             <h3 style="color:#8B3B0F;margin-bottom:10px;">Booking Details</h3>
//             <p><strong>🏠 Room:</strong> ${room.title}</p>
//             <p><strong>📅 Check-In:</strong> ${checkIn}</p>
//             <p><strong>📆 Check-Out:</strong> ${checkOut}</p>
//             <p><strong>💰 Room Charges:</strong> ₹${room.price}</p>
//             <p><strong>💵 Total Amount:</strong> ₹${room.totalPrice}</p>
//             <p><strong>🕒 Booking Date:</strong> ${bookingDate}</p>
//           </div>
//           <div style="text-align:center;margin:30px 0;">
//             <a href="https://ghotulstays.com/Contact"
//                style="background-color:#8B3B0F;color:#fff;padding:14px 30px;border-radius:6px;text-decoration:none;font-size:16px;font-weight:bold;">
//               📞 Contact Support
//             </a>
//           </div>
//           <p style="font-size:14px;color:#555;">Thank you for choosing <strong>Ghotul Homestays</strong> – where tradition meets tranquility 🌿</p>
//         </td>
//       </tr>
//       <tr>
//         <td align="center" style="background-color:#f9f9f9;padding:20px;color:#777;font-size:13px;">
//           <p>📧 ghotulind@gmail.com | 📞 +91 9365737060</p>
//           <p>© ${new Date().getFullYear()} Ghotul Homestays. All rights reserved.</p>
//         </td>
//       </tr>
//     </table>
//   </div>
// `,
//             }),
//         });

//         const userResult = await userEmailResponse.json();
//         console.log("✅ User email response:", userResult);

//         // =============================
//         // 2️⃣ SEND EMAIL TO ADMIN
//         // =============================
//         const adminEmailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
//             method: "POST",
//             headers: {
//                 accept: "application/json",
//                 "api-key": BREVO_API_KEY,
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//                 sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
//                 to: [{ email: OWNER_EMAIL }],
//                 subject: `New Booking Received - ${room.title}`,
//                 htmlContent: `
//   <div style="font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
//     <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
//       <tr>
//         <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
//           <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" width="90" />
//           <h1 style="color:#fff;font-size:22px;margin:0;">New Booking Received</h1>
//         </td>
//       </tr>
//       <tr>
//         <td style="padding:30px;color:#333;">
//           <p><strong>👤 Guest:</strong> ${firstName} ${lastName}</p>
//           <p><strong>📧 Email:</strong> ${email}</p>
//           <p><strong>📞 Phone:</strong> ${phone}</p>
//           <p><strong>🏠 Room:</strong> ${room.title}</p>
//           ${subId ? `<p><strong>🆔 Sub Room ID:</strong> ${subId}</p>` : ""}
//           <p><strong>📅 Check-In:</strong> ${checkIn}</p>
//           <p><strong>📆 Check-Out:</strong> ${checkOut}</p>
//           <p><strong>💵 Total Price:</strong> ₹${room.totalPrice}</p>
//           <p><strong>🕒 Booking Date:</strong> ${bookingDate}</p>
//         </td>
//       </tr>
//     </table>
//   </div>
// `,
//             }),
//         });

//         const adminResult = await adminEmailResponse.json();
//         console.log("✅ Admin email response:", adminResult);

//         return res.status(200).json({
//             success: true,
//             message: "Emails sent successfully ✅",
//             userResult,
//             adminResult,
//         });
//     } catch (error: any) {
//         console.error("❌ Error sending booking email:", error);
//         return res.status(500).json({
//             success: false,
//             message: "Failed to send emails",
//             error: error.message,
//         });
//     }
// };



import { Request, Response } from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import Booking from "../models/booking.js";

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

/**
 * ✅ Handle booking confirmation — sends emails to both guest and admin
 */
export const sendBookingEmails = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, phone, room, checkIn, checkOut, subId } = req.body;

    console.log("📩 Received booking:", { firstName, lastName, email, phone, room, checkIn, checkOut, subId });

    if (!email || !firstName || !lastName || !room?.title) {
      return res.status(400).json({ success: false, message: "Missing booking details" });
    }

    const bookingDate = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    // =============================
    // 1️⃣ SEND EMAIL TO USER
    // =============================
    const userEmailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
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
      <tr>
        <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
          <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" alt="Ghotul Homestays Logo" width="90" style="display:block;margin-bottom:10px;" />
          <h1 style="color:#fff;font-size:22px;margin:0;">Booking Confirmation</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:30px;color:#333;">
          <p style="font-size:16px;margin-bottom:12px;">Dear <strong>${firstName} ${lastName}</strong>,</p>
          <p style="font-size:15px;line-height:1.6;">We’re excited to confirm your booking at <strong>Ghotul Homestays</strong> 🎉</p>
          <div style="background-color:#f9f9f9;border:1px solid #eee;padding:20px;border-radius:10px;margin:20px 0;">
            <h3 style="color:#8B3B0F;margin-bottom:10px;">Booking Details</h3>
            <p><strong>🏠 Room:</strong> ${room.title}</p>
            <p><strong>📅 Check-In:</strong> ${checkIn}</p>
            <p><strong>📆 Check-Out:</strong> ${checkOut}</p>
            <p><strong>💰 Room Charges:</strong> ₹${room.price}</p>
            <p><strong>💵 Total Amount:</strong> ₹${room.totalPrice}</p>
            <p><strong>🕒 Booking Date:</strong> ${bookingDate}</p>
          </div>
          <div style="text-align:center;margin:30px 0;">
            <a href="https://ghotulstays.com/Contact"
               style="background-color:#8B3B0F;color:#fff;padding:14px 30px;border-radius:6px;text-decoration:none;font-size:16px;font-weight:bold;">
              📞 Contact Support
            </a>
          </div>
          <p style="font-size:14px;color:#555;">Thank you for choosing <strong>Ghotul Homestays</strong> – where tradition meets tranquility 🌿</p>
        </td>
      </tr>
      <tr>
        <td align="center" style="background-color:#f9f9f9;padding:20px;color:#777;font-size:13px;">
          <p>📧 ghotulind@gmail.com | 📞 +91 9365737060</p>
          <p>© ${new Date().getFullYear()} Ghotul Homestays. All rights reserved.</p>
        </td>
      </tr>
    </table>
  </div>
`,
      }),
    });

    const userResult = await userEmailResponse.json();
    console.log("✅ User email response:", userResult);

    // =============================
    // 2️⃣ SEND EMAIL TO ADMIN
    // =============================
    const adminEmailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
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
    <table align="center" width="100%" cellpadding="0" cellspacing="0" style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
      <tr>
        <td align="center" style="background-color:#8B3B0F;padding:30px 0;">
          <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" width="90" />
          <h1 style="color:#fff;font-size:22px;margin:0;">New Booking Received</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:30px;color:#333;">
          <p><strong>👤 Guest:</strong> ${firstName} ${lastName}</p>
          <p><strong>📧 Email:</strong> ${email}</p>
          <p><strong>📞 Phone:</strong> ${phone}</p>
          <p><strong>🏠 Room:</strong> ${room.title}</p>
          ${subId ? `<p><strong>🆔 Sub Room ID:</strong> ${subId}</p>` : ""}
          <p><strong>📅 Check-In:</strong> ${checkIn}</p>
          <p><strong>📆 Check-Out:</strong> ${checkOut}</p>
          <p><strong>💵 Total Price:</strong> ₹${room.totalPrice}</p>
          <p><strong>🕒 Booking Date:</strong> ${bookingDate}</p>
        </td>
      </tr>
    </table>
  </div>
`,
      }),
    });

    const adminResult = await adminEmailResponse.json();
    console.log("✅ Admin email response:", adminResult);

    // =============================
    // 3️⃣ SAVE BOOKING IN DATABASE
    // =============================
    await Booking.create({
      firstName,
      lastName,
      email,
      phone,
      room: {
        title: room.title,
        price: room.price,
        totalPrice: room.totalPrice,
      },
      checkIn,
      checkOut,
      subId,
      bookingDate,

      // ⭐ Payment Details
      payment: {
        orderId: req.body.payment?.orderId,
        paymentId: req.body.payment?.paymentId,
        signature: req.body.payment?.signature,
        amount: room.totalPrice * 100,
        status: req.body.payment?.status || "paid",
      },
    });


    console.log("✅ Booking stored in MongoDB");

    return res.status(200).json({
      success: true,
      message: "Emails sent + Booking saved successfully ✅",
      userResult,
      adminResult,
    });

  } catch (error: any) {
    console.error("❌ Error sending booking email:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send emails",
      error: error.message,
    });
  }
};


/**
 * ✅ Get all bookings from MongoDB (For Admin Dashboard)
 */
export const getAllBookings = async (_req: Request, res: Response) => {
  try {
    const all = await Booking.find().sort({ createdAt: -1 });

    const data = all.map((item) => ({
      id: item._id,
      firstName: item.firstName,
      lastName: item.lastName,
      email: item.email,
      phone: item.phone,

      room: item.room,
      checkIn: item.checkIn,
      checkOut: item.checkOut,
      subId: item.subId || null,

      bookingDate: item.bookingDate,
      createdAt: item.createdAt,

      // ⭐ Correct payment block
      payment: item.payment
        ? {
            orderId: item.payment.orderId || null,
            paymentId: item.payment.paymentId || null,
            signature: item.payment.signature || null,
            status: item.payment.status || "paid",
          }
        : null,
    }));

    res.status(200).json({ success: true, data });
  } catch (err: any) {
    console.error("❌ Fetch bookings error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings ❌",
    });
  }
};

