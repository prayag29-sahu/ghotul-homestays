// // backend/src/controllers/landingQueryController.ts
// import { Request, Response } from "express";
// import Inquiry from "../models/InquiryModel.js";
// import fetch from "node-fetch";
// import dotenv from "dotenv";

// dotenv.config();

// const BREVO_API_KEY = process.env.BREVO_API_KEY!;
// const OWNER_EMAIL = "ghotulind@gmail.com";

// export const handleLandingQuery = async (req: Request, res: Response) => {
//   try {
//     const { name, phone, roomType, persons, message } = req.body;

//     if (!name || !phone)
//       return res.status(400).json({ success: false, message: "Name and phone are required" });

//     // 🧠 Save to MongoDB
//     const saved = await Inquiry.create({ name, phone, roomType, persons, message });

//     // 📩 Send notification email (Brevo)
//     await fetch("https://api.brevo.com/v3/smtp/email", {
//       method: "POST",
//       headers: {
//         accept: "application/json",
//         "api-key": BREVO_API_KEY,
//         "content-type": "application/json",
//       },
//       body: JSON.stringify({
//         sender: { name: "Ghotul Website", email: OWNER_EMAIL },
//         to: [{ email: OWNER_EMAIL }],
//         subject: `📩 New Inquiry from ${name}`,
//         htmlContent: `
//           <h3>New Customer Inquiry</h3>
//           <p><strong>Name:</strong> ${name}</p>
//           <p><strong>Phone:</strong> ${phone}</p>
//           <p><strong>Room Type:</strong> ${roomType || "Not specified"}</p>
//           <p><strong>Guests:</strong> ${persons}</p>
//           <p><strong>Message:</strong> ${message || "No message provided."}</p>
//         `,
//       }),
//     });

//     res.status(200).json({
//       success: true,
//       message: "Inquiry stored and email sent",
//       data: saved,
//     });
//   } catch (error) {
//     console.error("❌ Landing query error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     });
//   }
// };

// // 📊 Fetch all inquiries for dashboard
// export const getAllInquiries = async (_: Request, res: Response) => {
//   try {
//     const all = await Inquiry.find().sort({ createdAt: -1 });
//     res.status(200).json({ success: true, data: all });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Failed to fetch inquiries" });
//   }
// };



// backend/src/controllers/landingQueryController.ts
import { Request, Response } from "express";
import Inquiry from "../models/InquiryModel.js";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY!;
const OWNER_EMAIL = "ghotulind@gmail.com";

export const handleLandingQuery = async (req: Request, res: Response) => {
  try {
    const {
      name,
      phone,
      roomType,
      persons,
      message,

      // ⭐ UTM fields from frontend
      utm_source,
      utm_medium,
      utm_campaign,
      utm_keyword
    } = req.body;

    if (!name || !phone)
      return res.status(400).json({ success: false, message: "Name and phone are required" });

    // 🧠 Save to MongoDB
    const saved = await Inquiry.create({
      name,
      phone,
      roomType,
      persons,
      message,

      // ⭐ Save UTM fields
      utm_source,
      utm_medium,
      utm_campaign,
      utm_keyword
    });

    // 📩 Send notification email (Brevo)
    await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": BREVO_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "Ghotul Website", email: OWNER_EMAIL },
        to: [{ email: OWNER_EMAIL }],
        subject: `📩 New Inquiry from ${name}`,
        htmlContent: `
          <h3>New Customer Inquiry</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Room Type:</strong> ${roomType || "Not specified"}</p>
          <p><strong>Guests:</strong> ${persons}</p>
          <p><strong>Message:</strong> ${message || "No message provided."}</p>

          <hr>
          <h4>📊 UTM Tracking Details</h4>
          <p><strong>Source:</strong> ${utm_source || "N/A"}</p>
          <p><strong>Medium:</strong> ${utm_medium || "N/A"}</p>
          <p><strong>Campaign:</strong> ${utm_campaign || "N/A"}</p>
          <p><strong>Keyword:</strong> ${utm_keyword || "N/A"}</p>
        `,
      }),
    });

    res.status(200).json({
      success: true,
      message: "Inquiry stored and email sent",
      data: saved,
    });

  } catch (error) {
    console.error("❌ Landing query error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


// 📊 Fetch all inquiries for dashboard
export const getAllInquiries = async (_: Request, res: Response) => {
  try {
    const all = await Inquiry.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: all });
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch inquiries" });
  }
};
