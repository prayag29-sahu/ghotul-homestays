import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// 🧩 Import all route files
import roomRoutes from "./routes/roomRoutes.js";
import availabilityRoutes from "./routes/availabilityRoutes.js";
import notifyOwnerRouter from "./routes/notifyOwnerRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import emailRoutes from "./routes/emailRoutes.js";
import requestSignupRoutes from "./routes/requestSignupRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import verifyRoutes from "./routes/verifyRoutes.js";
import landingQueryRoutes from "./routes/landingQueryRoutes.js"; 


dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// ✅ Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || "*",
    credentials: true,
}));
app.use(express.json());

// ✅ MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
    console.error("❌ MONGO_URI not defined in .env");
    process.exit(1);
}

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => {
        console.error("❌ MongoDB Connection Error:", err.message);
        process.exit(1);
    });

// ✅ Register Routes
app.use("/api/rooms", roomRoutes);
app.use("/api/availability", availabilityRoutes);
app.use("/api/notifyOwner", notifyOwnerRouter);
app.use("/api/booking", bookingRoutes); //
app.use("/api/contact", contactRoutes);
app.use("/api", emailRoutes);
app.use("/api/email", emailRoutes); //
app.use("/api/requestSignup", requestSignupRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/verify", verifyRoutes);
app.use("/api/landingQuery", landingQueryRoutes);



// ✅ Health Check Route
app.get("/", (req, res) => {
    res.status(200).json({ message: "Server is running ✅" });
});

// ✅ 404 Fallback
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// ✅ Global Error Handler (optional)
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("🔥 Global Error:", err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
});

// ✅ Start Server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
});
