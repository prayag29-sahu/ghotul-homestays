// dummyAvailability.js
const { MongoClient } = require("mongodb");
const uri = "mongodb+srv://<username>:<password>@cluster0.mongodb.net"; // apna MongoDB URI
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("HotelIDB");
    const rooms = await db.collection("rooms").find().toArray();

    const availability = [];
    const start = new Date("2025-10-24");
    for (let i = 0; i < 15; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      const dateStr = date.toISOString().split("T")[0];

      rooms.forEach((room) => {
        let status;
        if (room.type.toLowerCase().includes("private") || room.type.toLowerCase().includes("dorm")) {
          // Multiple beds
          status = {};
          const beds = 4; // example
          for (let b = 1; b <= beds; b++) {
            status[`${room._id}.${b}`] = Math.random() > 0.5; // true/false
          }
        } else {
          // Suite or single room
          status = Math.random() > 0.3;
        }
        availability.push({ date: dateStr, roomId: room._id, status });
      });
    }

    await db.collection("availability").deleteMany({}); // clean old data
    await db.collection("availability").insertMany(availability);
    console.log("✅ Dummy availability inserted!");
  } finally {
    await client.close();
  }
}

run().catch(console.dir);
