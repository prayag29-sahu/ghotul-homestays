import express from "express";
import { sendBookingEmails,getAllBookings } from "../controllers/bookingController.js";

const router = express.Router();

router.post("/sendBookingEmails", sendBookingEmails);
router.get("/getAllBookings", getAllBookings);

export default router;
