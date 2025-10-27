// // backend/seed.ts  (ts) or seed.js (js)
// import mongoose from "mongoose";
// import fs from "fs";
// import path from "path";
// const MONGO = process.env.MONGO_URI || "mongodb://localhost:27017/hotelDB";

// async function run() {
//   await mongoose.connect(MONGO);
//   const Availability = mongoose.model('Availability', new mongoose.Schema({ date: String, roomId: String, status: mongoose.Schema.Types.Mixed }), 'availability');
//   const Room = mongoose.model('Room', new mongoose.Schema({}, { strict: false }), 'rooms');

//   // optional: clear
//   await Availability.deleteMany({});
//   // read file
//   const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'availability.json'), 'utf-8'));
//   await Availability.insertMany(data);
//   console.log('seeded availability:', data.length);
//   mongoose.disconnect();
// }
// run().catch(err => { console.error(err); process.exit(1); });
