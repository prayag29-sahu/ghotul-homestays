import express from "express";
import {
    getOwnerProfile,
    updateOwnerProfile,
    getOwnerNotifications
} from "../controllers/ownerController";

const router = express.Router();

router.get("/profile", getOwnerProfile);
router.put("/update", updateOwnerProfile);
router.get("/notifications", getOwnerNotifications);

export default router;
