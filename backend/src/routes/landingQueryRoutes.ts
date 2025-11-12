import express from "express";
import { sendLandingInquiry, getAllInquiries } from "../controllers/landingQueryController.js";

const router = express.Router();

router.post("/", sendLandingInquiry); // Form submit
router.get("/", getAllInquiries);     // Dashboard fetch

export default router;
