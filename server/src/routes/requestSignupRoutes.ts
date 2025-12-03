import express from "express";
import { requestSignup } from "../controllers/requestSignupController";
import { verifySignup } from "../controllers/verifySignupController";

const router = express.Router();
// router.post("/sendOtp", sendOtp);
router.post("/", requestSignup);
router.get("/verify", verifySignup);

export default router;
