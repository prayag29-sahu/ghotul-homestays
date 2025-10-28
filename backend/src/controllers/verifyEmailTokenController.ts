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





// import { Request, Response } from "express";
// import { db } from "../config/firebaseAdmin.js";

// /**
//  * ✅ Verify Email Token Controller
//  */
// export const verifyEmailToken = async (req: Request, res: Response) => {
//     try {
//         const { token } = req.query;

//         if (!token) {
//             return res.status(400).send("❌ Missing verification token.");
//         }

//         // 🔍 Find user with matching token
//         const snapshot = await db.collection("pendingUsers")
//             .where("verifyToken", "==", token)
//             .limit(1)
//             .get();

//         if (snapshot.empty) {
//             return res.send(`
//         <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
//         <h2>❌ Invalid or expired verification link.</h2>
//         <p>Please try signing up again or request a new verification email.</p>
//         </body></html>
//       `);
//         }

//         const userDoc = snapshot.docs[0];
//         const userData = userDoc.data();

//         // ✅ Update verified flag
//         await db.collection("pendingUsers").doc(userDoc.id).update({
//             verified: true,
//         });

//         console.log(`✅ Email verified for: ${userData.email}`);

//         return res.send(`
//       <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
//       <h2>✅ Email Verified Successfully!</h2>
//       <p>You can now log in to your Ghotul account.</p>
//       <script>
//         // Notify frontend (localStorage flag)
//         localStorage.setItem("ghotul_verified", "true");
//         setTimeout(() => { window.location.href = "https://ghotulstays.com/login"; }, 2000);
//       </script>
//       </body></html>
//     `);
//     } catch (err) {
//         console.error("❌ Verification error:", err);
//         return res.status(500).send("Internal server error.");
//     }
// };
// export default verifyEmailToken;



import { Request, Response } from "express";
import { db } from "../config/firebaseAdmin.js";

/**
 * ✅ Verify Email Token Controller (Final Version)
 * Called when user clicks verification link like:
 * https://ghotulstays.com/verify?email=<email>&token=<uuid>
 */
export const verifyEmailToken = async (req: Request, res: Response) => {
    try {
        const { email, token } = req.query;

        if (!email || !token) {
            return res.status(400).send(`
        <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
        <h2>❌ Invalid request</h2>
        <p>Missing email or token in the verification link.</p>
        </body></html>
      `);
        }

        // 🔍 Find matching pending user by email + token
        const snapshot = await db
            .collection("pendingUsers")
            .where("email", "==", email)
            .where("verifyToken", "==", token)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return res.status(400).send(`
        <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
        <h2>❌ Invalid or expired verification link.</h2>
        <p>Please try signing up again or request a new verification email.</p>
        </body></html>
      `);
        }

        const userDoc = snapshot.docs[0];
        const userData = userDoc.data();

        // 🧠 Already verified?
        if (userData.verified === true) {
            return res.send(`
        <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
        <h2>✅ Your email is already verified!</h2>
        <p>You can directly log in to your Ghotul account.</p>
        <script>
          setTimeout(() => { window.location.href = "https://ghotulstays.com/login"; }, 2000);
        </script>
        </body></html>
      `);
        }

        // ✅ Update verified flag in Firestore
        await db.collection("pendingUsers").doc(userDoc.id).update({
            verified: true,
            verifiedAt: new Date().toISOString(),
        });

        console.log(`✅ Email verified for: ${userData.email}`);

        // ✅ Send success HTML response
        return res.send(`
      <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
        <h2>✅ Email Verified Successfully!</h2>
        <p>You can now log in to your Ghotul account.</p>
        <script>
          // Optional: set flag in localStorage (for frontend detection)
          localStorage.setItem("ghotul_verified", "true");
          setTimeout(() => { window.location.href = "https://ghotulstays.com/login"; }, 2000);
        </script>
      </body></html>
    `);
    } catch (err) {
        console.error("❌ Verification error:", err);
        return res.status(500).send(`
      <html><body style="font-family:sans-serif;text-align:center;padding:40px;">
      <h2>⚠️ Internal Server Error</h2>
      <p>Please contact support or try again later.</p>
      </body></html>
    `);
    }
};

export default verifyEmailToken;
