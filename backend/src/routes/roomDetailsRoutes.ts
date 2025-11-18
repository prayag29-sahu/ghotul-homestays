import express from "express";
import {
    getAllRoomDetails,
    getRoomDetails,
    createRoomDetails,
    updateRoomDetails,
    deleteRoomDetails,
} from "../controllers/roomDetailsController.js";

const router = express.Router();

// Routes
router.get("/", getAllRoomDetails);
router.get("/:roomId", getRoomDetails);
router.post("/", createRoomDetails);
router.patch("/:roomId", updateRoomDetails);
router.delete("/:roomId", deleteRoomDetails);

export default router;
