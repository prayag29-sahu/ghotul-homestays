
// import express, { Request, Response } from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cors from "cors";

// import roomRoutes from "./routes/roomRoutes";
// import availabilityRoutes from "./routes/availabilityRoutes";

// dotenv.config();

// const app = express();

// // Middleware
// app.use(express.json());
// app.use(cors({
//     origin: process.env.FRONTEND_URL || "*",
//     credentials: true,
// }));

// // MongoDB Connection
// const MONGO_URI = process.env.MONGO_URI;
// if (!MONGO_URI) {
//     console.error("❌ MONGO_URI is not defined in .env");
//     process.exit(1);
// }

// mongoose.connect(MONGO_URI)
//     .then(() => console.log("✅ MongoDB Connected"))
//     .catch(err => {
//         console.error("❌ MongoDB Connection Error:", err.message);
//         process.exit(1);
//     });

// // Routes
// app.use("/api/rooms", roomRoutes);
// app.use("/api/availability", availabilityRoutes);

// // ✅ Fixed catch-all 404
// // Default 404 for unknown routes
// app.use((req, res) => {
//     res.status(404).json({ message: "Route not found" });
// });



// // Start server
// const PORT = Number(process.env.PORT) || 5000;
// app.listen(PORT, "0.0.0.0", () => {
//     console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
// });



import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import roomRoutes from "./routes/roomRoutes.js";
import availabilityRoutes from "./routes/availabilityRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/rooms", roomRoutes);
app.use("/api/availability", availabilityRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI!)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.error("❌ MongoDB Connection Error:", err));

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
});

