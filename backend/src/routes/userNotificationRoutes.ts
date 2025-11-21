import express from "express";
import {
  getUserNotifications,
  markNotificationRead,
  createNotification
} from "../controllers/userNotificationController.js";

const router = express.Router();

router.get("/user/notifications", getUserNotifications);
router.put("/user/notifications/read/:id", markNotificationRead);
router.post("/user/notifications", createNotification);

export default router;
