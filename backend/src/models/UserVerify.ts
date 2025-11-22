import mongoose from "mongoose";

const emailVerificationSchema = new mongoose.Schema(
  {
    uid: { type: String, required: true, unique: true },
    email: { type: String, required: true, lowercase: true },
    username: { type: String, default: "" },
    otp: { type: String, default: null },
    otpExpires: { type: Date, default: null },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const EmailVerification =
  mongoose.models.EmailVerification ||
  mongoose.model("EmailVerification", emailVerificationSchema);
export default EmailVerification;
