// backend/src/routes/roomRoutes.ts
import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";

import {
    createRoom,
    getAllRooms,
    getRoomById,
    uploadImages,
    updateRoom,
    deleteRoomPhoto,
    updateStatus
} from "../controllers/roomController";

const router = express.Router();

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        const uploadPath = "uploads/rooms";
        if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
        cb(null, uploadPath);
    },
    filename: (_req, file, cb) => {
        const name = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, name + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

router.post("/", createRoom);
router.get("/", getAllRooms);
router.get("/:id", getRoomById);
router.post("/upload", upload.array("images", 10), uploadImages);
router.patch("/:id", updateRoom);
router.delete("/:id/photo", deleteRoomPhoto);
router.patch("/:id/status", updateStatus);

export default router;
