// 
// src/models/Review.js
// import mongoose from "mongoose";

// const reviewSchema = new mongoose.Schema(
//   {
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking" },
//     propertyName: String,
//     propertyImage: String,
//     rating: { type: Number, required: true },
//     review: { type: String, required: true },
//     date: { type: String },
//   },
//   { timestamps: true }
// );

// const Review = mongoose.models.Review || mongoose.model("Review", reviewSchema);
// export default Review;





// import mongoose from "mongoose";

// const reviewSchema = new mongoose.Schema(
//   {
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true },

//     propertyId: { type: String, required: true },
//     propertyName: { type: String, required: true },
//     propertyImage: { type: String },

//     rating: { type: Number, required: true, min: 1, max: 5 },
//     review: { type: String, required: true },

//     // auto-created
//     createdAt: { type: Date, default: Date.now },
//   },
//   { timestamps: true }
// );

// export default mongoose.models.Review || mongoose.model("Review", reviewSchema);






import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    email: { type: String, required: true, lowercase: true, trim: true },  // ✅ Added

    bookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true },

    propertyId: { type: String, required: true },
    propertyName: { type: String, required: true },
    propertyImage: { type: String, default: "" },

    rating: { type: Number, required: true, min: 1, max: 5 },
    review: { type: String, required: true },

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Review ||
  mongoose.model("Review", reviewSchema);
