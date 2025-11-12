import express from "express";
import { sendLandingInquiry } from "../controllers/landingQueryController.js";

const router = express.Router();
router.post("/", sendLandingInquiry);
export default router;

