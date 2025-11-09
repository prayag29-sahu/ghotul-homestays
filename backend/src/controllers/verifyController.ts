import { Request, Response } from "express";

// ✅ Verify Email Controller (TypeScript Safe)
export const verifyEmail = (req: Request, res: Response): void => {
  try {
    const token = req.query.token as string | undefined;

    if (!token) {
      res.status(400).json({ success: false, message: "Missing token" });
      return;
    }

    // 🧠 TODO: Replace this with real DB token verification (MongoDB / SQL)
    const isValid = token.length > 10; // Temporary dummy check

    if (isValid) {
      res.status(200).json({ success: true, message: "✅ Token is valid" });
    } else {
      res.status(400).json({ success: false, message: "❌ Invalid token" });
    }
  } catch (error: any) {
    console.error("Error verifying token:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};
