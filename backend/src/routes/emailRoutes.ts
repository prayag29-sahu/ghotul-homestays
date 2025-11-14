// working email verification

// import express from "express";
// import {sendOtp, verifyOtp } from "../controllers/emailVerificationController.js";


// const router = express.Router();
// router.post("/sendOtp", sendOtp);
// router.post("/verifyOtp", verifyOtp);


// export default router;

import express from "express";
import {
    sendOtp,
    verifyOtp,
    getAllPendingUsers,
    getAllVerifiedUsers,
    getAllEmailVerifications
} from "../controllers/emailVerificationController.js";


const router = express.Router();

router.post("/sendOtp", sendOtp);
router.post("/verifyOtp", verifyOtp);

// Dashboard APIs
router.get("/pending", getAllPendingUsers);
router.get("/verified", getAllVerifiedUsers);
router.get("/Emailverified", getAllEmailVerifications);

export default router;



// // backend/routes/emailRoutes.ts
// import express from "express";
// import sendOtp  from "../controllers/emailOtpController.js";
// import verifyOtp from "../controllers/verifyOtpController.js";

// const router = express.Router();

// router.post("/sendOtp", sendVerificationOtp);   // POST /api/email/sendOtp
// router.post("/verifyOtp", verifyOtp);           // POST /api/email/verifyOtp

// export default router;


// import express from "express";
// import { sendVerificationEmail } from "../controllers/emailVerificationController.js";

// const router = express.Router();

// router.post("/sendVerificationEmail", sendVerificationEmail);

// export default router;
