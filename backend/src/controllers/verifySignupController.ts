import { Request, Response } from "express";
import admin from "../config/firebaseAdmin.js"; // adjust path if needed

// ✅ Verify Signup Controller
export const verifySignup = async (req: Request, res: Response): Promise<void> => {
    try {
        const { token } = req.body;

        if (!token) {
            res.status(400).json({ success: false, error: "Missing token" });
            return;
        }

        const db = admin.firestore();
        const tokenDocRef = db.collection("signupRequests").doc(token);
        const tokenSnap = await tokenDocRef.get();

        if (!tokenSnap.exists) {
            res.status(400).json({ success: false, error: "Invalid or expired token" });
            return;
        }

        const data = tokenSnap.data();

        if (!data || !data.uid || !data.email) {
            res.status(400).json({ success: false, error: "Invalid token data" });
            return;
        }

        // Optional: check expiry
        const expiresAt = data.expiresAt;
        if (expiresAt && expiresAt.toDate && expiresAt.toDate() < new Date()) {
            await tokenDocRef.delete().catch(() => { });
            res.status(400).json({ success: false, error: "Token expired" });
            return;
        }

        const uid = data.uid;
        const email = data.email;
        const name = data.name || "";

        // ✅ 1. Enable user and verify email
        await admin.auth().updateUser(uid, { disabled: false, emailVerified: true });

        // ✅ 2. Create Firestore user document
        await db.collection("users").doc(uid).set(
            {
                uid,
                email,
                name,
                verified: true,
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
            },
            { merge: true }
        );

        // ✅ 3. Delete the signupRequests token (single-use)
        await tokenDocRef.delete();

        res.status(200).json({ success: true, message: "User verified successfully ✅" });
    } catch (error: any) {
        console.error("❌ verifySignup error:", error);
        res.status(500).json({ success: false, error: error.message || "Internal server error" });
    }
};
