// // import { Request, Response } from "express";
// // import fetch from "node-fetch";
// // import dotenv from "dotenv";

// // dotenv.config();

// // const BREVO_API_KEY = process.env.BREVO_API_KEY!;
// // const OWNER_EMAIL = "ghotulind@gmail.com";

// // export const sendLandingInquiry = async (req: Request, res: Response) => {
// //     try {
// //         const { name, phone, roomType, persons, message } = req.body;
// //         if (!name || !phone) {
// //             return res.status(400).json({ success: false, message: "Name and phone required" });
// //         }

// //         // 1️⃣ Owner email
// //         const ownerBody = {
// //             sender: { name: "Ghotul Website", email: OWNER_EMAIL },
// //             to: [{ email: OWNER_EMAIL }],
// //             subject: `📩 New Inquiry from ${name} - Ghotul Landing Page`,
// //             htmlContent: `
// //       <div style="font-family:Segoe UI;background:#fdfbf8;padding:30px;">
// //         <h2 style="color:#8B3B0F;">New Inquiry Received</h2>
// //         <p><b>Name:</b> ${name}</p>
// //         <p><b>Phone:</b> ${phone}</p>
// //         <p><b>Room Type:</b> ${roomType || "Not specified"}</p>
// //         <p><b>Guests:</b> ${persons}</p>
// //         <p><b>Message:</b> ${message || "No message provided"}</p>
// //         <hr/>
// //         <p>Visit <a href="https://ghotulstays.com">ghotulstays.com</a></p>
// //       </div>`,
// //         };

// //         // 2️⃣ Thank you email
// //         const userBody = {
// //             sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
// //             to: [{ email: phone.includes("@") ? phone : `${phone}@example.com` }],
// //             subject: "🌿 Thank You for Reaching Out - Ghotul Homestays",
// //             htmlContent: `
// //       <div style="font-family:Segoe UI;background:#fffaf3;padding:30px;text-align:center;">
// //         <h2 style="color:#8B3B0F;">Thank you, ${name}!</h2>
// //         <p>We’ve received your inquiry and will contact you shortly.</p>
// //         <a href="https://ghotulstays.com" style="background:#8B3B0F;color:#fff;padding:10px 20px;text-decoration:none;border-radius:8px;">Visit Website</a>
// //       </div>`,
// //         };

// //         const [ownerRes, userRes] = await Promise.all([
// //             fetch("https://api.brevo.com/v3/smtp/email", {
// //                 method: "POST",
// //                 headers: {
// //                     accept: "application/json",
// //                     "api-key": BREVO_API_KEY,
// //                     "Content-Type": "application/json",
// //                 },
// //                 body: JSON.stringify(ownerBody),
// //             }),
// //             fetch("https://api.brevo.com/v3/smtp/email", {
// //                 method: "POST",
// //                 headers: {
// //                     accept: "application/json",
// //                     "api-key": BREVO_API_KEY,
// //                     "Content-Type": "application/json",
// //                 },
// //                 body: JSON.stringify(userBody),
// //             }),
// //         ]);

// //         const ownerResult = await ownerRes.json();
// //         const userResult = await userRes.json();

// //         console.log("✅ Owner email:", ownerResult);
// //         console.log("✅ User email:", userResult);

// //         res.status(200).json({ success: true, message: "Inquiry sent successfully ✅" });
// //     } catch (err: any) {
// //         console.error("❌ Error in landingQuery:", err);
// //         res.status(500).json({ success: false, message: "Server error ❌" });
// //     }
// // };















// import { Request, Response } from "express";
// import fetch from "node-fetch";
// import dotenv from "dotenv";
// import Inquiry from "../models/InquiryModel.js"; // ✅ add model import

// dotenv.config();

// const BREVO_API_KEY = process.env.BREVO_API_KEY!;
// const OWNER_EMAIL = "ghotulind@gmail.com";

// /**
//  * 📩 Handles inquiry submission:
//  *  - Saves data in MongoDB
//  *  - Sends owner + user emails
//  *  - Returns success JSON
//  */
// export const sendLandingInquiry = async (req: Request, res: Response) => {
//     try {
//         const { name, phone, roomType, persons, message } = req.body;

//         // 🧾 Validation
//         if (!name || !phone) {
//             return res
//                 .status(400)
//                 .json({ success: false, message: "Name and phone required" });
//         }

//         // 1️⃣ Save inquiry to MongoDB (for marketing dashboard)
//         const newInquiry = await Inquiry.create({
//             name,
//             phone,
//             roomType,
//             persons,
//             message,
//         });

//         console.log("✅ Inquiry saved to DB:", newInquiry._id);

//         // 2️⃣ Prepare Owner Email
//         const ownerBody = {
//             sender: { name: "Ghotul Website", email: OWNER_EMAIL },
//             to: [{ email: OWNER_EMAIL }],
//             subject: `📩 New Inquiry from ${name} - Ghotul Landing Page`,
//             htmlContent: `
//         <div style="font-family:Segoe UI;background:#fdfbf8;padding:30px;">
//           <h2 style="color:#8B3B0F;">New Inquiry Received</h2>
//           <p><b>Name:</b> ${name}</p>
//           <p><b>Phone:</b> ${phone}</p>
//           <p><b>Room Type:</b> ${roomType || "Not specified"}</p>
//           <p><b>Guests:</b> ${persons}</p>
//           <p><b>Message:</b> ${message || "No message provided"}</p>
//           <hr/>
//           <p>Saved in Marketing Dashboard ✅</p>
//           <p>Visit <a href="https://ghotulstays.com">ghotulstays.com</a></p>
//         </div>`,
//         };

//         // 3️⃣ Prepare Thank You Email (User)
//         const userBody = {
//             sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
//             to: [{ email: phone.includes("@") ? phone : `${phone}@example.com` }],
//             subject: "🌿 Thank You for Reaching Out - Ghotul Homestays",
//             htmlContent: `
//         <div style="font-family:Segoe UI;background:#fffaf3;padding:30px;text-align:center;">
//           <h2 style="color:#8B3B0F;">Thank you, ${name}!</h2>
//           <p>We’ve received your inquiry and will contact you shortly.</p>
//           <a href="https://ghotulstays.com" style="background:#8B3B0F;color:#fff;padding:10px 20px;text-decoration:none;border-radius:8px;">Visit Website</a>
//         </div>`,
//         };

//         // 4️⃣ Send both emails parallelly
//         const [ownerRes, userRes] = await Promise.all([
//             fetch("https://api.brevo.com/v3/smtp/email", {
//                 method: "POST",
//                 headers: {
//                     accept: "application/json",
//                     "api-key": BREVO_API_KEY,
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(ownerBody),
//             }),
//             fetch("https://api.brevo.com/v3/smtp/email", {
//                 method: "POST",
//                 headers: {
//                     accept: "application/json",
//                     "api-key": BREVO_API_KEY,
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify(userBody),
//             }),
//         ]);

//         const ownerResult = (await ownerRes.json()) as Record<string, any>;
//         const userResult = (await userRes.json()) as Record<string, any>;


//         console.log("✅ Owner email sent:", ownerResult.messageId || ownerResult);
//         console.log("✅ User email sent:", userResult.messageId || userResult);

//         // ✅ Response for frontend
//         res.status(200).json({
//             success: true,
//             message: "Inquiry saved and emails sent successfully ✅",
//             inquiryId: newInquiry._id,
//         });
//     } catch (err: any) {
//         console.error("❌ Error in sendLandingInquiry:", err);
//         res
//             .status(500)
//             .json({ success: false, message: "Server error ❌", error: err.message });
//     }
// };

// /**
//  * 📊 Fetch all inquiries for marketing dashboard
//  */
// export const getAllInquiries = async (_req: Request, res: Response) => {
//     try {
//         const all = await Inquiry.find().sort({ createdAt: -1 });
//         res.status(200).json({ success: true, data: all });
//     } catch (err: any) {
//         console.error("❌ Fetch error:", err);
//         res
//             .status(500)
//             .json({ success: false, message: "Failed to fetch inquiries ❌" });
//     }
// };




import { Request, Response } from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import Inquiry from "../models/InquiryModel.js"; // ✅ add model import

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

/**
 * 📩 Handles inquiry submission:
 *  - Saves data in MongoDB
 *  - Sends owner + user emails
 *  - Returns success JSON
 */
export const sendLandingInquiry = async (req: Request, res: Response) => {
    try {
        const {
            name,
            phone,
            roomType,
            persons,
            message,

            // ⭐ UTM fields (added)
            utm_source,
            utm_medium,
            utm_campaign,
            utm_keyword,
        } = req.body;

        // 🧾 Validation
        if (!name || !phone) {
            return res
                .status(400)
                .json({ success: false, message: "Name and phone required" });
        }

        // 1️⃣ Save inquiry to MongoDB (for marketing dashboard)
        const newInquiry = await Inquiry.create({
            name,
            phone,
            roomType,
            persons,
            message,

            // ⭐ Save UTMs as well
            utm_source: utm_source || null,
            utm_medium: utm_medium || null,
            utm_campaign: utm_campaign || null,
            utm_keyword: utm_keyword || null,
        });

        console.log("✅ Inquiry saved to DB:", newInquiry._id);

        // 2️⃣ Prepare Owner Email (include UTM details)
        const ownerBody = {
            sender: { name: "Ghotul Website", email: OWNER_EMAIL },
            to: [{ email: OWNER_EMAIL }],
            subject: `📩 New Inquiry from ${name} - Ghotul Landing Page`,
            htmlContent: `
        <div style="font-family:Segoe UI;background:#fdfbf8;padding:30px;">
          <h2 style="color:#8B3B0F;">New Inquiry Received</h2>
          <p><b>Name:</b> ${name}</p>
          <p><b>Phone:</b> ${phone}</p>
          <p><b>Room Type:</b> ${roomType || "Not specified"}</p>
          <p><b>Guests:</b> ${persons}</p>
          <p><b>Message:</b> ${message || "No message provided"}</p>
          <hr/>
          <h4 style="color:#8B3B0F;">📊 UTM / Campaign Details</h4>
          <p><b>Source:</b> ${utm_source || "N/A"}</p>
          <p><b>Medium:</b> ${utm_medium || "N/A"}</p>
          <p><b>Campaign:</b> ${utm_campaign || "N/A"}</p>
          <p><b>Keyword:</b> ${utm_keyword || "N/A"}</p>
          <hr/>
          <p>Saved in Marketing Dashboard ✅</p>
          <p>Visit <a href="https://ghotulstays.com">ghotulstays.com</a></p>
        </div>`,
        };

        // 3️⃣ Prepare Thank You Email (User) — include light UTM summary
        const userBody = {
            sender: { name: "Ghotul Homestays", email: OWNER_EMAIL },
            to: [{ email: phone.includes("@") ? phone : `${phone}@example.com` }],
            subject: "🌿 Thank You for Reaching Out - Ghotul Homestays",
            htmlContent: `
        <div style="font-family:Segoe UI;background:#fffaf3;padding:30px;text-align:center;">
          <h2 style="color:#8B3B0F;">Thank you, ${name}!</h2>
          <p>We’ve received your inquiry and will contact you shortly.</p>
          <p style="font-size:13px;color:#6b5b4a;margin-top:12px;">
            <strong>Referral:</strong> ${utm_source || "Direct"}${utm_campaign ? ` • ${utm_campaign}` : ""}
          </p>
          <a href="https://ghotulstays.com" style="background:#8B3B0F;color:#fff;padding:10px 20px;text-decoration:none;border-radius:8px;">Visit Website</a>
        </div>`,
        };

        // 4️⃣ Send both emails parallelly
        const [ownerRes, userRes] = await Promise.all([
            fetch("https://api.brevo.com/v3/smtp/email", {
                method: "POST",
                headers: {
                    accept: "application/json",
                    "api-key": BREVO_API_KEY,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(ownerBody),
            }),
            fetch("https://api.brevo.com/v3/smtp/email", {
                method: "POST",
                headers: {
                    accept: "application/json",
                    "api-key": BREVO_API_KEY,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userBody),
            }),
        ]);

        const ownerResult = (await ownerRes.json()) as Record<string, any>;
        const userResult = (await userRes.json()) as Record<string, any>;


        console.log("✅ Owner email sent:", ownerResult.messageId || ownerResult);
        console.log("✅ User email sent:", userResult.messageId || userResult);

        // ✅ Response for frontend
        res.status(200).json({
            success: true,
            message: "Inquiry saved and emails sent successfully ✅",
            inquiryId: newInquiry._id,
        });
    } catch (err: any) {
        console.error("❌ Error in sendLandingInquiry:", err);
        res
            .status(500)
            .json({ success: false, message: "Server error ❌", error: err.message });
    }
};

/**
 * 📊 Fetch all inquiries for marketing dashboard
 */
export const getAllInquiries = async (_req: Request, res: Response) => {
    try {
        const all = await Inquiry.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: all });
    } catch (err: any) {
        console.error("❌ Fetch error:", err);
        res
            .status(500)
            .json({ success: false, message: "Failed to fetch inquiries ❌" });
    }
};
