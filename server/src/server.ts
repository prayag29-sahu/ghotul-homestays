import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import testDbRoute from "./routes/testDbRoute";
import roomRoutes from "./routes/roomRoutes";
import availabilityRoutes from "./routes/availabilityRoutes";
import notifyOwnerRoutes from "./routes/notifyOwnerRoutes";
import bookingConfirmRoutes from "./routes/bookingRoutes";
import contactRoutes from "./routes/contactRoutes";
import emailRoutes from "./routes/emailRoutes";
import requestSignupRoutes from "./routes/requestSignupRoutes";
import reviewRoutes from "./routes/reviewRoutes"
import landinginqueryRoutes from "./routes/landingQueryRoutes"
import ownerDashboardRouter from "./routes/dashboardRoutes"
import dashboardAnalytics from "./routes/dashboardAnalyticsRoutes"
import revenueRoutes from "./routes/revenueRoutes"
import ownerProfile from "./routes/ownerRoutes"
import guestRoutes from "./routes/guestRoutes"
import userRoutes from "./routes/userRoutes"
import paymentRoutes from "./routes/paymentRoutes";





dotenv.config();

const app = express();
app.use(
  cors({
    origin: ["http://localhost:3000", "https://ghotulstays.com"],
    methods: "GET,POST,PATCH,PUT,DELETE",
    allowedHeaders: "Content-Type, Authorization",
    credentials: true
  })
);

app.use(express.json());

app.use("/api", testDbRoute);
app.use("/api/rooms", roomRoutes);
app.use("/api/availability", availabilityRoutes);
app.use("/api/notifyOwner", notifyOwnerRoutes);
app.use("/api/booking", bookingConfirmRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/requestSignup", requestSignupRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/landingQuery", landinginqueryRoutes);
app.use("/api/dashboard", ownerDashboardRouter);
app.use("/api/dashboard", dashboardAnalytics);
app.use("/api/revenue", revenueRoutes);
app.use("/api/owner", ownerProfile);
app.use("/api", guestRoutes);
app.use("/api", userRoutes);
app.use("/api/payment", paymentRoutes);







app.get("/", (req, res) => {
  res.send("🚀 PostgreSQL + Supabase backend running!");
});

const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
