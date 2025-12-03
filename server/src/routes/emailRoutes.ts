import express from "express";
import {
    sendOtp,
    verifyOtp,
    getAllPendingUsers,
    getAllVerifiedUsers,
    getAllEmailVerifications
} from "../controllers/emailVerificationController";

const router = express.Router();

router.post("/sendOtp", sendOtp);
router.post("/verifyOtp", verifyOtp);

router.get("/pending", getAllPendingUsers);
router.get("/verified", getAllVerifiedUsers);
router.get("/Emailverified", getAllEmailVerifications);

export default router;
