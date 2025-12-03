import express from "express";
import { sendLandingInquiry, getAllInquiries } from "../controllers/landingQueryController";

const router = express.Router();

router.post("/", sendLandingInquiry);   // Landing form
router.get("/", getAllInquiries);       // Admin dashboard

export default router;
