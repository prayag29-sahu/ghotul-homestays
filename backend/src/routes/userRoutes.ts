// src/routes/userRoutes.js
import express from "express";
import mongoose from "mongoose";

// Import your models - adjust paths if needed
import Booking from "../models/booking.js";
import User from "../models/User.js";
import Room from "../models/Room.js";
import EmailVerification from "../models/EmailVerification.js";
import Review from "../models/review.js";
import Notification from "../models/notification.js";

const router = express.Router();

function parseIdentifier(req: any) {
    const email = (req.query.email || req.body.email || "").toString().trim() || null;
    const userId = (req.query.userId || req.query.uid || req.body.userId || req.body.uid || "").toString().trim() || null;
    return { email, userId };
}

// get user by email (used by /User page)
router.get("/byEmail", async (req, res) => {
    try {
        const email = (req.query.email || "").toString().trim().toLowerCase();
        if (!email)
            return res.status(400).json({ success: false, error: "email required" });

        // Step 1: Search in main User collection
        let user = await User.findOne({ email }).lean();

        // Step 2: If user not found → fallback to EmailVerification
        if (!user) {
            const ev = await EmailVerification.findOne({ email }).lean();

            if (ev && ev.verified) {
                // Auto-create & sync user into main User collection  
                user = await User.findOneAndUpdate(
                    { email },
                    {
                        email,
                        username: ev.username,
                        uid: ev.uid,
                        verified: true,
                        createdAt: ev.createdAt,
                    },
                    { upsert: true, new: true }
                ).lean();
            }
        }

        // Final response
        if (!user)
            return res.status(200).json({ success: true, data: null });

        res.json({ success: true, data: user });

    } catch (err) {
        console.error("byEmail error", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});


// Overview
router.get("/dashboard/overview", async (req, res) => {
    try {
        const { email, userId } = parseIdentifier(req);
        if (!email && !userId) return res.status(400).json({ success: false, error: "email or userId required" });

        const emailQuery = email ? { email } : {};
        const upcomingCount = await Booking.countDocuments({ ...emailQuery, status: "upcoming" });
        const completedCount = await Booking.countDocuments({ ...emailQuery, status: "completed" });
        const paymentsAgg = await Booking.aggregate([
            { $match: { ...emailQuery, "payment.status": "paid" } },
            { $group: { _id: null, total: { $sum: "$room.totalPrice" } } }
        ]);
        const totalAmount = (paymentsAgg[0] && paymentsAgg[0].total) || 0;

        let reviewsCount = 0;
        if (userId) {
            const u = await User.findOne({ uid: userId });
            if (u) reviewsCount = await Review.countDocuments({ userId: u._id });
        } else if (email) {
            const u = await User.findOne({ email });
            if (u) reviewsCount = await Review.countDocuments({ userId: u._id });
        }

        res.json({
            success: true,
            data: {
                upcomingBookings: upcomingCount,
                completedBookings: completedCount,
                totalAmountSpent: totalAmount,
                totalReviews: reviewsCount,
            },
        });
    } catch (err) {
        console.error("overview error", err);
        res.status(500).json({ success: false });
    }
});

// bookings by status
router.get("/bookings/upcoming", async (req, res) => {
    const { email } = parseIdentifier(req);
    if (!email) return res.status(400).json({ success: false, error: "email required" });
    try {
        const rows = await Booking.find({ email, status: "upcoming" }).sort({ createdAt: -1 }).lean();
        res.json({ success: true, data: rows });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});
router.get("/bookings/completed", async (req, res) => {
    const { email } = parseIdentifier(req);
    if (!email) return res.status(400).json({ success: false, error: "email required" });
    try {
        const rows = await Booking.find({ email, status: "completed" }).sort({ createdAt: -1 }).lean();
        res.json({ success: true, data: rows });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});
router.get("/bookings/cancelled", async (req, res) => {
    const { email } = parseIdentifier(req);
    if (!email) return res.status(400).json({ success: false, error: "email required" });
    try {
        const rows = await Booking.find({ email, status: "cancelled" }).sort({ createdAt: -1 }).lean();
        res.json({ success: true, data: rows });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

// booking details
router.get("/bookings/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const b = await Booking.findById(id).lean();
        if (!b) return res.status(404).json({ success: false, error: "not found" });
        res.json({ success: true, data: b });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

// reviews
router.get("/reviews", async (req, res) => {
    try {
        const { email, userId } = parseIdentifier(req);
        let user = null;
        if (userId) user = await User.findOne({ uid: userId });
        else if (email) user = await User.findOne({ email });

        if (!user) return res.json({ success: true, data: [] });
        const rows = await Review.find({ userId: user._id }).sort({ createdAt: -1 }).lean();
        res.json({ success: true, data: rows });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

// payments (from booking payment blocks)
router.get("/payments", async (req, res) => {
    try {
        const { email } = parseIdentifier(req);
        if (!email) return res.status(400).json({ success: false, error: "email required" });

        const rows = await Booking.find({ email, "payment.status": { $exists: true } }, { payment: 1, room: 1, createdAt: 1 }).sort({ createdAt: -1 }).lean();
        const data = rows.map((b) => ({
            orderId: b.payment?.orderId || b._id,
            paymentId: b.payment?.paymentId,
            amount: b.room?.totalPrice || 0,
            status: b.payment?.status || "pending",
            date: b.createdAt,
            // method: b.payment?.method || "unknown",
        }));
        res.json({ success: true, data });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

// notifications
router.get("/notifications", async (req, res) => {
    try {
        const { email, userId } = parseIdentifier(req);
        let user = null;
        if (userId) user = await User.findOne({ uid: userId });
        else if (email) user = await User.findOne({ email });
        if (!user) return res.json({ success: true, data: [] });

        const rows = await Notification.find({ userId: user._id }).sort({ createdAt: -1 }).lean();
        res.json({ success: true, data: rows });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

// mark notification read
router.put("/notifications/read/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await Notification.findByIdAndUpdate(id, { read: true });
        res.json({ success: true });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

// profile get / update
router.get("/profile", async (req, res) => {
    try {
        const { email, userId } = parseIdentifier(req);
        let user = null;
        if (userId) user = await User.findOne({ uid: userId }).lean();
        else if (email) user = await User.findOne({ email }).lean();

        if (!user) return res.status(404).json({ success: false, data: null });
        res.json({
            success: true,
            data: {
                username: user.username,
                email: user.email,
                phone: user.phone || "",
                gender: user.gender || "",
                dob: user.dob || "",
                address: user.address || "",
                city: user.city || "",
                state: user.state || "",
                country: user.country || "",
                avatarUrl: user.avatarUrl || "",
                twoFactor: user.twoFactor || false,
            }
        });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

router.put("/profile/update", async (req, res) => {
    try {
        const { email, userId } = parseIdentifier(req);
        const payload = req.body || {};
        if (!email && !userId) return res.status(400).json({ success: false, error: "email or userId required" });

        let u;
        if (userId) u = await User.findOneAndUpdate({ uid: userId }, { $set: payload }, { new: true });
        else u = await User.findOneAndUpdate({ email }, { $set: payload }, { new: true });

        res.json({ success: true, data: u });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

// security twofactor endpoint
router.put("/security/twofactor", async (req, res) => {
    try {
        const { email } = parseIdentifier(req);
        const { twoFactor } = req.body;
        if (!email) return res.status(400).json({ success: false, error: "email required" });

        await User.findOneAndUpdate({ email }, { $set: { twoFactor: !!twoFactor } });
        res.json({ success: true });
    } catch (err) { console.error(err); res.status(500).json({ success: false }); }
});

export default router;
