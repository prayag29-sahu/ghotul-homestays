import express from "express";
import { sendVerificationEmail } from "../controllers/emailVerificationController.js";

const router = express.Router();

router.post("/sendVerificationEmail", sendVerificationEmail);

export default router;
