// import { Request, Response } from "express";
// import { supabase } from "../config/supabase";

// export const createBooking = async (req: Request, res: Response) => {
//     try {
//         const b = req.body;

//         // auto-calc stay nights
//         const nights =
//             (new Date(b.checkOut).getTime() - new Date(b.checkIn).getTime()) /
//             (1000 * 60 * 60 * 24);

//         const payload = {
//             first_name: b.firstName,
//             last_name: b.lastName,
//             email: b.email,
//             phone: b.phone,

//             guest_gender: b.gender,
//             guest_nationality: b.nationality,
//             guest_address: b.address,
//             guest_city: b.city,
//             guest_state: b.state,
//             guest_country: b.country,
//             guest_zipcode: b.zipcode,

//             room_id: b.room.id,
//             room_title: b.room.title,
//             room_price: b.room.price,
//             room_total_price: b.room.totalPrice,
//             room_thumbnail: b.room.thumbnail,
//             adults: b.adults,
//             children: b.children || 0,

//             check_in: b.checkIn,
//             check_out: b.checkOut,
//             stay_nights: nights,

//             booking_source: "Website",
//             remarks: b.remarks || "",

//             status: "upcoming",

//             id_proof_type: b.idProof?.type,
//             id_proof_number: b.idProof?.number,
//             id_proof_image_front: b.idProof?.front,
//             id_proof_image_back: b.idProof?.back,

//             payment_order_id: b.payment?.orderId,
//             payment_payment_id: b.payment?.paymentId,
//             payment_signature: b.payment?.signature,
//             payment_status: b.payment?.status || "pending",

//             ip_address: req.ip,
//             user_agent: req.headers["user-agent"] || "",
//         };

//         const { data, error } = await supabase
//             .from("bookings")
//             .insert([payload])
//             .select()
//             .single();

//         if (error) throw error;

//         return res.json({ success: true, data });
//     } catch (err: any) {
//         console.error("CREATE BOOKING ERROR:", err);
//         res.status(500).json({ success: false, error: err.message });
//     }
// };


// export const getBookingsByEmail = async (req: Request, res: Response) => {
//     try {
//         const email = req.query.email as string;

//         const { data, error } = await supabase
//             .from("bookings")
//             .select("*")
//             .eq("email", email)
//             .order("created_at", { ascending: false });

//         if (error) throw error;

//         return res.json({ success: true, data });
//     } catch (err: any) {
//         res.status(500).json({ success: false, error: err.message });
//     }
// };

// export const updateBookingStatus = async (req: Request, res: Response) => {
//     try {
//         const bookingId = req.params.id;
//         const { status } = req.body;

//         const { data, error } = await supabase
//             .from("bookings")
//             .update({
//                 status,
//                 updated_at: new Date().toISOString()
//             })
//             .eq("id", bookingId)
//             .select()
//             .single();

//         if (error) throw error;

//         return res.json({ success: true, data });
//     } catch (err: any) {
//         res.status(500).json({ success: false, error: err.message });
//     }
// };

// export const updatePayment = async (req: Request, res: Response) => {
//     try {
//         const bookingId = req.params.id;
//         const payment = req.body.payment;

//         const { data, error } = await supabase
//             .from("bookings")
//             .update({
//                 payment_status: payment.status,
//                 payment_payment_id: payment.paymentId,
//                 payment_signature: payment.signature,
//                 updated_at: new Date().toISOString()
//             })
//             .eq("id", bookingId)
//             .select()
//             .single();

//         if (error) throw error;

//         return res.json({ success: true, data });
//     } catch (err: any) {
//         res.status(500).json({ success: false, error: err.message });
//     }
// };









import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

/**
 * BOOKING CONFIRMATION:
 * 1. Send email to Guest
 * 2. Send email to Owner/Admin
 * 3. Save booking to PostgreSQL
 */
export const confirmBooking = async (req: Request, res: Response) => {
    try {
        const b = req.body;

        console.log("📩 Incoming booking:", b);

        if (!b.email || !b.firstName || !b.lastName || !b.room?.title) {
            return res.status(400).json({ success: false, message: "Missing booking details" });
        }

        const bookingDate = new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
        });

        /* ------------------------------------------
         1️⃣ Send Confirmation Email to Guest
         ------------------------------------------ */
        const userEmailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: {
                accept: "application/json",
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
                to: [{ email: b.email }],
                subject: `Booking Confirmation - ${b.room.title}`,
                //         htmlContent: `
                //   <h2>Hello ${b.firstName} ${b.lastName},</h2>
                //   <p>Your booking is confirmed!</p>
                //   <p><b>Room:</b> ${b.room.title}</p>
                //   <p><b>Check-In:</b> ${b.checkIn}</p>
                //   <p><b>Check-Out:</b> ${b.checkOut}</p>
                //   <p><b>Total:</b> ₹${b.room.totalPrice}</p>
                //   <hr/>
                //   <p>Booking Time: ${bookingDate}</p>
                // `,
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
          <p style="font-size:16px;margin-bottom:12px;">Dear <strong> ${b.firstName} ${b.lastName}</strong>,</p>
          <p style="font-size:15px;line-height:1.6;">We’re excited to confirm your booking at <strong>Ghotul Homestays</strong> 🎉</p>
          <div style="background-color:#f9f9f9;border:1px solid #eee;padding:20px;border-radius:10px;margin:20px 0;">
            <h3 style="color:#8B3B0F;margin-bottom:10px;">Booking Details</h3>
            <p><strong>🏠 Room:</strong> ${b.room.title}</p>
            <p><strong>📅 Check-In:</strong> ${b.checkIn}</p>
            <p><strong>📆 Check-Out:</strong> ${b.checkOut}</p>
            <p><strong>💰 Room Charges:</strong> ₹${b.room.price}</p>
            <p><strong>💵 Total Amount:</strong> ₹${b.room.totalPrice}</p>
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

        const userEmailResult = await userEmailResponse.json();
        console.log("📧 User email sent →", userEmailResult);

        /* ------------------------------------------
         2️⃣ Send Admin Notification Email
         ------------------------------------------ */
        const adminEmailResponse = await fetch(
            "https://api.brevo.com/v3/smtp/email",
            {
                method: "POST",
                headers: {
                    accept: "application/json",
                    "api-key": BREVO_API_KEY,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
                    to: [{ email: OWNER_EMAIL }],
                    subject: `New Booking Received - ${b.room.title}`,
        //             htmlContent: `
        //     <h2>New Booking Alert 🛎️</h2>
        //     <p><b>Name:</b> ${b.firstName} ${b.lastName}</p>
        //     <p><b>Email:</b> ${b.email}</p>
        //     <p><b>Phone:</b> ${b.phone}</p>
        //     <p><b>Room:</b> ${b.room.title}</p>
        //     <p><b>Check-In:</b> ${b.checkIn}</p>
        //     <p><b>Check-Out:</b> ${b.checkOut}</p>
        //     <p><b>Total:</b> ₹${b.room.totalPrice}</p>
        //     <p><b>Booking Time:</b> ${bookingDate}</p>
                    //   `,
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
          <p><strong>👤 Guest:</strong> ${b.firstName} ${b.lastName}</p>
          <p><strong>📧 Email:</strong> ${b.email}</p>
          <p><strong>📞 Phone:</strong> ${b.phone}</p>
          <p><strong>🏠 Room:</strong> ${b.room.title}</p>
          ${b.subId ? `<p><strong>🆔 Sub Room ID:</strong> ${b.subId}</p>` : ""}
          <p><strong>📅 Check-In:</strong> ${b.checkIn}</p>
          <p><strong>📆 Check-Out:</strong> ${b.checkOut}</p>
          <p><strong>💵 Total Price:</strong> ₹${b.room.totalPrice}</p>
          <p><strong>🕒 Booking Date:</strong> ${bookingDate}</p>
        </td>
      </tr>
    </table>
  </div>
`,
                }),
            }
        );

        const adminEmailResult = await adminEmailResponse.json();
        console.log("📧 Admin email sent →", adminEmailResult);

        /* ------------------------------------------
         3️⃣ Save Booking in PostgreSQL (Supabase)
         ------------------------------------------ */

        const nights =
            (new Date(b.checkOut).getTime() - new Date(b.checkIn).getTime()) /
            (1000 * 60 * 60 * 24);

        const payload = {
            first_name: b.firstName,
            last_name: b.lastName,
            email: b.email,
            phone: b.phone,

            room_id: b.room.id,
            room_title: b.room.title,
            room_price: b.room.price,
            room_total_price: b.room.totalPrice,
            room_thumbnail: b.room.thumbnail || null,

            adults: b.adults,
            children: b.children || 0,

            check_in: b.checkIn,
            check_out: b.checkOut,
            stay_nights: nights,

            payment_order_id: b.payment?.orderId,
            payment_payment_id: b.payment?.paymentId,
            payment_signature: b.payment?.signature,
            payment_status: b.payment?.status || "paid",

            booking_source: "Website",
            remarks: b.remarks || "",

            ip_address: req.ip,
            user_agent: req.headers["user-agent"] || "",
            geo_location: b.geo_location || {},

            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };

        const { data, error } = await supabase
            .from("bookings")
            .insert([payload])
            .select()
            .single();

        if (error) throw error;

        console.log("📦 Booking saved in PostgreSQL →", data);

        return res.json({
            success: true,
            message: "Booking confirmed, emails sent, booking saved!",
            userEmailResult,
            adminEmailResult,
            booking: data,
        });
    } catch (err: any) {
        console.error("❌ Booking confirm error:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to process booking",
            error: err.message,
        });
    }
};



export const getAllBookings = async (_req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const formatted = data.map((item) => ({
      id: item.id,

      firstName: item.first_name,
      lastName: item.last_name,
      email: item.email,
      phone: item.phone,

      room: item.room,
      checkIn: item.check_in,
      checkOut: item.check_out,
      subId: item.sub_id,

      bookingDate: item.booking_date,
      createdAt: item.created_at,

      // ⭐ Payment Block (Matches EXACT MongoDB output)
      payment: item.payment
        ? {
          orderId: item.payment.orderId || null,
          paymentId: item.payment.paymentId || null,
          signature: item.payment.signature || null,
          status: item.payment.status || "paid",
        }
        : null,
     
      // first_name: item.firstName,
      // last_name: item.lastName,
      // email: item.email,
      // phone: item.phone,

      // room_id: item.room.id,
      // room_title: item.room.title,
      // room_price: item.room.price,
      // room_total_price: item.room.totalPrice,
      // room_thumbnail: item.room.thumbnail || null,

      // adults: item.adults,
      // children: item.children || 0,

      // check_in: item.checkIn,
      // check_out: item.checkOut,
      // stay_nights: item.nights,

      // payment_order_id: item.payment?.orderId,
      // payment_payment_id: item.payment?.paymentId,
      // payment_signature: item.payment?.signature,
      // payment_status: item.payment?.status || "paid",

      // booking_source: "Website",
      // remarks: item.remarks || "",

      // created_at: new Date().toISOString(),
      // updated_at: new Date().toISOString(),
    }));

    return res.json({ success: true, data: formatted });

  } catch (err: any) {
    console.error("❌ Fetch bookings error:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings ❌",
    });
  }
};