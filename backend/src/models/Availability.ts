
// // backend/models/Availability.ts
// import mongoose, { Schema, Document } from "mongoose";

// export interface IAvailability extends Document {
//   date: string;
//   roomId: string;           // <- string (match rooms.json id)
//   status: boolean | object;
// }

// const AvailabilitySchema: Schema = new Schema({
//   date: { type: String, required: true },          // keep 'YYYY-MM-DD' strings
//   roomId: { type: String, required: true },        // <- important change
//   status: { type: Schema.Types.Mixed, required: true },
// });

// export default mongoose.model<IAvailability>("Availability", AvailabilitySchema, "availability");


import mongoose from "mongoose";

const availabilitySchema = new mongoose.Schema({
    roomId: { type: String, required: true },
    date: { type: String, required: true },       // ISO date: "2025-10-26"
    status: { type: mongoose.Schema.Types.Mixed, default: true } // boolean or object for sub-rooms
});

const Availability = mongoose.model("Availability", availabilitySchema);
export default Availability;
