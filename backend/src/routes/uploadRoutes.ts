import express from "express";
import multer from "multer";
import path from "path";

const router = express.Router();

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/rooms"); // folder where images will be saved
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});

const upload = multer({ storage });

// ---------------------------
// 📌 MULTIPLE IMAGES UPLOAD
// ---------------------------
router.post("/multiple", upload.array("images", 10), (req, res) => {
    if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
        return res.status(400).json({ success: false, message: "No files uploaded" });
    }

    const files = req.files as Express.Multer.File[];

    const urls = files.map((file) => `/uploads/rooms/${file.filename}`);

    res.json({
        success: true,
        urls,
    });
});

export default router;
