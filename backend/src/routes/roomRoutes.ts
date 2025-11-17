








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

const router = express.Router();

/* ===============================
    GET ALL ROOMS
=============================== */
router.get("/", async (req, res) => {
    try {
        const rooms = await Room.find().lean();
        res.json({ success: true, data: rooms });
    } catch (err) {
        console.error("ROOM FETCH ERROR:", err);
        res.status(500).json({ success: false, message: "Server error", error: err });
    }
});

/* ===============================
    GET SINGLE ROOM
=============================== */
router.get("/:id", async (req, res) => {
    try {
        const room = await Room.findOne({ id: req.params.id }).lean();

        if (!room) {
            return res.status(404).json({ success: false, message: "Room not found" });
        }

        res.json({ success: true, data: room });

    } catch (err) {
        res.status(500).json({ success: false, message: "Server error", error: err });
    }
});

/* ===============================
    UPDATE ROOM (PUT)
=============================== */
router.put("/:id", async (req, res) => {
    try {
        let updateData = { ...req.body };

        // 🔥 Force all fields to correct type
        if (updateData.price) updateData.price = Number(updateData.price);
        if (updateData.adults) updateData.adults = Number(updateData.adults);

        // 🔥 Photos should ALWAYS be an array
        if (!Array.isArray(updateData.photos)) {
            updateData.photos = updateData.photos ? [updateData.photos] : [];
        }

        const updatedRoom = await Room.findOneAndUpdate(
            { id: req.params.id },
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedRoom) {
            return res.status(404).json({ success: false, message: "Room not found" });
        }

        res.json({ success: true, data: updatedRoom });

    } catch (err) {
        console.log("UPDATE ERROR:", err);
        res.status(500).json({ success: false, message: "Update failed", error: err });
    }
});

export default router;
