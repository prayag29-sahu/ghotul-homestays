// import { db } from "../config/firebaseAdmin.js"; // Firebase Admin SDK connection
// import { Request, Response } from "express";

// export const verifyEmailToken = async (req: Request, res: Response): Promise<void> => {
//     try {
//         const { token } = req.query;
//         if (!token || typeof token !== "string") {
//             res.status(400).json({ success: false, message: "Missing or invalid token" });
//             return;
//         }

//         // Find user with this verification token
//         const snapshot = await db.collection("users").where("verifyToken", "==", token).limit(1).get();

//         if (snapshot.empty) {
//             res.status(404).json({ success: false, message: "Invalid or expired verification link" });
//             return;
//         }

//         const userDoc = snapshot.docs[0];
//         const userData = userDoc.data();

//         // Mark verified
//         await userDoc.ref.update({
//             verified: true,
//             verifyToken: null,
//         });

//         res.status(200).json({
//             success: true,
//             message: "Email verified successfully. You can now log in!",
//             email: userData.email,
//         });
//     } catch (error: any) {
//         console.error("❌ Verification Error:", error.message);
//         res.status(500).json({ success: false, message: "Internal server error" });
//     }
// };

// export default verifyEmailToken;


import { Request, Response } from "express";
import { db } from "../config/firebaseAdmin.js";

/**
 * ✅ Verify Email Token Controller
 */
export const verifyEmailToken = async (req: Request, res: Response) => {
    try {
        const { token } = req.query;

        if (!token) {
            return res.status(400).send("❌ Missing verification token.");
        }

        // 🔍 Find user with matching token
        const snapshot = await db.collection("pendingUsers")
            .where("verifyToken", "==", token)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.send(`
        <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
        <h2>❌ Invalid or expired verification link.</h2>
        <p>Please try signing up again or request a new verification email.</p>
        </body></html>
      `);
        }

        const userDoc = snapshot.docs[0];
        const userData = userDoc.data();

        // ✅ Update verified flag
        await db.collection("pendingUsers").doc(userDoc.id).update({
            verified: true,
        });

        console.log(`✅ Email verified for: ${userData.email}`);

        return res.send(`
      <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
      <h2>✅ Email Verified Successfully!</h2>
      <p>You can now log in to your Ghotul account.</p>
      <script>
        // Notify frontend (localStorage flag)
        localStorage.setItem("ghotul_verified", "true");
        setTimeout(() => { window.location.href = "https://ghotulstays.com/login"; }, 2000);
      </script>
      </body></html>
    `);
    } catch (err) {
        console.error("❌ Verification error:", err);
        return res.status(500).send("Internal server error.");
    }
};
export default verifyEmailToken;