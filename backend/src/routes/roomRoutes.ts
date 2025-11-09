








// import { Router } from "express";
// import mongoose from "mongoose";

// const router = Router();

// const RoomSchema = new mongoose.Schema({
//     id: String,
//     type: String,
//     title: String,
//     image: String,
//     description: String,
//     adults: Number,
//     href: String,
//     size: String,
//     price: Number,
//     photos: [String],
// });

// const Room = mongoose.model("Room", RoomSchema, "rooms"); // MongoDB collection name = "rooms"

// router.get("/", async (req, res) => {
//     try {
//         const rooms = await Room.find({}).lean();
//         res.json(rooms);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Server error" });
//     }
// });

// export default router;






import express from "express";
import Room from "../models/Room.js";

const router = express.Router();

// GET all rooms
router.get("/", async (req, res) => {
    try {
        const rooms = await Room.find().lean();
        res.json(rooms);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err });
    }
});

export default router;
