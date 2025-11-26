// // src/routes/userRoutes.js
// import express from "express";
// import mongoose from "mongoose";

// // Import your models - adjust paths if needed
// import Booking from "../models/booking.js";
// import User from "../models/User.js";
// import Room from "../models/Room.js";
// import EmailVerification from "../models/EmailVerification.js";
// import Review from "../models/review.js";
// import Notification from "../models/notification.js";

// const router = express.Router();

// function parseIdentifier(req: any) {
//     const email = (req.query.email || req.body.email || "").toString().trim() || null;
//     const userId = (req.query.userId || req.query.uid || req.body.userId || req.body.uid || "").toString().trim() || null;
//     return { email, userId };
// }

// // get user by email (used by /User page)
// router.get("/byEmail", async (req, res) => {
//     try {
//         const email = (req.query.email || "").toString().trim().toLowerCase();
//         if (!email)
//             return res.status(400).json({ success: false, error: "email required" });

//         // Step 1: Search in main User collection
//         let user = await User.findOne({ email }).lean();

//         // Step 2: If user not found → fallback to EmailVerification
//         if (!user) {
//             const ev = await EmailVerification.findOne({ email }).lean();

//             if (ev && ev.verified) {
//                 // Auto-create & sync user into main User collection  
//                 user = await User.findOneAndUpdate(
//                     { email },
//                     {
//                         email,
//                         username: ev.username,
//                         uid: ev.uid,
//                         verified: true,
//                         createdAt: ev.createdAt,
//                     },
//                     { upsert: true, new: true }
//                 ).lean();
//             }
//         }

//         // Final response
//         if (!user)
//             return res.status(200).json({ success: true, data: null });

//         res.json({ success: true, data: user });

//     } catch (err) {
//         console.error("byEmail error", err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });


// // Overview
// router.get("/dashboard/overview", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);
//         if (!email && !userId) return res.status(400).json({ success: false, error: "email or userId required" });

//         const emailQuery = email ? { email } : {};
//         const upcomingCount = await Booking.countDocuments({ ...emailQuery, status: "upcoming" });
//         const completedCount = await Booking.countDocuments({ ...emailQuery, status: "completed" });
//         const paymentsAgg = await Booking.aggregate([
//             { $match: { ...emailQuery, "payment.status": "paid" } },
//             { $group: { _id: null, total: { $sum: "$room.totalPrice" } } }
//         ]);
//         const totalAmount = (paymentsAgg[0] && paymentsAgg[0].total) || 0;

//         let reviewsCount = 0;
//         if (userId) {
//             const u = await User.findOne({ uid: userId });
//             if (u) reviewsCount = await Review.countDocuments({ userId: u._id });
//         } else if (email) {
//             const u = await User.findOne({ email });
//             if (u) reviewsCount = await Review.countDocuments({ userId: u._id });
//         }

//         res.json({
//             success: true,
//             data: {
//                 upcomingBookings: upcomingCount,
//                 completedBookings: completedCount,
//                 totalAmountSpent: totalAmount,
//                 totalReviews: reviewsCount,
//             },
//         });
//     } catch (err) {
//         console.error("overview error", err);
//         res.status(500).json({ success: false });
//     }
// });

// // bookings by status
// router.get("/bookings/upcoming", async (req, res) => {
//     const { email } = parseIdentifier(req);
//     if (!email) return res.status(400).json({ success: false, error: "email required" });
//     try {
//         const rows = await Booking.find({ email, status: "upcoming" }).sort({ createdAt: -1 }).lean();
//         res.json({ success: true, data: rows });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });
// router.get("/bookings/completed", async (req, res) => {
//     const { email } = parseIdentifier(req);
//     if (!email) return res.status(400).json({ success: false, error: "email required" });
//     try {
//         const rows = await Booking.find({ email, status: "completed" }).sort({ createdAt: -1 }).lean();
//         res.json({ success: true, data: rows });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });
// router.get("/bookings/cancelled", async (req, res) => {
//     const { email } = parseIdentifier(req);
//     if (!email) return res.status(400).json({ success: false, error: "email required" });
//     try {
//         const rows = await Booking.find({ email, status: "cancelled" }).sort({ createdAt: -1 }).lean();
//         res.json({ success: true, data: rows });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// // booking details
// router.get("/bookings/:id", async (req, res) => {
//     try {
//         const id = req.params.id;
//         const b = await Booking.findById(id).lean();
//         if (!b) return res.status(404).json({ success: false, error: "not found" });
//         res.json({ success: true, data: b });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// // reviews
// router.get("/reviews", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);
//         let user = null;
//         if (userId) user = await User.findOne({ uid: userId });
//         else if (email) user = await User.findOne({ email });

//         if (!user) return res.json({ success: true, data: [] });
//         const rows = await Review.find({ userId: user._id }).sort({ createdAt: -1 }).lean();
//         res.json({ success: true, data: rows });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// // payments (from booking payment blocks)
// router.get("/payments", async (req, res) => {
//     try {
//         const { email } = parseIdentifier(req);
//         if (!email) return res.status(400).json({ success: false, error: "email required" });

//         const rows = await Booking.find({ email, "payment.status": { $exists: true } }, { payment: 1, room: 1, createdAt: 1 }).sort({ createdAt: -1 }).lean();
//         const data = rows.map((b) => ({
//             orderId: b.payment?.orderId || b._id,
//             paymentId: b.payment?.paymentId,
//             amount: b.room?.totalPrice || 0,
//             status: b.payment?.status || "pending",
//             date: b.createdAt,
//             // method: b.payment?.method || "unknown",
//         }));
//         res.json({ success: true, data });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// // notifications
// router.get("/notifications", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);
//         let user = null;
//         if (userId) user = await User.findOne({ uid: userId });
//         else if (email) user = await User.findOne({ email });
//         if (!user) return res.json({ success: true, data: [] });

//         const rows = await Notification.find({ userId: user._id }).sort({ createdAt: -1 }).lean();
//         res.json({ success: true, data: rows });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// // mark notification read
// router.put("/notifications/read/:id", async (req, res) => {
//     try {
//         const id = req.params.id;
//         await Notification.findByIdAndUpdate(id, { read: true });
//         res.json({ success: true });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// // profile get / update
// router.get("/profile", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);
//         let user = null;
//         if (userId) user = await User.findOne({ uid: userId }).lean();
//         else if (email) user = await User.findOne({ email }).lean();

//         if (!user) return res.status(404).json({ success: false, data: null });
//         res.json({
//             success: true,
//             data: {
//                 username: user.username,
//                 email: user.email,
//                 phone: user.phone || "",
//                 gender: user.gender || "",
//                 dob: user.dob || "",
//                 address: user.address || "",
//                 city: user.city || "",
//                 state: user.state || "",
//                 country: user.country || "",
//                 avatarUrl: user.avatarUrl || "",
//                 twoFactor: user.twoFactor || false,
//             }
//         });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// router.put("/profile/update", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);
//         const payload = req.body || {};
//         if (!email && !userId) return res.status(400).json({ success: false, error: "email or userId required" });

//         let u;
//         if (userId) u = await User.findOneAndUpdate({ uid: userId }, { $set: payload }, { new: true });
//         else u = await User.findOneAndUpdate({ email }, { $set: payload }, { new: true });

//         res.json({ success: true, data: u });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// // security twofactor endpoint
// router.put("/security/twofactor", async (req, res) => {
//     try {
//         const { email } = parseIdentifier(req);
//         const { twoFactor } = req.body;
//         if (!email) return res.status(400).json({ success: false, error: "email required" });

//         await User.findOneAndUpdate({ email }, { $set: { twoFactor: !!twoFactor } });
//         res.json({ success: true });
//     } catch (err) { console.error(err); res.status(500).json({ success: false }); }
// });

// export default router;








// src/routes/userRoutes.js
import express from "express";
import mongoose from "mongoose";
import Booking from "../models/UserBooking.js";
import User from "../models/User.js";
import Room from "../models/UserRoom.js";
import EmailVerification from "../models/UserVerify.js";
import Review from "../models/review.js";
import Notification from "../models/notification.js";
import { Request, Response } from "express";


const router = express.Router();

// function parseIdentifier(req: Request) {
//     const emailRaw = req.query.email || req.body.email || req.query.email?.toString() || "";
//     const email = emailRaw ? decodeURIComponent(emailRaw.toString()).trim().toLowerCase() : null;
//     const userId = (req.query.userId || req.query.uid || req.body.userId || req.body.uid || "").toString().trim() || null;
//     return { email, userId };
// }

// --- robust parseIdentifier ---
function parseIdentifier(req: any) {
    // Query params can be string | string[] | undefined
    const qEmail = req.query?.email ?? req.body?.email;
    let email: string | null = null;

    if (typeof qEmail === "string" && qEmail.trim() !== "") {
        email = qEmail;
    } else if (Array.isArray(qEmail) && qEmail.length > 0) {
        email = qEmail[0];
    } else if (req.body?.email) {
        email = String(req.body.email);
    }

    if (email) {
        try {
            // decode if encoded, then normalize
            email = decodeURIComponent(email).trim().toLowerCase();
        } catch (e) {
            email = String(email).trim().toLowerCase();
        }
    } else {
        email = null;
    }

    const qUid = req.query?.userId ?? req.query?.uid ?? req.body?.userId ?? req.body?.uid;
    let userId: string | null = null;
    if (typeof qUid === "string" && qUid.trim() !== "") userId = qUid.trim();
    else if (Array.isArray(qUid) && qUid.length > 0) userId = qUid[0].trim();

    return { email, userId };
}

/**
 * Helper: find or create User from EmailVerification if needed.
 * If email exists in User -> return that.
 * If not, check EmailVerification; if verified === true, create User and return it.
 * Otherwise return null.
 */
async function ensureUserFromEmail(email: string) {
    email = email.toLowerCase();

    const existingUser = await User.findOne({ email });
    if (existingUser) return existingUser;

    const ev = await EmailVerification.findOne({ email });
    if (!ev) return null;

    try {
        const created = await User.create({
            email,
            username: ev.username || email.split("@")[0],
            uid: ev.uid || "",
            verified: true,
        });

        return created;
    } catch (err: any) {
        if (err.code === 11000) {
            // duplicate key means race condition
            return await User.findOne({ email });
        }
        throw err;
    }
}


/* -------------------------
   Get user by email (byEmail)
   If user not in User but exists & verified in EmailVerification -> auto-create User
   ------------------------- */
// router.get("/byEmail", async (req, res) => {
//     try {
//         const email = (req.query.email || "").toString().trim().toLowerCase();
//         if (!email)
//             return res.status(400).json({ success: false, error: "email required" });

//         // Step 1: Search in main User collection
//         let user = await User.findOne({ email }).lean();

//         // Step 2: If user not found → fallback to EmailVerification
//         if (!user) {
//             const ev = await EmailVerification.findOne({ email }).lean();

//             if (ev && ev.verified) {
//                 // Auto-create & sync user into main User collection  
//                 user = await User.findOneAndUpdate(
//                     { email },
//                     {
//                         email,
//                         username: ev.username,
//                         uid: ev.uid,
//                         verified: true,
//                         createdAt: ev.createdAt,
//                     },
//                     { upsert: true, new: true }
//                 ).lean();
//             }
//         }

//         // Final response
//         if (!user)
//             return res.status(200).json({ success: true, data: null });

//         res.json({ success: true, data: user });

//     } catch (err) {
//         console.error("byEmail error", err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });
router.get("/byEmail", async (req, res) => {
    try {
        const email = (req.query.email || "").toString().trim().toLowerCase();
        if (!email) return res.status(400).json({ success: false, error: "email required" });

        // Make sure user exists
        try { await ensureUserFromEmail(email); } catch (e) { console.log("sync user error:", e); }

        const user = await User.findOne({ email }).lean();
        return res.json({ success: true, data: user });
    } catch (err) {
        console.error("byEmail error:", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
});


/* -------------------------
   Overview endpoint
   Accepts ?email= or ?userId=
   ------------------------- */
// router.get("/dashboard/overview", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);
//         if (!email && !userId) return res.status(400).json({ success: false, error: "email or userId required" });

//         // if email provided, ensure we have User (migration)
//         if (email) await ensureUserFromEmail(email);

//         const emailQuery = email ? { email } : {};
//         const upcomingCount = await Booking.countDocuments({ ...emailQuery, status: "upcoming" });
//         const completedCount = await Booking.countDocuments({ ...emailQuery, status: "completed" });

//         // payments: sum room.totalPrice for paid payments
//         const paymentsAgg = await Booking.aggregate([
//             { $match: { ...(email ? { email } : {}), "payment.status": "paid" } },
//             { $group: { _id: null, total: { $sum: { $ifNull: ["$room.totalPrice", 0] } } } }
//         ]);

//         const totalAmount = (paymentsAgg[0] && paymentsAgg[0].total) || 0;

//         // count reviews by linking to User._id
//         let reviewsCount = 0;
//         if (userId) {
//             const u: any = await User.findOne({ email }).lean();
//             if (u) reviewsCount = await Review.countDocuments({ userId: u._id });
//         } else if (email) {
//             const u: any = await User.findOne({ email }).lean();
//             if (u) reviewsCount = await Review.countDocuments({ userId: u._id });
//         }

//         res.json({
//             success: true,
//             data: {
//                 upcomingBookings: upcomingCount,
//                 completedBookings: completedCount,
//                 totalAmountSpent: totalAmount,
//                 totalReviews: reviewsCount
//             }
//         });
//     } catch (err) {
//         console.error("overview error:", err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });


// router.get("/dashboard/overview", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);

//         // Debug log
//         console.log("OVERVIEW → email:", email, " userId:", userId);

//         if (!email && !userId) {
//             console.log("❌ OVERVIEW ERROR: email & userId both missing");
//             return res.status(400).json({ success: false, error: "email or userId required" });
//         }

//         // If email is given, ensure user exists (auto-create from EmailVerification)
//         if (email) {
//             await ensureUserFromEmail(email);
//         }

//         /* -------------------------
//            COUNT UPCOMING / COMPLETED BOOKINGS
//         -------------------------- */
//         const emailQuery = email ? { email } : {};

//         const upcomingCount = await Booking.countDocuments({
//             ...emailQuery,
//             status: "upcoming",
//         });

//         const completedCount = await Booking.countDocuments({
//             ...emailQuery,
//             status: "completed",
//         });

//         /* -------------------------
//            TOTAL MONEY SPENT
//         -------------------------- */
//         const paymentsAgg = await Booking.aggregate([
//             {
//                 $match: {
//                     ...(email ? { email } : {}),
//                     "payment.status": "paid",
//                 },
//             },
//             {
//                 $group: {
//                     _id: null,
//                     total: { $sum: { $ifNull: ["$room.totalPrice", 0] } },
//                 },
//             },
//         ]);

//         const totalAmount = paymentsAgg?.[0]?.total || 0;

//         /* -------------------------
//            COUNT USER REVIEWS
//         -------------------------- */
//         let reviewsCount = 0;
//         let user:any = null;

//         if (userId) {
//             // 🔥 Correct: find by uid
//             user = await User.findOne({ uid: userId }).lean();
//         } else if (email) {
//             user = await User.findOne({ email }).lean();
//         }

//         if (user && user._id) {
//             reviewsCount = await Review.countDocuments({ userId: user._id });
//         }

//         /* -------------------------
//            RETURN DASHBOARD DATA
//         -------------------------- */

//         return res.json({
//             success: true,
//             data: {
//                 upcomingBookings: upcomingCount,
//                 completedBookings: completedCount,
//                 totalAmountSpent: totalAmount,
//                 totalReviews: reviewsCount,
//             },
//         });
//     } catch (err) {
//         console.error("overview error:", err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });


// router.get("/dashboard/overview", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);
//         if (!email && !userId) return res.status(400).json({ success: false, error: "email or userId required" });

//         const emailQuery = email ? { email } : {};
//         const upcomingCount = await Booking.countDocuments({ ...emailQuery, status: "upcoming" });
//         const completedCount = await Booking.countDocuments({ ...emailQuery, status: "completed" });
//         const paymentsAgg = await Booking.aggregate([
//             { $match: { ...emailQuery, "payment.status": "paid" } },
//             { $group: { _id: null, total: { $sum: "$room.totalPrice" } } }
//         ]);
//         const totalAmount = (paymentsAgg[0] && paymentsAgg[0].total) || 0;

//         let reviewsCount = 0;
//         if (userId) {
//             const u = await User.findOne({ uid: userId });
//             if (u) reviewsCount = await Review.countDocuments({ userId: u._id });
//         } else if (email) {
//             const u = await User.findOne({ email });
//             if (u) reviewsCount = await Review.countDocuments({ userId: u._id });
//         }

//         res.json({
//             success: true,
//             data: {
//                 upcomingBookings: upcomingCount,
//                 completedBookings: completedCount,
//                 totalAmountSpent: totalAmount,
//                 totalReviews: reviewsCount,
//             },
//         });
//     } catch (err) {
//         console.error("overview error", err);
//         res.status(500).json({ success: false });
//     }
// });


// router.get("/dashboard/overview", async (req, res) => {
//     try {
//         const { email, userId } = parseIdentifier(req);

//         // Validate
//         if (!email && !userId) {
//             return res.status(400).json({
//                 success: false,
//                 error: "email or userId required"
//             });
//         }

//         if (email) await ensureUserFromEmail(email);

//         // Booking count
//         const emailQuery = email ? { email } : {};

//         const upcomingCount = await Booking.countDocuments({
//             ...emailQuery,
//             status: "upcoming"
//         });

//         const completedCount = await Booking.countDocuments({
//             ...emailQuery,
//             status: "completed"
//         });

//         // Payments sum
//         const paymentsAgg = await Booking.aggregate([
//             {
//                 $match: {
//                     ...(email ? { email } : {}),
//                     "payment.status": "paid"
//                 }
//             },
//             {
//                 $group: {
//                     _id: null,
//                     total: { $sum: { $ifNull: ["$room.totalPrice", 0] } }
//                 }
//             }
//         ]);

//         const totalAmount = paymentsAgg?.[0]?.total || 0;

//         // Reviews count
//         let userDoc: any = null;

//         if (userId) {
//             userDoc = (await User.findOne({ uid: userId }).lean()) as any;
//         } else if (email) {
//             userDoc = (await User.findOne({ email }).lean()) as any;
//         }

//         let reviewsCount = 0;

//         if (userDoc && userDoc._id) {
//             reviewsCount = await Review.countDocuments({
//                 userId: userDoc._id
//             });
//         }

//         return res.json({
//             success: true,
//             data: {
//                 upcomingBookings: upcomingCount,
//                 completedBookings: completedCount,
//                 totalAmountSpent: totalAmount,
//                 totalReviews: reviewsCount
//             }
//         });

//     } catch (err) {
//         console.error("overview error:", err);
//         return res.status(500).json({
//             success: false,
//             error: "Server error"
//         });
//     }
// });

router.get("/dashboard/overview", async (req, res, next) => {
    console.log(">>> OVERVIEW ROUTE HIT");
    next();
    try {
        const { email, userId } = parseIdentifier(req);

        // ⛔ Validation only when BOTH missing
        if (!email && !userId) {
            return res.status(400).json({
                success: false,
                error: "email or userId required"
            });
        }

        // If email comes → ensure user exists (sync migration)
        if (email) {
            await ensureUserFromEmail(email.toLowerCase());
        }

        /* ---------------------------------------------------
           1️⃣ Identify User via email or uid
        --------------------------------------------------- */
        let userDoc: any = null;

        if (userId) {
            userDoc = await User.findOne({ uid: userId }).lean();
        } else if (email) {
            userDoc = await User.findOne({ email }).lean();
        }

        // If still missing, return empty overview
        if (!userDoc) {
            return res.json({
                success: true,
                data: {
                    upcomingBookings: 0,
                    completedBookings: 0,
                    totalAmountSpent: 0,
                    totalReviews: 0
                }
            });
        }

        /* ---------------------------------------------------
           2️⃣ Count upcoming + completed bookings
        --------------------------------------------------- */
        const upcomingCount = await Booking.countDocuments({
            email: userDoc.email,
            status: "upcoming"
        });

        const completedCount = await Booking.countDocuments({
            email: userDoc.email,
            status: "completed"
        });

        /* ---------------------------------------------------
           3️⃣ Total payments (sum of room.totalPrice)
        --------------------------------------------------- */
        const paymentsAgg = await Booking.aggregate([
            {
                $match: {
                    email: userDoc.email,
                    "payment.status": "paid"
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: { $ifNull: ["$room.totalPrice", 0] } }
                }
            }
        ]);

        const totalAmount = paymentsAgg?.[0]?.total || 0;

        /* ---------------------------------------------------
           4️⃣ Reviews count linked with user._id
        --------------------------------------------------- */
        let reviewsCount = 0;

        if (userDoc._id) {
            reviewsCount = await Review.countDocuments({
                userId: userDoc._id
            });
        }

        /* ---------------------------------------------------
           5️⃣ Final response
        --------------------------------------------------- */
        return res.json({
            success: true,
            data: {
                upcomingBookings: upcomingCount,
                completedBookings: completedCount,
                totalAmountSpent: totalAmount,
                totalReviews: reviewsCount
            }
        });

    } catch (err) {
        console.error("overview error:", err);
        return res.status(500).json({
            success: false,
            error: "Server error"
        });
    }
});



/* -------------------------
   Bookings by status
   /bookings/upcoming?email=...
   /bookings/completed
   /bookings/cancelled
   ------------------------- */
// router.get("/bookings/upcoming", async (req, res) => {
//     try {
//         const { email } = parseIdentifier(req);
//         if (!email) return res.status(400).json({ success: false, error: "email required" });
//         await ensureUserFromEmail(email);

//         const rows = await Booking.find({ email, status: "upcoming" }).sort({ createdAt: -1 }).lean();
//         res.json({ success: true, data: rows });
//     } catch (err) {
//         console.error("bookings/upcoming error:", err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });
// router.get("/bookings/completed", async (req, res) => {
//     try {
//         const { email } = parseIdentifier(req);
//         if (!email) return res.status(400).json({ success: false, error: "email required" });
//         await ensureUserFromEmail(email);

//         const rows = await Booking.find({ email, status: "completed" }).sort({ createdAt: -1 }).lean();
//         res.json({ success: true, data: rows });
//     } catch (err) {
//         console.error("bookings/completed error:", err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });
// router.get("/bookings/cancelled", async (req, res) => {
//     try {
//         const { email } = parseIdentifier(req);
//         if (!email) return res.status(400).json({ success: false, error: "email required" });
//         await ensureUserFromEmail(email);

//         const rows = await Booking.find({ email, status: "cancelled" }).sort({ createdAt: -1 }).lean();
//         res.json({ success: true, data: rows });
//     } catch (err) {
//         console.error("bookings/cancelled error:", err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });

// /* -------------------------
//    Booking by id
//    ------------------------- */
// router.get("/bookings/:id", async (req, res) => {
//     try {
//         const id = req.params.id;
//         if (!id) return res.status(400).json({ success: false, error: "id required" });

//         const b = await Booking.findById(id).lean();
//         if (!b) return res.status(404).json({ success: false, error: "not found" });

//         res.json({ success: true, data: b });
//     } catch (err) {
//         console.error("bookings/:id error:", err);
//         res.status(500).json({ success: false, error: "Server error" });
//     }
// });

// /* -------------------------
//    Reviews for user
//    Accepts ?email= or ?userId=
//    ------------------------- */
// router.get("/reviews", async (req: any, res: any) => {
//     try {
//         const { email, userId } = parseIdentifier(req);

//         let user: any = null;

//         if (userId) {
//             user = await User.findOne({ uid: userId }).lean();
//         } else if (email) {
//             await ensureUserFromEmail(email);
//             user = await User.findOne({ email }).lean();
//         }

//         if (!user || !user._id) {
//             return res.json({ success: true, data: [] });
//         }


//         const rows = await Review.find({ userId: (user as any)._id })
//             .sort({ createdAt: -1 })
//             .lean();

//         return res.json({ success: true, data: rows });

//     } catch (err) {
//         console.error("reviews error:", err);
//         return res.status(500).json({ success: false, error: "Server error" });
//     }
// });


router.get("/bookings/upcoming", async (req: Request, res: Response) => {
    try {
        const { email } = parseIdentifier(req);
        if (!email) {
            return res.status(400).json({ success: false, error: "email required" });
        }

        await ensureUserFromEmail(email);

        const bookings = await Booking.find({
            email,
            status: "upcoming",
        })
            .sort({ createdAt: -1 })
            .lean();

        return res.json({ success: true, data: bookings });
    } catch (err) {
        console.error("bookings/upcoming error:", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
});

/* ----------------------------------------------------
   GET COMPLETED BOOKINGS (status = "completed")
-----------------------------------------------------*/
router.get("/bookings/completed", async (req: Request, res: Response) => {
    try {
        const { email } = parseIdentifier(req);
        if (!email) {
            return res.status(400).json({ success: false, error: "email required" });
        }

        await ensureUserFromEmail(email);

        const bookings = await Booking.find({
            email,
            status: "completed",
        })
            .sort({ createdAt: -1 })
            .lean();

        return res.json({ success: true, data: bookings });
    } catch (err) {
        console.error("bookings/completed error:", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
});

/* ----------------------------------------------------
   GET CANCELLED BOOKINGS (status = "cancelled")
-----------------------------------------------------*/
router.get("/bookings/cancelled", async (req: Request, res: Response) => {
    try {
        const { email } = parseIdentifier(req);
        if (!email) {
            return res.status(400).json({ success: false, error: "email required" });
        }

        await ensureUserFromEmail(email);

        const bookings = await Booking.find({
            email,
            status: "cancelled",
        })
            .sort({ createdAt: -1 })
            .lean();

        return res.json({ success: true, data: bookings });
    } catch (err) {
        console.error("bookings/cancelled error:", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
});

/* ----------------------------------------------------
   GET BOOKING DETAILS BY ID
-----------------------------------------------------*/
router.get("/bookings/:id", async (req: Request, res: Response) => {
    try {
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({ success: false, error: "id required" });
        }

        const booking = await Booking.findById(id).lean();
        if (!booking) {
            return res.status(404).json({ success: false, error: "not found" });
        }

        return res.json({ success: true, data: booking });
    } catch (err) {
        console.error("bookings/:id error:", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
});

/* ----------------------------------------------------
   GET REVIEWS BY USER  
   Accepts: ?email= OR ?userId=
-----------------------------------------------------*/
router.get("/reviews", async (req: Request, res: Response) => {
    try {
        const { email, userId } = parseIdentifier(req);
        let user: any = null;

        if (userId) {
            user = await User.findOne({ uid: userId }).lean();
        } else if (email) {
            await ensureUserFromEmail(email);
            user = await User.findOne({ email }).lean();
        }

        if (!user || !user._id) {
            return res.json({ success: true, data: [] });
        }

        const reviews = await Review.find({ userId: user._id })
            .sort({ createdAt: -1 })
            .lean();

        return res.json({ success: true, data: reviews });
    } catch (err) {
        console.error("reviews error:", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
});

/* -------------------------
   Payments (from Booking)
   ------------------------- */
router.get("/payments", async (req, res) => {
    try {
        const { email } = parseIdentifier(req);
        if (!email) return res.status(400).json({ success: false, error: "email required" });
        await ensureUserFromEmail(email);

        const rows = await Booking.find({ email, "payment.status": { $exists: true } }, { payment: 1, room: 1, createdAt: 1 }).sort({ createdAt: -1 }).lean();
        const data = rows.map(b => ({
            orderId: b.payment?.orderId || b._id,
            paymentId: b.payment?.paymentId,
            amount: b.room?.totalPrice || 0,
            status: b.payment?.status || "pending",
            date: b.createdAt,
        }));
        res.json({ success: true, data });
    } catch (err) {
        console.error("payments error:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

/* -------------------------
   Notifications
   ------------------------- */
router.get("/notifications", async (req: any, res: any) => {
    try {
        const { email, userId } = parseIdentifier(req);
        let user: any = null;

        if (userId) {
            user = await User.findOne({ uid: userId }).lean();
        } else if (email) {
            await ensureUserFromEmail(email);
            user = await User.findOne({ email }).lean();
        }

        // FIXED
        if (!user || !user._id) {
            return res.json({ success: true, data: [] });
        }

        const rows = await Notification.find({ userId: user._id })
            .sort({ createdAt: -1 })
            .lean();

        res.json({ success: true, data: rows });
    } catch (err) {
        console.error("notifications error:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});


router.put("/notifications/read/:id", async (req, res) => {
    try {
        const id = req.params.id;
        if (!id) return res.status(400).json({ success: false, error: "id required" });

        await Notification.findByIdAndUpdate(id, { read: true });
        res.json({ success: true });
    } catch (err) {
        console.error("notifications/read error:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

/* -------------------------
   Profile get / update
   ------------------------- */
router.get("/profile", async (req: any, res: any) => {
    try {
        const { email, userId } = parseIdentifier(req);

        // Force type for safety
        let user: any = null;

        if (userId) {
            user = await User.findOne({ uid: userId }).lean();
        } else if (email) {
            await ensureUserFromEmail(email);
            user = await User.findOne({ email }).lean();
        }

        // FIX: TypeScript-safe user check
        if (!user || !user._id) {
            return res.status(404).json({ success: false, data: null });
        }

        res.json({
            success: true,
            data: {
                username: user.username ?? "",
                email: user.email ?? "",
                phone: user.phone ?? "",
                gender: user.gender ?? "",
                dob: user.dob ?? "",
                address: user.address ?? "",
                city: user.city ?? "",
                state: user.state ?? "",
                country: user.country ?? "",
                avatarUrl: user.avatarUrl ?? "",
                twoFactor: user.twoFactor ?? false,
            }
        });

    } catch (err) {
        console.error("profile get error:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});


router.put("/profile/update", async (req, res) => {
    try {
        const { email, userId } = parseIdentifier(req);
        const payload = req.body || {};
        if (!email && !userId) return res.status(400).json({ success: false, error: "email or userId required" });

        let u;
        if (userId) u = await User.findOneAndUpdate({ uid: userId }, { $set: payload }, { new: true, upsert: true });
        else u = await User.findOneAndUpdate({ email }, { $set: payload }, { new: true, upsert: true });

        res.json({ success: true, data: u });
    } catch (err) {
        console.error("profile update error:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

/* -------------------------
   Security twofactor toggle
   ------------------------- */
router.put("/security/twofactor", async (req, res) => {
    try {
        const { email } = parseIdentifier(req);
        const { twoFactor } = req.body;
        if (!email) return res.status(400).json({ success: false, error: "email required" });

        await User.findOneAndUpdate({ email }, { $set: { twoFactor: !!twoFactor } });
        res.json({ success: true });
    } catch (err) {
        console.error("security/twofactor error:", err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

export default router;
