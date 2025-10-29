// backend/controllers/verifyOtpController.ts
import { Request, Response } from "express";
import { db } from "../config/firebaseAdmin.js";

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

        const data = pendingDoc.data() as any;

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

        // Mark pending user verified
        await pendingDocRef.update({
            verified: true,
            verifiedAt: new Date().toISOString(),
            otp: null,
            otpExpires: null,
        });

        // Create final user doc in "users" collection keyed by uid
        await db.collection("users").doc(uid).set({
            uid,
            email: data.email,
            username: data.username,
            verified: true,
            createdAt: new Date().toISOString(),
        });

        return res.status(200).json({ success: true, message: "OTP verified" });
    } catch (err: any) {
        console.error("❌ verifyOtp error:", err);
        return res.status(500).json({ success: false, error: "Internal Server Error" });
    }
};

export default verifyOtp;
