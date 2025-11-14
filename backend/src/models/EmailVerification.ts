import mongoose from "mongoose";

const emailVerificationSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },

        username: {
            type: String,
            required: true,
            trim: true,
        },

        uid: {
            type: String,
            required: true,
            unique: true,
        },

        otp: {
            type: String,
            required: true,
        },

        otpExpires: {
            type: Date,
            required: true,
        },

        verified: {
            type: Boolean,
            default: false,
        },

        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true, // adds createdAt & updatedAt auto
    }
);

// Expire OTP docs automatically after X minutes
emailVerificationSchema.index({ otpExpires: 1 }, { expireAfterSeconds: 0 });

const EmailVerification = mongoose.model(
    "EmailVerification",
    emailVerificationSchema
);

export default EmailVerification;
