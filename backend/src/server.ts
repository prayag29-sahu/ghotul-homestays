// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import cors from "cors";

// // 🧩 Import all route files
// import roomRoutes from "./routes/roomRoutes.js";
// import availabilityRoutes from "./routes/availabilityRoutes.js";
// import notifyOwnerRouter from "./routes/notifyOwnerRoutes.js";
// import bookingRoutes from "./routes/bookingRoutes.js";
// import contactRoutes from "./routes/contactRoutes.js";
// import emailRoutes from "./routes/emailRoutes.js";
// import requestSignupRoutes from "./routes/requestSignupRoutes.js";
// import reviewRoutes from "./routes/reviewRoutes.js";
// import verifyRoutes from "./routes/verifyRoutes.js";
// import landingQueryRoutes from "./routes/landingQueryRoutes.js"; 


// dotenv.config();

// const app = express();
// const PORT = Number(process.env.PORT) || 5000;

// // ✅ Middleware
// app.use(cors({
//     origin: process.env.FRONTEND_URL || "*",
//     credentials: true,
// }));
// app.use(express.json());

// // ✅ MongoDB Connection
// const MONGO_URI = process.env.MONGO_URI;
// if (!MONGO_URI) {
//     console.error("❌ MONGO_URI not defined in .env");
//     process.exit(1);
// }

// mongoose.connect(MONGO_URI)
//     .then(() => console.log("✅ MongoDB Connected"))
//     .catch((err) => {
//         console.error("❌ MongoDB Connection Error:", err.message);
//         process.exit(1);
//     });

// // ✅ Register Routes
// app.use("/api/rooms", roomRoutes);
// app.use("/api/availability", availabilityRoutes);
// app.use("/api/notifyOwner", notifyOwnerRouter);
// app.use("/api/booking", bookingRoutes); //
// app.use("/api/contact", contactRoutes);
// app.use("/api", emailRoutes);
// app.use("/api/email", emailRoutes); //
// app.use("/api/requestSignup", requestSignupRoutes);
// app.use("/api/reviews", reviewRoutes);
// app.use("/api/verify", verifyRoutes);
// app.use("/api/landingQuery", landingQueryRoutes);



// // ✅ Health Check Route
// app.get("/", (req, res) => {
//     res.status(200).json({ message: "Server is running ✅" });
// });

// // ✅ 404 Fallback
// app.use((req, res) => {
//     res.status(404).json({ message: "Route not found" });
// });

// // ✅ Global Error Handler (optional)
// app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
//     console.error("🔥 Global Error:", err);
//     res.status(500).json({ success: false, error: "Internal Server Error" });
// });

// // ✅ Start Server
// app.listen(PORT, "0.0.0.0", () => {
//     console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
// });



import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import crypto from "crypto";

// 🧩 Import all existing routes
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
import roomDetailsRoutes from "./routes/roomDetailsRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import dashboardAnalyticsRoutes from "./routes/dashboardAnalyticsRoutes.js";
import revenueRoutes from "./routes/revenueRoutes.js";
import ownerRoutes from "./routes/ownerRoutes.js";
import guestRoutes from "./routes/guestRoutes.js";
import dashboardOverviewRoutes from "./routes/dashboardOverviewRoutes.js";
import userRoutes from "./routes/userRoutes.js";








dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// ===============================
// 🔐 MIDDLEWARE
// ===============================
app.use(cors({
    origin: process.env.FRONTEND_URL || "*",
    credentials: true,
}));

app.use(express.json());

// ===============================
// 🔐 MONGODB CONNECTION
// ===============================
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
    console.error("❌ MONGO_URI not defined in .env");
    process.exit(1);
}

mongoose
    .connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => {
        console.error("❌ MongoDB Connection Error:", err.message);
        process.exit(1);
    });


app.use("/uploads", express.static("uploads"));


// =====================================
// ⭐ RAZORPAY: CREATE ORDER (NEW ROUTE)
// =====================================
app.post("/api/payment/create-order", async (req, res) => {
    try {
        // @ts-ignore
        const RazorpayModule = await import("razorpay");
        const Razorpay = RazorpayModule.default;

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_SECRET,
        });

        const { amount, currency, receipt } = req.body;

        const order = await razorpay.orders.create({
            amount,
            currency,
            receipt,
        });

        res.json(order);
    } catch (error) {
        console.log("❌ ORDER ERROR:", error);
        res.status(500).json({ success: false });
    }
});

// app.post("/api/payment/create-order", async (req, res) => {
//     try {
//         const Razorpay = (await import("razorpay")).default;

//         if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_SECRET) {
//             console.log("❌ Razorpay ENV Missing");
//             return res.status(500).json({ error: "Razorpay ENV Missing" });
//         }

//         const razorpay = new Razorpay({
//             key_id: process.env.RAZORPAY_KEY_ID,
//             key_secret: process.env.RAZORPAY_SECRET,
//         });

//         const { amount, currency, receipt } = req.body;

//         if (!amount) {
//             return res.status(400).json({ error: "Amount missing" });
//         }

//         const options = {
//             amount: Number(amount) * 100, // IMPORTANT
//             currency: currency || "INR",
//             receipt: receipt || `rcpt_${Date.now()}`,
//         };

//         const order = await razorpay.orders.create(options);

//         res.json({ success: true, order });
//     } catch (error) {
//         console.log("❌ ORDER ERROR:", error);
//         res.status(500).json({ success: false, error:"Order Error" });
//     }
// });

// app.post("/api/payment/create-order", async (req, res) => {
//     try {
//         console.log("📥 Incoming Request Body:", req.body);
//         console.log("🔑 Env Keys:", process.env.RAZORPAY_KEY_ID, process.env.RAZORPAY_SECRET);

//         const Razorpay = (await import("razorpay")).default;

//         const razorpay = new Razorpay({
//             key_id: process.env.RAZORPAY_KEY_ID,
//             key_secret: process.env.RAZORPAY_SECRET,
//         });

//         const { amount, currency, receipt } = req.body;

//         console.log("💰 Creating order with:", {
//             amount: Number(amount) * 100,
//             currency,
//             receipt,
//         });

//         const order = await razorpay.orders.create({
//             amount: Number(amount) * 100,
//             currency,
//             receipt,
//         });

//         console.log("✅ ORDER CREATED:", order);

//         res.json({ success: true, order });
//     } catch (error) {
//         console.log("❌ ORDER ERROR:", error);
//         res.status(500).json({ success: false, error: "Order Error" });
//     }
// });


// ===============================================
// ⭐ RAZORPAY: PAYMENT VERIFICATION (NEW ROUTE)
// ===============================================
app.post("/api/payment/verify", async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const expectedSign = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET!)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (expectedSign !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Invalid Signature ❌",
            });
        }

        res.json({
            success: true,
            orderId: razorpay_order_id,
            paymentId: razorpay_payment_id,
        });

    } catch (error) {
        console.log("❌ VERIFY ERROR:", error);
        res.status(500).json({ success: false, message: "Verification failed" });
    }
});


// ===============================
// 🧩 EXISTING ROUTES (UNCHANGED)
// ===============================
app.use("/api/rooms", roomRoutes);
app.use("/api/availability", availabilityRoutes);
app.use("/api/notifyOwner", notifyOwnerRouter);
app.use("/api/booking", bookingRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api", emailRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/requestSignup", requestSignupRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/verify", verifyRoutes);
app.use("/api/landingQuery", landingQueryRoutes);
app.use("/api/room-details", roomDetailsRoutes);
app.use("/api", dashboardRoutes);
app.use("/api", dashboardAnalyticsRoutes);
app.use("/api", revenueRoutes);
app.use("/api", ownerRoutes);
app.use("/api", guestRoutes);
app.use("/api", dashboardOverviewRoutes);
app.use("/api/user", userRoutes);





// ===============================
// ❤️ HEALTH CHECK
// ===============================
app.get("/", (req, res) => {
    res.status(200).json({ message: "Server running 🚀" });
});

// ===============================
// ❗ 404 HANDLER
// ===============================
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// ===============================
// ❗ GLOBAL ERROR HANDLER
// ===============================
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("🔥 Global Error:", err);
    res.status(500).json({ success: false, error: "Internal Server Error" });
});

// ===============================
// 🚀 START SERVER
// ===============================
app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
});
