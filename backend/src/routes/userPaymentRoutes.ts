import express from "express";
import { getUserPayments } from "../controllers/userPaymentController.js";

const router = express.Router();

router.get("/user/payments", getUserPayments);

export default router;
