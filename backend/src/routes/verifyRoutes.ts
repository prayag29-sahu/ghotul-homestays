import express from "express";
import { verifyEmail } from "../controllers/verifyController.js";

const router = express.Router();

// ✅ Route: GET /api/verify?token=yourTokenHere
router.get("/", verifyEmail);

export default router;
