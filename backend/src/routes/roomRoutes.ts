








// // import { Router } from "express";
// // import mongoose from "mongoose";

// // const router = Router();

// // const RoomSchema = new mongoose.Schema({
// //     id: String,
// //     type: String,
// //     title: String,
// //     image: String,
// //     description: String,
// //     adults: Number,
// //     href: String,
// //     size: String,
// //     price: Number,
// //     photos: [String],
// // });

// // const Room = mongoose.model("Room", RoomSchema, "rooms"); // MongoDB collection name = "rooms"

// // router.get("/", async (req, res) => {
// //     try {
// //         const rooms = await Room.find({}).lean();
// //         res.json(rooms);
// //     } catch (err) {
// //         console.error(err);
// //         res.status(500).json({ error: "Server error" });
// //     }
// // });

// // export default router;






// import express from "express";
// import Room from "../models/Room.js";

// const router = express.Router();

// // GET all rooms
// router.get("/", async (req, res) => {
//     try {
//         const rooms = await Room.find().lean();
//         res.json(rooms);
//     } catch (err) {
//         res.status(500).json({ message: "Server error", error: err });
//     }
// });

// export default router;







// import express from "express";
// import Room from "../models/Room.js";

// const router = express.Router();

// // GET all rooms
// router.get("/", async (req, res) => {
//     try {
//         const rooms = await Room.find().lean();
//         res.json({ success: true, data: rooms });
//     } catch (err) {
//         console.error("ROOM FETCH ERROR:", err);
//         res.status(500).json({ message: "Server error", error: err });
//     }
// });

// // GET single room by ID
// router.get("/:id", async (req, res) => {
//     try {
//         const room = await Room.findOne({ id: req.params.id }).lean();
//         if (!room) {
//             return res.status(404).json({ message: "Room not found" });
//         }
//         res.json({ success: true, data: room });
//     } catch (err) {
//         res.status(500).json({ message: "Server error", error: err });
//     }
// });

// // UPDATE Room
// router.patch("/:id", async (req, res) => {
//     try {
//         const updated = await Room.findOneAndUpdate(
//             { id: req.params.id },
//             req.body,
//             { new: true }
//         );

//         if (!updated) return res.status(404).json({ message: "Room not found" });

//         res.json({ success: true, data: updated });
//     } catch (err) {
//         res.status(500).json({ message: "Update failed", error: err });
//     }
// });


// export default router;






import express from "express";
import Room from "../models/Room.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();

/* =====================================================
   📌 MULTER CONFIG FOR IMAGE UPLOAD
===================================================== */
const storage = multer.diskStorage({
    destination: function (_req, _file, cb) {
        const uploadPath = "uploads/rooms";
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },

    filename: function (_req, file, cb) {
        const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, unique + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

/* =====================================================
   📌 GET ALL ROOMS
===================================================== */
router.get("/", async (_req, res) => {
    try {
        const rooms = await Room.find().lean();
        res.json({ success: true, data: rooms });
    } catch (err) {
        console.error("ROOM FETCH ERROR:", err);
        res.status(500).json({ message: "Server error", error: err });
    }
});

/* =====================================================
   📌 GET SINGLE ROOM BY ID
===================================================== */
router.get("/:id", async (req, res) => {
    try {
        const room = await Room.findOne({ id: req.params.id }).lean();

        if (!room) {
            return res.status(404).json({ message: "Room not found" });
        }

        res.json({ success: true, data: room });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error", error: err });
    }
});

/* =====================================================
   📌 UPLOAD IMAGE(S)
   FRONTEND: /api/rooms/upload
===================================================== */
router.post("/upload", upload.array("images", 10), (req, res) => {
    try {
        const files = req.files as Express.Multer.File[];

        if (!files || files.length === 0) {
            return res.status(400).json({ success: false, message: "No files uploaded" });
        }

        const imageUrls = files.map((file) => `/uploads/rooms/${file.filename}`);

        return res.json({
            success: true,
            urls: imageUrls
        });

    } catch (err) {
        console.log("UPLOAD ERROR:", err);
        return res.status(500).json({ success: false, message: "Upload failed" });
    }
});


/* =====================================================
   📌 UPDATE ROOM (FULL UPDATE) — Titles, Price, Photos, etc.
===================================================== */
router.patch("/:id", async (req, res) => {
    try {
        const updated = await Room.findOneAndUpdate(
            { id: req.params.id },
            {
                title: req.body.title,
                type: req.body.type,
                price: req.body.price,
                size: req.body.size,
                adults: req.body.adults,
                description: req.body.description,
                photos: req.body.photos,  // 🔥 IMPORTANT
            },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ success: false, message: "Room not found" });
        }

        return res.json({ success: true, data: updated });

    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Update failed", error: err });
    }
});

/* =====================================================
   📌 DELETE ONE IMAGE (optional)
===================================================== */
router.delete("/:id/photo", async (req, res) => {
    try {
        const { photoUrl } = req.body;

        // Remove from DB
        const room = await Room.findOne({ id: req.params.id });
        if (!room) return res.status(404).json({ success: false, message: "Room not found" });

        room.photos = room.photos.filter((p) => p !== photoUrl);

        await room.save();

        // Remove from server
        const filePath = path.join(process.cwd(), photoUrl);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

        res.json({ success: true });

    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, message: "Delete failed" });
    }
});


router.patch("/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const updated = await Room.findOneAndUpdate(
            { id },
            { status },
            { new: true }
        );

        res.json({ success: true, data: updated });
    } catch (err) {
        res.status(500).json({ success: false, message: err });
    }
});


export default router;
