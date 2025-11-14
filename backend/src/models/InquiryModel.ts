// backend/src/models/InquiryModel.ts
import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    roomType: { type: String },
    persons: { type: Number, default: 1 },
    message: { type: String },
    // utm_source: { type: String, default: null },
    // utm_medium: { type: String, default: null },
    // utm_campaign: { type: String, default: null },
    // utm_keyword: { type: String, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Inquiry", inquirySchema);
