import { Request, Response } from "express";
import firebaseAdmin from "../config/firebaseAdmin.js";


export const verifyEmail = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token } = req.query;
    if (!token) {
      res.status(400).json({ success: false, message: "Missing token" });
      return;
    }

    // Verify the token using Firebase Admin
    const decoded = await firebaseAdmin.auth().verifyIdToken(token as string);

    res.status(200).json({
      success: true,
      message: "✅ Token is valid",
      uid: decoded.uid,
      email: decoded.email,
    });
  } catch (error) {
    console.error("Error verifying token:", error);
    res.status(400).json({ success: false, message: "❌ Invalid or expired token" });
  }
};
