




// // backend/controllers/emailOtpController.ts

// import dotenv from "dotenv";
// import axios from "axios";
// import { Request, Response } from "express";
// import { db } from "../config/firebaseAdmin.js"; // your Firebase Admin export

// dotenv.config();

// const BREVO_API_KEY = process.env.BREVO_API_KEY;
// const OWNER_EMAIL = process.env.OWNER_EMAIL || "ghotulind@gmail.com";
// const BASE_URL = process.env.BASE_URL || "https://ghotulstays.com";

// if (!BREVO_API_KEY) {
//   console.warn("⚠️ BREVO_API_KEY not set in .env");
// }

// // 🔹 Helper: Generate a 6-digit OTP
// const generateOtp = (): string =>
//   Math.floor(100000 + Math.random() * 900000).toString();

// // 🔹 Send OTP to User & Notify Admin
// export const sendOtp = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { email, name, uid } = req.body;
//     console.log("verifyOtp received:", req.body);


//     if (!email || !name || !uid) {
//       res.status(400).json({ success: false, error: "Missing fields (email, name, uid required)" });
//       return;
//     }

//     const otp = generateOtp();
//     const otpExpires = new Date(Date.now() + 5 * 60 * 1000).toISOString(); // expires in 5 min

//     // Save user data with OTP in Firestore
//     await db.collection("pendingUsers").doc(uid).set(
//       {
//         email,
//         username: name,
//         uid,
//         otp,
//         otpExpires,
//         verified: false,
//         createdAt: new Date().toISOString(),
//       },
//       { merge: true }
//     );

//     // 🔹 Message to user
//     const userMessage = {
//       sender: { name: "Ghotul Team", email: OWNER_EMAIL },
//       to: [{ email }],
//       subject: "🔐 Your Ghotul Verification Code",
//       htmlContent: `
//         <div style="font-family:Arial,Helvetica,sans-serif;background:#f7f7f7;padding:20px 0;">
//           <table align="center" width="100%" style="max-width:600px;background:#fff;border-radius:8px;overflow:hidden;">
//             <tr>
//               <td align="center" style="background:#8B3B0F;padding:18px;">
//                 <img src="${BASE_URL}/Images/ghotul-logo.png" alt="Ghotul" width="80" style="display:block;margin-bottom:8px;" />
//                 <h2 style="color:#fff;margin:0;">Ghotul Homestays</h2>
//               </td>
//             </tr>
//             <tr>
//               <td style="padding:20px;color:#333;">
//                 <p>Hi <strong>${name}</strong>,</p>
//                 <p>Use the code below to verify your email. This code will expire in 5 minutes.</p>
//                 <div style="text-align:center;margin:20px 0;">
//                   <div style="display:inline-block;padding:16px 24px;border-radius:8px;background:#f3f0ec;font-size:28px;letter-spacing:6px;color:#8B3B0F;font-weight:700;">
//                     ${otp}
//                   </div>
//                 </div>
//                 <p style="font-size:13px;color:#666;">If you did not request this, ignore this email.</p>
//               </td>
//             </tr>
//             <tr>
//               <td align="center" style="background:#f9f9f9;padding:12px;color:#777;font-size:13px;">
//                 <p>📧 ${OWNER_EMAIL}</p>
//               </td>
//             </tr>
//           </table>
//         </div>
//       `,
//     };

//     // 🔹 Message to Admin
//     const adminMessage = {
//       sender: { name: "Ghotul Registration Bot", email: OWNER_EMAIL },
//       to: [{ email: OWNER_EMAIL }],
//       subject: "🆕 New User Requested Verification OTP",
//       htmlContent: `
//         <div style="font-family:Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
//           <table align="center" width="100%" cellpadding="0" cellspacing="0" 
//             style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;
//                 box-shadow:0 4px 20px rgba(0,0,0,0.1);">
//             <tr>
//               <td align="center" style="background-color:#8B3B0F;padding:20px 0;">
//                 <img src="${BASE_URL}/Images/ghotul-logo.png" alt="Ghotul Logo" width="90" 
//                      style="display:block;margin-bottom:10px;" />
//                 <h1 style="color:#fff;font-size:22px;margin:0;">New OTP Request</h1>
//               </td>
//             </tr>
//             <tr>
//               <td style="padding:30px;color:#333;">
//                 <p style="font-size:16px;">Hello Admin,</p>
//                 <p>A user has requested a new OTP for verification:</p>
//                 <table width="100%" style="margin-top:20px;border-collapse:collapse;">
//                   <tr><td style="font-weight:bold;">Name:</td><td>${name}</td></tr>
//                   <tr><td style="font-weight:bold;">Email:</td><td>${email}</td></tr>
//                   <tr><td style="font-weight:bold;">UID:</td><td>${uid}</td></tr>
//                   <tr><td style="font-weight:bold;">OTP:</td><td>${otp}</td></tr>
//                   <tr><td style="font-weight:bold;">Expires At:</td><td>${otpExpires}</td></tr>
//                 </table>
//               </td>
//             </tr>
//           </table>
//         </div>
//       `,
//     };

//     // 🔹 Send both emails concurrently
//     await Promise.all([
//       axios.post("https://api.brevo.com/v3/smtp/email", userMessage, {
//         headers: {
//           "api-key": BREVO_API_KEY,
//           "Content-Type": "application/json",
//         },
//       }),
//       axios.post("https://api.brevo.com/v3/smtp/email", adminMessage, {
//         headers: {
//           "api-key": BREVO_API_KEY,
//           "Content-Type": "application/json",
//         },
//       }),
//     ]);

//     res.status(200).json({ success: true, message: "OTP sent successfully (user + admin notified)" });
//   } catch (err: any) {
//     console.error("❌ sendOtp error:", err?.response?.data || err.message || err);
//     res.status(500).json({ success: false, error: "Failed to send OTP" });
//   }
// };

// // 🔹 Verify OTP
// export const verifyOtp = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { email, uid, otp } = req.body;

//     if (!email || !uid || !otp) {
//       res.status(400).json({ success: false, error: "Missing fields" });
//       return;
//     }
//     console.log("verifyOtp received:", req.body);

//     const docRef = db.collection("pendingUsers").doc(uid);
//     const snapshot = await docRef.get();

//     if (!snapshot.exists) {
//       res.status(400).json({ success: false, error: "Pending user not found" });
//       return;
//     }

//     const data = snapshot.data();
//     if (!data) {
//       res.status(400).json({ success: false, error: "User data missing" });
//       return;
//     }

//     if (data.verified === true) {
//       res.status(200).json({ success: true, message: "Already verified" });
//       return;
//     }

//     const now = new Date();
//     const expiresAt = data.otpExpires ? new Date(data.otpExpires) : null;

//     if (!expiresAt || now > expiresAt) {
//       res.status(400).json({ success: false, error: "OTP expired" });
//       return;
//     }

//     if (data.otp !== otp) {
//       res.status(400).json({ success: false, error: "Invalid OTP" });
//       return;
//     }

//     // ✅ Mark as verified
//     await docRef.update({
//       verified: true,
//       verifiedAt: new Date().toISOString(),
//       otp: null,
//       otpExpires: null,
//     });

//     // ✅ Move user to final 'users' collection
//     await db.collection("users").doc(uid).set(
//       {
//         uid,
//         email: data.email,
//         username: data.username,
//         verified: true,
//         createdAt: new Date().toISOString(),
//       },
//       { merge: true }
//     );

//     res.status(200).json({ success: true, message: "OTP verified successfully" });
//   } catch (err: any) {
//     console.error("❌ verifyOtp error:", err?.response?.data || err.message || err);
//     res.status(500).json({ success: false, error: "Internal Server Error" });
//   }
// };





// working email verification



// import dotenv from "dotenv";
// import axios from "axios";
// import { Request, Response } from "express";
// import { db } from "../config/firebaseAdmin.js";

// dotenv.config();

// const BREVO_API_KEY = process.env.BREVO_API_KEY;
// const OWNER_EMAIL = process.env.OWNER_EMAIL || "ghotulind@gmail.com";
// const BASE_URL = process.env.BASE_URL || "https://ghotulstays.com";

// if (!BREVO_API_KEY) {
//   console.warn("⚠️ BREVO_API_KEY not set in .env");
// }

// // 🔹 Helper: Generate 6-digit OTP
// const generateOtp = (): string =>
//   Math.floor(100000 + Math.random() * 900000).toString();

// /**
//  * ✅ Send OTP (user + admin)
//  */
// export const sendOtp = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { email, name, uid } = req.body;

//     if (!email || !name || !uid) {
//       res.status(400).json({ success: false, error: "Missing fields (email, name, uid required)" });
//       return;
//     }

//     const otp = generateOtp();
//     const otpExpires = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 min expiry

//     // 🔹 Save pending user in Firestore
//     await db.collection("pendingUsers").doc(uid).set(
//       {
//         email,
//         username: name,
//         uid,
//         otp,
//         otpExpires,
//         verified: false,
//         createdAt: new Date().toISOString(),
//       },
//       { merge: true }
//     );

//     // 🔹 Prepare Brevo emails (keep your full HTML design)
//     const userMessage = {
//       sender: { name: "Ghotul Team", email: OWNER_EMAIL },
//       to: [{ email }],
//       subject: "🔐 Your Ghotul Verification Code",
//       htmlContent: `
//         <div style="font-family:Arial,Helvetica,sans-serif;background:#f7f7f7;padding:20px 0;">
//           <table align="center" width="100%" style="max-width:600px;background:#fff;border-radius:8px;overflow:hidden;">
//             <tr>
//               <td align="center" style="background:#8B3B0F;padding:18px;">
//                 <img src="${BASE_URL}/Images/ghotul-logo.png" alt="Ghotul" width="80" style="display:block;margin-bottom:8px;" />
//                 <h2 style="color:#fff;margin:0;">Ghotul Homestays</h2>
//               </td>
//             </tr>
//             <tr>
//               <td style="padding:20px;color:#333;">
//                 <p>Hi <strong>${name}</strong>,</p>
//                 <p>Use the code below to verify your email. This code will expire in 10 minutes.</p>
//                 <div style="text-align:center;margin:20px 0;">
//                   <div style="display:inline-block;padding:16px 24px;border-radius:8px;background:#f3f0ec;font-size:28px;letter-spacing:6px;color:#8B3B0F;font-weight:700;">
//                     ${otp}
//                   </div>
//                 </div>
//                 <p style="font-size:13px;color:#666;">If you did not request this, ignore this email.</p>
//               </td>
//             </tr>
//             <tr>
//               <td align="center" style="background:#f9f9f9;padding:12px;color:#777;font-size:13px;">
//                 <p>📧 ${OWNER_EMAIL}</p>
//               </td>
//             </tr>
//           </table>
//         </div>
//       `,
//     };

//     const adminMessage = {
//       sender: { name: "Ghotul Registration Bot", email: OWNER_EMAIL },
//       to: [{ email: OWNER_EMAIL }],
//       subject: "🆕 New User Requested Verification OTP",
//       htmlContent: `
//         <div style="font-family:Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
//           <table align="center" width="100%" cellpadding="0" cellspacing="0" 
//             style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;
//                 box-shadow:0 4px 20px rgba(0,0,0,0.1);">
//             <tr>
//               <td align="center" style="background-color:#8B3B0F;padding:20px 0;">
//                 <img src="${BASE_URL}/Images/ghotul-logo.png" alt="Ghotul Logo" width="90" 
//                      style="display:block;margin-bottom:10px;" />
//                 <h1 style="color:#fff;font-size:22px;margin:0;">New OTP Request</h1>
//               </td>
//             </tr>
//             <tr>
//               <td style="padding:30px;color:#333;">
//                 <p style="font-size:16px;">Hello Admin,</p>
//                 <p>A user has requested a new OTP for verification:</p>
//                 <table width="100%" style="margin-top:20px;border-collapse:collapse;">
//                   <tr><td style="font-weight:bold;">Name:</td><td>${name}</td></tr>
//                   <tr><td style="font-weight:bold;">Email:</td><td>${email}</td></tr>
//                   <tr><td style="font-weight:bold;">UID:</td><td>${uid}</td></tr>
//                   <tr><td style="font-weight:bold;">OTP:</td><td>${otp}</td></tr>
//                   <tr><td style="font-weight:bold;">Expires At:</td><td>${otpExpires}</td></tr>
//                 </table>
//               </td>
//             </tr>
//           </table>
//         </div>
//       `,
//     };

//     // 🔹 Send both emails concurrently
//     await Promise.all([
//       axios.post("https://api.brevo.com/v3/smtp/email", userMessage, {
//         headers: {
//           "api-key": BREVO_API_KEY,
//           "Content-Type": "application/json",
//         },
//       }),
//       axios.post("https://api.brevo.com/v3/smtp/email", adminMessage, {
//         headers: {
//           "api-key": BREVO_API_KEY,
//           "Content-Type": "application/json",
//         },
//       }),
//     ]);

//     console.log(`✅ OTP sent to ${email}: ${otp}`);
//     res.status(200).json({ success: true, message: "OTP sent successfully (user + admin notified)" });
//   } catch (err: any) {
//     console.error("❌ sendOtp error:", err?.response?.data || err.message || err);
//     res.status(500).json({ success: false, error: "Failed to send OTP" });
//   }
// };

// /**
//  * ✅ Verify OTP
//  */
// export const verifyOtp = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { email, uid, otp } = req.body;

//     if (!email || !uid || !otp) {
//       res.status(400).json({ success: false, error: "Missing fields" });
//       return;
//     }

//     const docRef = db.collection("pendingUsers").doc(uid);
//     const snapshot = await docRef.get();

//     if (!snapshot.exists) {
//       res.status(400).json({ success: false, error: "Pending user not found" });
//       return;
//     }

//     const data = snapshot.data();
//     if (!data) {
//       res.status(400).json({ success: false, error: "User data missing" });
//       return;
//     }

//     // ⏰ Check expiry
//     const now = new Date();
//     const expiresAt = data.otpExpires ? new Date(data.otpExpires) : null;

//     if (!expiresAt || now > expiresAt) {
//       res.status(400).json({ success: false, error: "OTP expired" });
//       return;
//     }

//     // ❌ Wrong OTP
//     if (data.otp?.toString().trim() !== otp.toString().trim()) {
//       res.status(400).json({ success: false, error: "Invalid OTP" });
//       return;
//     }

//     // ✅ Success → Move to verified users
//     await db.collection("users").doc(uid).set(
//       {
//         uid,
//         email: data.email,
//         username: data.username,
//         verified: true,
//         createdAt: data.createdAt || new Date().toISOString(),
//       },
//       { merge: true }
//     );

//     // Delete pending entry
//     await docRef.delete();

//     console.log(`✅ OTP verified for ${email}`);
//     res.status(200).json({ success: true, message: "OTP verified successfully!" });
//   } catch (err: any) {
//     console.error("❌ verifyOtp error:", err?.response?.data || err.message || err);
//     res.status(500).json({ success: false, error: "Internal Server Error" });
//   }
// };



// /**
//  * ✅ Get all pending (OTP sent but not verified) users
//  */
// export const getAllPendingUsers = async (_req: Request, res: Response) => {
//   try {
//     const snapshot = await db.collection("pendingUsers")
//       .orderBy("createdAt", "desc")
//       .get();

//     const data = snapshot.docs.map((doc) => ({
//       id: doc.id,
//       ...doc.data(),
//     }));

//     res.status(200).json({ success: true, data });
//   } catch (err: any) {
//     console.error("❌ Fetch pending users error:", err);
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch pending users ❌",
//     });
//   }
// };


// /**
//  * ✅ Get all verified (registered) users
//  */
// export const getAllVerifiedUsers = async (_req: Request, res: Response) => {
//   try {
//     const snapshot = await db.collection("users")
//       .orderBy("createdAt", "desc")
//       .get();

//     const data = snapshot.docs.map((doc) => ({
//       id: doc.id,
//       ...doc.data(),
//     }));

//     res.status(200).json({ success: true, data });
//   } catch (err: any) {
//     console.error("❌ Fetch verified users error:", err);
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch verified users ❌",
//     });
//   }
// };




import dotenv from "dotenv";
import axios from "axios";
import { Request, Response } from "express";
import { db } from "../config/firebaseAdmin.js";

// ⭐ NEW — MongoDB Model
import EmailVerification from "../models/EmailVerification.js";

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const OWNER_EMAIL = process.env.OWNER_EMAIL || "ghotulind@gmail.com";
const BASE_URL = process.env.BASE_URL || "https://ghotulstays.com";

if (!BREVO_API_KEY) {
  console.warn("⚠️ BREVO_API_KEY not set in .env");
}

// --------------------------
// Helper: Generate OTP
// --------------------------
const generateOtp = (): string =>
  Math.floor(100000 + Math.random() * 900000).toString();


// ======================================================
// ✅ SEND OTP (EMAIL TO USER + ADMIN) + SAVE IN DB
// ======================================================
export const sendOtp = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, name, uid } = req.body;

    if (!email || !name || !uid) {
      res.status(400).json({
        success: false,
        error: "Missing fields (email, name, uid required)",
      });
      return;
    }

    const otp = generateOtp();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 min

    // ⭐ FIRESTORE (Original — unchanged)
    await db.collection("pendingUsers").doc(uid).set(
      {
        email,
        username: name,
        uid,
        otp,
        otpExpires,
        verified: false,
        createdAt: new Date().toISOString(),
      },
      { merge: true }
    );

    // ⭐ NEW: Save in MongoDB
    await EmailVerification.findOneAndUpdate(
      { uid },
      {
        email,
        username: name,
        uid,
        otp,
        otpExpires: new Date(otpExpires),
        verified: false,
      },
      { upsert: true, new: true }
    );

    // --------------------------
    // Prepare Brevo Emails
    // --------------------------

    const userMessage = {
      sender: { name: "Ghotul Team", email: OWNER_EMAIL },
      to: [{ email }],
      subject: "🔐 Your Ghotul Verification Code",
      htmlContent: `
        <div style="font-family:Arial,Helvetica,sans-serif;background:#f7f7f7;padding:20px 0;">
          <table align="center" width="100%" style="max-width:600px;background:#fff;border-radius:8px;overflow:hidden;">
            <tr>
              <td align="center" style="background:#8B3B0F;padding:18px;">
                <img src="${BASE_URL}/Images/ghotul-logo.png" alt="Ghotul" width="80" style="display:block;margin-bottom:8px;" />
                <h2 style="color:#fff;margin:0;">Ghotul Homestays</h2>
              </td>
            </tr>
            <tr>
              <td style="padding:20px;color:#333;">
                <p>Hi <strong>${name}</strong>,</p>
                <p>Use the code below to verify your email. This code will expire in 10 minutes.</p>
                <div style="text-align:center;margin:20px 0;">
                  <div style="display:inline-block;padding:16px 24px;border-radius:8px;background:#f3f0ec;font-size:28px;letter-spacing:6px;color:#8B3B0F;font-weight:700;">
                    ${otp}
                  </div>
                </div>
                <p style="font-size:13px;color:#666;">If you did not request this, ignore this email.</p>
              </td>
            </tr>
          </table>
        </div>
      `,
    };

    const adminMessage = {
      sender: { name: "Ghotul Registration Bot", email: OWNER_EMAIL },
      to: [{ email: OWNER_EMAIL }],
      subject: "🆕 New User Requested Verification OTP",
      htmlContent: `
        <div style="font-family:Arial,sans-serif;background-color:#f7f7f7;padding:40px 0;">
          <table align="center" width="100%" cellpadding="0" cellspacing="0" 
            style="max-width:650px;background:#ffffff;border-radius:12px;overflow:hidden;">
            <tr>
              <td align="center" style="background-color:#8B3B0F;padding:20px 0;">
                <img src="${BASE_URL}/Images/ghotul-logo.png" width="90" />
                <h1 style="color:#fff;font-size:22px;margin:0;">New OTP Request</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:30px;color:#333;">
                <p>Name: ${name}</p>
                <p>Email: ${email}</p>
                <p>UID: ${uid}</p>
                <p>OTP: ${otp}</p>
                <p>Expires At: ${otpExpires}</p>
              </td>
            </tr>
          </table>
        </div>
      `,
    };

    // Send both emails
    await Promise.all([
      axios.post("https://api.brevo.com/v3/smtp/email", userMessage, {
        headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
      }),
      axios.post("https://api.brevo.com/v3/smtp/email", adminMessage, {
        headers: { "api-key": BREVO_API_KEY, "Content-Type": "application/json" },
      }),
    ]);

    res.status(200).json({
      success: true,
      message: "OTP sent successfully (user + admin notified)",
    });
  } catch (err: any) {
    console.error("❌ sendOtp error:", err?.response?.data || err.message);
    res.status(500).json({ success: false, error: "Failed to send OTP" });
  }
};



// ======================================================
// ✅ VERIFY OTP (Firestore + MongoDB Update)
// ======================================================
export const verifyOtp = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, uid, otp } = req.body;

    if (!email || !uid || !otp) {
      res.status(400).json({ success: false, error: "Missing fields" });
      return;
    }

    const docRef = db.collection("pendingUsers").doc(uid);
    const snapshot = await docRef.get();

    if (!snapshot.exists) {
      res.status(400).json({ success: false, error: "Pending user not found" });
      return;
    }

    const data = snapshot.data();
    if (!data) {
      res.status(400).json({ success: false, error: "User data missing" });
      return;
    }

    const now = new Date();
    const expiresAt = data.otpExpires ? new Date(data.otpExpires) : null;

    if (!expiresAt || now > expiresAt) {
      res.status(400).json({ success: false, error: "OTP expired" });
      return;
    }

    if (data.otp?.toString().trim() !== otp.toString().trim()) {
      res.status(400).json({ success: false, error: "Invalid OTP" });
      return;
    }

    // ⭐ FIRESTORE (Move to users)
    await db.collection("users").doc(uid).set(
      {
        uid,
        email: data.email,
        username: data.username,
        verified: true,
        createdAt: data.createdAt || new Date().toISOString(),
      },
      { merge: true }
    );

    await docRef.delete();

    // ⭐ UPDATE MONGODB
    await EmailVerification.findOneAndUpdate(
      { uid },
      {
        verified: true,
        otp: null,
        otpExpires: null,
        updatedAt: new Date(),
      }
    );

    res.status(200).json({
      success: true,
      message: "OTP verified successfully!",
      user: {
        uid,
        email: data.email,
        username: data.username
      }
    });
  } catch (err: any) {
    console.error("❌ verifyOtp error:", err?.response?.data || err.message);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};



// ======================================================
// GET ALL PENDING USERS (Firestore)
// ======================================================
export const getAllPendingUsers = async (_req: Request, res: Response) => {
  try {
    const snapshot = await db.collection("pendingUsers")
      .orderBy("createdAt", "desc")
      .get();

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({ success: true, data });
  } catch (err: any) {
    console.error("❌ Fetch pending users error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch pending users ❌",
    });
  }
};


// ======================================================
// GET ALL VERIFIED USERS (Firestore)
// ======================================================
export const getAllVerifiedUsers = async (_req: Request, res: Response) => {
  try {
    const snapshot = await db.collection("users")
      .orderBy("createdAt", "desc")
      .get();

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({ success: true, data });
  } catch (err: any) {
    console.error("❌ Fetch verified users error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch verified users ❌",
    });
  }
};


// ======================================================
// ⭐ NEW: GET ALL EMAIL VERIFICATION RECORDS (MongoDB)
// ======================================================
export const getAllEmailVerifications = async (_req: Request, res: Response) => {
  try {
    const all = await EmailVerification.find().sort({ createdAt: -1 });

    const data = all.map((item) => ({
      id: item._id,
      email: item.email,
      username: item.username,
      uid: item.uid,
      otp: item.otp,
      otpExpires: item.otpExpires,
      verified: item.verified,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));

    res.status(200).json({ success: true, data });
  } catch (err: any) {
    console.error("❌ Fetch Email Verification error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch email verification records ❌",
    });
  }
};


