import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true },
    propertyName: String,
    propertyImage: String,
    rating: { type: Number, required: true },
    review: { type: String, required: true },
    date: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Review", reviewSchema);
