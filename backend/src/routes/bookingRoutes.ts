import express from "express";
import { sendBookingEmails } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/sendBookingEmails", sendBookingEmails);

export default router;
