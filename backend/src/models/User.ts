// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema(
//     {
//         // Basic info
//         email: { type: String, required: true, unique: true, lowercase: true },
//         username: { type: String, required: true, trim: true },

//         // UID from your OTP system
//         uid: { type: String, required: true, unique: true },

//         // Profile
//         phone: String,
//         gender: String,
//         dob: String,
//         address: String,
//         city: String,
//         state: String,
//         country: String,
//         avatarUrl: String,

//         // Security
//         passwordHash: { type: String }, // OPTIONAL (if using password login)
//         twoFactor: { type: Boolean, default: false },

//         // Auth / sessions
//         refreshTokenHash: { type: String },

//         // Flags
//         verified: { type: Boolean, default: false },

//         createdAt: { type: Date, default: Date.now },
//     },
//     { timestamps: true }
// );

// const User = mongoose.model("User", userSchema);

// export default User;










import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Basic info
    email: { type: String, required: true, unique: true, lowercase: true },
    username: { type: String, required: true, trim: true },

    // UID from your OTP system (firebase UID or auth uid)
    uid: { type: String, required: true, unique: true },

    // Profile
    phone: { type: String, default: "" },
    gender: { type: String, default: "" },
    dob: { type: String, default: "" },
    address: { type: String, default: "" },
    city: { type: String, default: "" },
    state: { type: String, default: "" },
    country: { type: String, default: "" },
    avatarUrl: { type: String, default: "" },

    // Security
    passwordHash: { type: String, default: null }, // optional
    twoFactor: { type: Boolean, default: false },

    // Auth / sessions
    refreshTokenHash: { type: String, default: null },

    // Flags
    verified: { type: Boolean, default: false },

    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
