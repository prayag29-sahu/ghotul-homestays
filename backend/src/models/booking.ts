

//working
// import mongoose from "mongoose";

// const bookingSchema = new mongoose.Schema(
//   {
//     firstName: { type: String, required: true },
//     lastName: { type: String, required: true },
//     email: { type: String, required: true },
//     phone: { type: String, required: true },

//     room: {
//       title: String,
//       price: Number,
//       totalPrice: Number,
//     },

//     checkIn: String,
//     checkOut: String,
//     subId: String,

//     bookingDate: String, // ex: "12 Jan 2025, 10:30 AM"

//     // ⭐ NEW PAYMENT BLOCK
//     payment: {
//       orderId: { type: String },
//       paymentId: { type: String },
//       signature: { type: String },
//       status: { type: String },  // paid / failed
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Booking", bookingSchema);





// try 
// src/models/Booking.js\

import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true },

    room: {
      id: String,
      title: String,
      price: Number,
      totalPrice: Number,
      thumbnail: String,
    },

    checkIn: String,
    checkOut: String,
    subId: String,
    bookingDate: String, // ex: "12 Jan 2025, 10:30 AM"

    status: {
      type: String,
      enum: ["upcoming", "completed", "cancelled"],
      default: "upcoming",
    },

    payment: {
      orderId: { type: String },
      paymentId: { type: String },
      signature: { type: String },
      status: { type: String }, // paid / failed
    }
  },
  { timestamps: true }
);

const Booking = mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
export default Booking;



