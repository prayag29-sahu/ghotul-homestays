import mongoose, { Schema, Document } from "mongoose";

export interface IRoom extends Document {
  title: string;
  type: string;
  price: number;
  image?: string;
}

const RoomSchema: Schema = new Schema({
  title: { type: String, required: true },
  type: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
});

export default mongoose.model<IRoom>("Room", RoomSchema);
