import express from "express";
import {
  getUpcomingBookings,
  getCompletedBookings,
  getCancelledBookings,
  getBookingDetails
} from "../controllers/userBookingController.js";

const router = express.Router();

router.get("/user/bookings/upcoming", getUpcomingBookings);
router.get("/user/bookings/completed", getCompletedBookings);
router.get("/user/bookings/cancelled", getCancelledBookings);
router.get("/user/bookings/:bookingId", getBookingDetails);

export default router;
