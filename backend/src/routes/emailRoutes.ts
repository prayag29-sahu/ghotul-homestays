// import express from "express";
// import { sendVerificationEmail } from "../controllers/emailVerificationController.js";
// import verifyEmailToken from "../controllers/verifyEmailTokenController.js";

// const router = express.Router();

// router.post("/sendVerificationEmail", sendVerificationEmail);

// router.get("/verifyEmail", verifyEmailToken);

// export default router;



// backend/routes/emailRoutes.ts
import express from "express";
import { sendVerificationOtp } from "../controllers/emailOtpController.js";
import verifyOtp from "../controllers/verifyOtpController.js";

const router = express.Router();

router.post("/sendOtp", sendVerificationOtp);   // POST /api/email/sendOtp
router.post("/verifyOtp", verifyOtp);           // POST /api/email/verifyOtp

export default router;
