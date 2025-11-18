import mongoose from "mongoose";

const RoomDetailsSchema = new mongoose.Schema(
    {
        roomId: {
            type: String,
            required: true,
            unique: true,
        },

        title: { type: String, required: true },

        description: { type: String, required: true },

        price: { type: Number, required: true },

        size: { type: String, required: true },

        adults: { type: Number, required: true },

        photos: {
            type: [String], // array of image URLs
            default: [],
        },

        // Extra mattress (only for room IDs 4 & 5)
        extraMattressEnabled: { type: Boolean, default: false },
        extraMattressPrice: { type: Number, default: 300 },

        // Suite room extra adult options (only for ID 6)
        suiteExtra: {
            enable: { type: Boolean, default: false },
            priceFor1: { type: Number, default: 500 },
            priceFor2: { type: Number, default: 1000 },
        },

        // Features list
        features: {
            type: [String],
            default: [],
        },

        // Services Section
        services: {
            free: { type: [String], default: [] },
            paid: { type: [String], default: [] },
        },

        // Rules / Policies
        rules: {
            checkIn: { type: String, default: "01:00 PM" },
            checkOut: { type: String, default: "11:00 AM" },
            general: { type: [String], default: [] },
            cancellation: { type: [String], default: [] },
        },

        // Location
        locationMapUrl: {
            type: String,
            default: "",
        },
    },
    { timestamps: true }
);

export default mongoose.model("RoomDetails", RoomDetailsSchema);
