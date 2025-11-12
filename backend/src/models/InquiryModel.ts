// backend/src/models/InquiryModel.ts
import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    roomType: { type: String },
    persons: { type: Number, default: 1 },
    message: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Inquiry", inquirySchema);
