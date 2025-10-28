import express from "express";
import { sendVerificationEmail } from "../controllers/emailVerificationController.js";
import verifyEmailToken from "../controllers/verifyEmailTokenController.js";

const router = express.Router();

router.post("/sendVerificationEmail", sendVerificationEmail);

router.get("/verifyEmail", verifyEmailToken);

export default router;