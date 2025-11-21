import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: String,
    email: String,
    bookingId: String,
    message: String,
  },
  { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);
