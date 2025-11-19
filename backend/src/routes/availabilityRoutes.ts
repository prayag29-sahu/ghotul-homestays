


// // backend/routes/availabilityRoutes.ts
// import { Router } from "express";
// import mongoose from "mongoose";

// const router = Router();

// const AvailabilitySchema = new mongoose.Schema({
//     date: String,
//     roomId: String,
//     status: mongoose.Schema.Types.Mixed,
// });

// const Availability = mongoose.model("Availability", AvailabilitySchema, "availability");

// router.get("/", async (req, res) => {
//     const startDate = String(req.query.startDate || "");
//     const endDate = String(req.query.endDate || "");

//     if (!startDate || !endDate) {
//         return res.status(400).json({ error: "startDate and endDate required" });
//     }

//     try {
//         // try to fetch flat documents first
//         const flat = await Availability.find({
//             date: { $gte: startDate, $lte: endDate },
//         }).lean();

//         if (flat && flat.length > 0) {
//             return res.json(flat);
//         }

//         // If flat is empty, maybe collection contains nested documents: { date: "...", rooms: { "1": {...}, "2": true } }
//         // fallback: fetch all docs and flatten
//         const all = await Availability.find().lean();
//         const result: { date: string; roomId: string; status: any }[] = [];

//         all.forEach((doc: any) => {
//             const date = doc?.date;
//             if (!date) return;
//             if (date < startDate || date > endDate) return;
//             const roomsObj = doc.rooms || {};
//             // if doc is flat style already (has roomId), handle it:
//             if (doc.roomId) {
//                 result.push({ date, roomId: String(doc.roomId), status: doc.status });
//             } else {
//                 Object.entries(roomsObj).forEach(([rid, st]) => {
//                     result.push({ date, roomId: String(rid), status: st });
//                 });
//             }
//         });

//         return res.json(result);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Server error", details: err });
//     }
// });

// export default router;





// import express from "express";
// import Availability from "../models/Availability.js";

// const router = express.Router();

// // GET availability with optional startDate & endDate filter
// router.get("/", async (req, res) => {
//     try {
//         const { startDate, endDate } = req.query;

//         let filter: any = {};
//         if (startDate && endDate) {
//             filter.date = { $gte: startDate, $lte: endDate };
//         }

//         const availability = await Availability.find(filter);
//         res.json(availability);
//     } catch (err) {
//         res.status(500).json({ message: "Server error", error: err });
//     }
// });

// export default router;



import express from "express";
import { getAvailability,updateAvailability } from "../controllers/availabilityController.js";

const router = express.Router();
router.get("/", getAvailability);
router.post("/update", updateAvailability);

export default router;
