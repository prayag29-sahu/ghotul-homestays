import { db } from "../config/firebaseAdmin.js"; // Firebase Admin SDK connection
import { Request, Response } from "express";

export const verifyEmailToken = async (req: Request, res: Response): Promise<void> => {
    try {
        const { token } = req.query;
        if (!token || typeof token !== "string") {
            res.status(400).json({ success: false, message: "Missing or invalid token" });
            return;
        }

        // Find user with this verification token
        const snapshot = await db.collection("users").where("verifyToken", "==", token).limit(1).get();

        if (snapshot.empty) {
            res.status(404).json({ success: false, message: "Invalid or expired verification link" });
            return;
        }

        const userDoc = snapshot.docs[0];
        const userData = userDoc.data();

        // Mark verified
        await userDoc.ref.update({
            verified: true,
            verifyToken: null,
        });

        res.status(200).json({
            success: true,
            message: "Email verified successfully. You can now log in!",
            email: userData.email,
        });
    } catch (error: any) {
        console.error("❌ Verification Error:", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export default verifyEmailToken;

