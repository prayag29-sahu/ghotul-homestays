import express from "express";
import { confirmBooking } from "../controllers/bookingController";
import { getAllBookings } from "../controllers/bookingController";

const router = express.Router();

// POST → send emails + save booking

router.get("/all", getAllBookings);
router.post("/confirm", confirmBooking);

export default router;
