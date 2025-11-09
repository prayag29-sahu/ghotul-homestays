// // src/routes/landingQueryRoutes.ts
// import express from "express";
// import dotenv from "dotenv";
// import fetch from "node-fetch";

// dotenv.config();

// const router = express.Router();

// const BREVO_API_KEY = process.env.BREVO_API_KEY!;
// const OWNER_EMAIL = "ghotulind@gmail.com";

// // 📩 Landing page inquiry route
// router.post("/", async (req, res) => {
//   try {
//     const { name, phone, roomType, persons, message } = req.body;

//     if (!name || !phone) {
//       return res.status(400).json({
//         success: false,
//         message: "Name and phone are required fields.",
//       });
//     }

//     // ============================
//     // 1️⃣ Email to OWNER
//     // ============================
//     const ownerEmailBody = {
//       sender: { name: "Ghotul Website", email: OWNER_EMAIL },
//       to: [{ email: OWNER_EMAIL }],
//       subject: `📩 New Inquiry from ${name} - Ghotul Website`,
//       htmlContent: `
//         <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f9f9f9; padding: 30px;">
//           <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); overflow: hidden; border-top: 6px solid #8B3B0F;">
//             <div style="text-align: center; padding: 25px 0; background: #fdf4ef;">
//               <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" width="80" alt="Ghotul Logo" style="border-radius: 50%;" />
//               <h2 style="color: #8B3B0F; margin-top: 10px;">Ghotul Homestays</h2>
//               <p style="font-size: 14px; color: #555;">New Customer Inquiry from Landing Page</p>
//             </div>

//             <div style="padding: 30px;">
//               <h3 style="color: #333;">🧾 Inquiry Details</h3>
//               <table style="width: 100%; border-collapse: collapse;">
//                 <tr><td style="font-weight:bold; padding:8px;">Name:</td><td>${name}</td></tr>
//                 <tr><td style="font-weight:bold; padding:8px;">Phone:</td><td>${phone}</td></tr>
//                 <tr><td style="font-weight:bold; padding:8px;">Room Type:</td><td>${roomType || "Not specified"}</td></tr>
//                 <tr><td style="font-weight:bold; padding:8px;">No. of Guests:</td><td>${persons}</td></tr>
//                 <tr><td style="font-weight:bold; padding:8px;">Message:</td><td>${message || "No message provided."}</td></tr>
//               </table>
//               <p style="margin-top: 20px; font-size: 14px; color: #555;">Please reach out to this guest soon.</p>
//             </div>

//             <div style="background:#fdf4ef;text-align:center;padding:15px 0;">
//               <p style="font-size:13px;color:#777;">© ${new Date().getFullYear()} Ghotul Homestays | <a href="https://ghotulstays.com" style="color:#8B3B0F;">Visit Website</a></p>
//             </div>
//           </div>
//         </div>`,
//     };

//     // ============================
//     // 2️⃣ Thank-you Email to USER
//     // ============================
//     const thankYouBody = {
//       sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
//       to: [{ email: phone.includes("@") ? phone : `${phone}@example.com` }], // fallback if no email (phone-based)
//       subject: "🌿 Thank You for Reaching Out - Ghotul Homestays",
//       htmlContent: `
//         <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color:#f8f8f8; padding:30px;">
//           <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;box-shadow:0 4px 12px rgba(0,0,0,0.1);border-top:6px solid #8B3B0F;">
//             <div style="text-align:center;padding:25px;background:#fdf4ef;">
//               <img src="https://ghotulstays.com/_next/image?url=%2FImages%2Fghotul-logo.png&w=128&q=75" width="70" alt="Ghotul Logo" style="border-radius:50%;" />
//               <h2 style="color:#8B3B0F;margin-top:10px;">Thank You, ${name}!</h2>
//             </div>
//             <div style="padding:30px;text-align:center;">
//               <p style="font-size:15px;color:#444;">We’ve received your inquiry and our team will contact you shortly.</p>
//               <p style="font-size:14px;color:#777;">We’re excited to host you at <strong>Ghotul Homestays</strong> — where comfort meets culture.</p>
//               <a href="https://ghotulstays.com" style="display:inline-block;margin-top:15px;padding:10px 20px;background:#8B3B0F;color:#fff;border-radius:8px;text-decoration:none;">Visit Our Website</a>
//             </div>
//           </div>
//         </div>`,
//     };

//     // Send both emails via Brevo
//     const sendOwner = await fetch("https://api.brevo.com/v3/smtp/email", {
//       method: "POST",
//       headers: {
//         "accept": "application/json",
//         "api-key": BREVO_API_KEY,
//         "content-type": "application/json",
//       },
//       body: JSON.stringify(ownerEmailBody),
//     });

//     const sendUser = await fetch("https://api.brevo.com/v3/smtp/email", {
//       method: "POST",
//       headers: {
//         "accept": "application/json",
//         "api-key": BREVO_API_KEY,
//         "content-type": "application/json",
//       },
//       body: JSON.stringify(thankYouBody),
//     });

//     const ownerRes = await sendOwner.json();
//     const userRes = await sendUser.json();

//     console.log("Owner email result:", ownerRes);
//     console.log("User email result:", userRes);

//     res.status(200).json({
//       success: true,
//       message: "Inquiry sent successfully to owner and user ✅",
//     });
//   } catch (error) {
//     console.error("Error sending emails:", error);
//     res.status(500).json({
//       success: false,
//       message: "Failed to send inquiry emails ❌",
//     });
//   }
// });

// export default router;








import express from "express";
import { sendLandingInquiry } from "../controllers/landingQueryController.js";

const router = express.Router();
router.post("/", sendLandingInquiry);
export default router;
