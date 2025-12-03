import express from "express";
import {
    getAvailability,
    updateAvailability,
    blockDates
} from "../controllers/availabilityController";

const router = express.Router();

router.get("/", getAvailability);            // GET availability
router.patch("/update", updateAvailability); // Update date availability
router.post("/block", blockDates);           // Maintenance block

export default router;


// import express from "express";
// import {
//     getAvailability,
//     generateAvailability,
//     updateAvailability,
//     bulkUpdateAvailability,
//     adjustAvailability,
//     getAvailabilityForRoomDate
// } from "../controllers/availabilityController";

// const router = express.Router();

// router.get("/", getAvailability);                    // ?startDate=&endDate=&roomId=
// router.post("/generate", generateAvailability);      // create default rows for range
// router.post("/update", updateAvailability);          // update single day
// router.post("/bulk-update", bulkUpdateAvailability); // bulk ops for range
// router.post("/adjust", adjustAvailability);          // adjust availability on booking/cancel
// router.get("/room/:roomId/:date", getAvailabilityForRoomDate); // single day

// export default router;






// import express from "express";
// import { getAvailabilityRange, upsertAvailability, bulkUpsertAvailability, deleteAvailability } from "../controllers/availabilityController.js";

// const router = express.Router();

// // GET /api/availability?start=YYYY-MM-DD&end=YYYY-MM-DD&roomId=1   (roomId optional)
// router.get("/", getAvailabilityRange);

// // POST /api/availability  (body: { room_id, date, status, note? })
// router.post("/", upsertAvailability);

// // POST /api/availability/bulk  (body: [{ room_id, date, status, note? }, ...])
// router.post("/bulk", bulkUpsertAvailability);

// // DELETE /api/availability  (body: { room_id, date })
// router.delete("/", deleteAvailability);

// export default router;
