// import mongoose, { Schema, Document } from "mongoose";

// export interface IRoom extends Document {
//   title: string;
//   type: string;
//   price: number;
//   image?: string;
// }

// const RoomSchema: Schema = new Schema({
//   title: { type: String, required: true },
//   type: { type: String, required: true },
//   price: { type: Number, required: true },
//   image: { type: String },
// });

// export default mongoose.model<IRoom>("Room", RoomSchema);



import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
    id: { type: String, required: true },         // matches your frontend `id`
    type: String,
    title: String,
    image: String,
    description: String,
    adults: Number,
    href: String,
    size: String,
    price: Number,
    photos: [String]
});

const Room = mongoose.model("Room", roomSchema);
export default Room;
