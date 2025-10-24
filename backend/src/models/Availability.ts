
// backend/models/Availability.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IAvailability extends Document {
  date: string;
  roomId: string;           // <- string (match rooms.json id)
  status: boolean | object;
}

const AvailabilitySchema: Schema = new Schema({
  date: { type: String, required: true },          // keep 'YYYY-MM-DD' strings
  roomId: { type: String, required: true },        // <- important change
  status: { type: Schema.Types.Mixed, required: true },
});

export default mongoose.model<IAvailability>("Availability", AvailabilitySchema, "availability");
