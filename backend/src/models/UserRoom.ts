// src/models/Room.js
import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    id: { type: String, required: true }, // frontend roomId
    type: String,
    title: String,
    image: String,
    description: String,
    adults: Number,
    href: String,
    size: String,
    price: Number,
    photos: [String],
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    isDeleted: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const Room = mongoose.models.Room || mongoose.model("Room", roomSchema);
export default Room;
