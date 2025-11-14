import express from "express";
import { sendBookingEmails,getAllBookings } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/sendBookingEmails", sendBookingEmails);
router.post("/getAllBookings", getAllBookings);

export default router;

