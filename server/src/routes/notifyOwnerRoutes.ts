import express from "express";
import { notifyOwner } from "../controllers/notifyOwnerController";
import { getOwnerNotifications, markNotificationSeen } from "../controllers/notifyOwnerController";

const router = express.Router();

router.post("/", notifyOwner);
router.get("/", getOwnerNotifications);
router.patch("/:id/seen", markNotificationSeen);

export default router;
