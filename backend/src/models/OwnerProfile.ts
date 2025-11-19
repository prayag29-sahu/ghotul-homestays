import mongoose from "mongoose";

const ownerSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    avatar: String,
    password: String,
}, { timestamps: true });

export default mongoose.model("OwnerProfile", ownerSchema);
