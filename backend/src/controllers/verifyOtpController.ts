// // backend/controllers/verifyOtpController.ts
// import { Request, Response } from "express";
// import { db } from "../config/firebaseAdmin.js";

// export const verifyOtp = async (req: Request, res: Response) => {
//     try {
//         const { email, uid, otp } = req.body;
//         if (!email || !uid || !otp) {
//             return res.status(400).json({ success: false, error: "Missing fields (email, uid, otp required)" });
//         }

//         const pendingDocRef = db.collection("pendingUsers").doc(uid);
//         const pendingDoc = await pendingDocRef.get();

//         if (!pendingDoc.exists) {
//             return res.status(400).json({ success: false, error: "Pending user not found" });
//         }

//         const data = pendingDoc.data() as any;

//         if (data.verified === true) {
//             return res.status(200).json({ success: true, message: "Already verified" });
//         }

//         const now = new Date();
//         const expiresAt = data.otpExpires ? new Date(data.otpExpires) : null;
//         if (!expiresAt || now > expiresAt) {
//             return res.status(400).json({ success: false, error: "OTP expired" });
//         }

//         if (data.otp !== otp) {
//             return res.status(400).json({ success: false, error: "Invalid OTP" });
//         }

//         // Mark pending user verified
//         await pendingDocRef.update({
//             verified: true,
//             verifiedAt: new Date().toISOString(),
//             otp: null,
//             otpExpires: null,
//         });

//         // Create final user doc in "users" collection keyed by uid
//         await db.collection("users").doc(uid).set({
//             uid,
//             email: data.email,
//             username: data.username,
//             verified: true,
//             createdAt: new Date().toISOString(),
//         });

//         return res.status(200).json({ success: true, message: "OTP verified" });
//     } catch (err: any) {
//         console.error("❌ verifyOtp error:", err);
//         return res.status(500).json({ success: false, error: "Internal Server Error" });
//     }
// };

// export default verifyOtp;






// backend/controllers/verifyOtpController.ts
import { Request, Response } from "express";
import { db } from "../config/firebaseAdmin.js";
import { sendEmail } from "../lib/brevo.js"; // ✅ matches your existing brevo file

export const verifyOtp = async (req: Request, res: Response) => {
    try {
        const { email, uid, otp } = req.body;

        if (!email || !uid || !otp) {
            return res.status(400).json({ success: false, error: "Missing fields (email, uid, otp required)" });
        }

        const pendingDocRef = db.collection("pendingUsers").doc(uid);
        const pendingDoc = await pendingDocRef.get();

        if (!pendingDoc.exists) {
            return res.status(400).json({ success: false, error: "Pending user not found" });
        }

        const data = pendingDoc.data();
        if (!data) {
            return res.status(400).json({ success: false, error: "User data missing" });
        }

        if (data.verified === true) {
            return res.status(200).json({ success: true, message: "Already verified" });
        }

        const now = new Date();
        const expiresAt = data.otpExpires ? new Date(data.otpExpires) : null;
        if (!expiresAt || now > expiresAt) {
            return res.status(400).json({ success: false, error: "OTP expired" });
        }

        if (data.otp !== otp) {
            return res.status(400).json({ success: false, error: "Invalid OTP" });
        }

        // ✅ Mark verified
        await pendingDocRef.update({
            verified: true,
            verifiedAt: new Date().toISOString(),
            otp: null,
            otpExpires: null,
        });

        // ✅ Move to main user collection
        const userDoc = {
            uid,
            email: data.email,
            username: data.username || "",
            verified: true,
            createdAt: new Date().toISOString(),
        };
        await db.collection("users").doc(uid).set(userDoc);

        // ✅ Send confirmation email to user
        const userName = data.username || "User";
        await sendEmail(
            email,                      // toEmail
            userName,                   // toName
            "✅ Email Verified Successfully",  // subject
            `<p>Hi ${userName},</p>
            <p>Your email has been successfully verified.</p>
            <p>Welcome aboard 🎉</p>`
        );

        // ✅ Send admin notification email
        const adminEmail = process.env.ADMIN_EMAIL || "admin@yourapp.com";
        await sendEmail(
            adminEmail,                 // toEmail
            "Admin",                    // toName
            "🔔 New User Verified",     // subject
            `<p>User <b>${userName}</b> (${email}) has successfully verified their email at ${new Date().toISOString()}.</p>`
        );

        return res.status(200).json({ success: true, message: "OTP verified successfully" });

    } catch (err: any) {
        console.error("❌ verifyOtp error:", err);
        return res.status(500).json({ success: false, error: "Internal Server Error" });
    }
};

export default verifyOtp;
