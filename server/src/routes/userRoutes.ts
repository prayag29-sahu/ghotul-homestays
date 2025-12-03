import express from "express";
import {
    getUser,
    updateUser,
    getUserBookings,
    getUserPayments,
    getUserNotifications,
    markNotificationRead,
    toggleTwoFactor
} from "../controllers/userController";

const router = express.Router();

// USER PROFILE
router.get("/", getUser);
router.put("/update", updateUser);

// BOOKINGS
router.get("/bookings", getUserBookings);

// PAYMENTS
router.get("/payments", getUserPayments);

// NOTIFICATIONS
router.get("/notifications", getUserNotifications);
router.put("/notifications/read/:id", markNotificationRead);

// SECURITY
router.put("/twofactor", toggleTwoFactor);

export default router;
