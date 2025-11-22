// import Booking from "../models/booking.js";

// export const getUserDashboardOverview = async (req:any, res:any) => {
//     try {
//         const userId = req.user?._id || req.query.userId; // based on your auth setup

//         if (!userId) {
//             return res.status(400).json({ success: false, message: "User ID required" });
//         }

//         // ============================
//         // 1) UPCOMING BOOKINGS
//         // ============================
//         const upcomingBookings = await Booking.countDocuments({
//             userId,
//             status: "confirmed",
//             checkIn: { $gte: new Date().toISOString() },
//         });

//         // ============================
//         // 2) COMPLETED BOOKINGS
//         // ============================
//         const completedBookings = await Booking.countDocuments({
//             userId,
//             status: "completed",
//         });

//         // ============================
//         // 3) TOTAL AMOUNT SPENT
//         // ============================
//         const completedBookingDocs = await Booking.find({
//             userId,
//             status: "completed",
//         });

//         const totalAmountSpent = completedBookingDocs.reduce((sum, b) => {
//             return sum + (b?.room?.totalPrice || 0);
//         }, 0);

//         // ============================
//         // 4) REVIEWS COUNT (optional)
//         // ============================
//         // let totalReviews = 0;
//         // try {
//         //   // Only if you have a Review model
//         //   const Review = (await import("../models/review.js")).default;
//         //   totalReviews = await Review.countDocuments({ userId });
//         // } catch (e) {
//         //   // If no review model exists, keep zero
//         //   totalReviews = 0;
//         // }

//         // ============================
//         // 5) RESPONSE
//         // ============================
//         return res.json({
//             success: true,
//             data: {
//                 upcomingBookings: upcomingBookings || 0,
//                 completedBookings: completedBookings || 0,
//                 totalAmountSpent: totalAmountSpent || 0,
//                 // totalReviews: totalReviews || 0,
//             },
//         });
//     } catch (error) {
//         console.error("Dashboard Overview Error:", error);
//         res.status(500).json({ success: false, message: "Internal Server Error" });
//     }
// };





// import { Request, Response } from "express";
// import Booking from "../models/booking.js";
// import User from "../models/User.js";
// import Review from "../models/review.js";

// /**
//  * Dashboard Overview Controller
//  */
// export async function dashboardOverview(req: Request, res: Response) {
//     try {
//         const email = (req.query.email as string)?.toLowerCase() || null;
//         const userId = (req.query.userId as string) || null;

//         // ⛔ Only error when BOTH are missing
//         if (!email && !userId) {
//             return res.status(400).json({
//                 success: false,
//                 error: "email or userId required"
//             });
//         }

//         // Load user by email or uid
//         let user: any = null;

//         if (userId) {
//             user = await User.findOne({ uid: userId }).lean();
//         } else if (email) {
//             user = await User.findOne({ email }).lean();
//         }

//         if (!user) {
//             return res.json({
//                 success: true,
//                 data: {
//                     upcomingBookings: 0,
//                     completedBookings: 0,
//                     totalAmountSpent: 0,
//                     totalReviews: 0
//                 }
//             });
//         }

//         // 1️⃣ Count bookings
//         const upcomingBookings = await Booking.countDocuments({
//             email: email || undefined,
//             status: "upcoming"
//         });

//         const completedBookings = await Booking.countDocuments({
//             email: email || undefined,
//             status: "completed"
//         });

//         // 2️⃣ Payment total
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

//         const totalAmountSpent = paymentsAgg?.[0]?.total || 0;

//         // 3️⃣ Count reviews
//         const totalReviews = await Review.countDocuments({
//             userId: user._id
//         });

//         return res.json({
//             success: true,
//             data: {
//                 upcomingBookings,
//                 completedBookings,
//                 totalAmountSpent,
//                 totalReviews
//             }
//         });

//     } catch (err) {
//         console.error("dashboardOverview error:", err);
//         return res.status(500).json({
//             success: false,
//             error: "Server error"
//         });
//     }
// }







import { Request, Response } from "express";
import Booking from "../models/booking";
import User from "../models/User";
import Review from "../models/review";

/**
 * Dashboard Overview Controller (final merged version)
 * Supports: ?email= OR ?userId=
 */
export async function dashboardOverview(req: Request, res: Response) {
    try {
        const email = (req.query.email as string)?.toLowerCase() || null;
        const userId = (req.query.userId as string) || null;

        // ❗Only error when BOTH missing
        if (!email && !userId) {
            return res.status(400).json({
                success: false,
                error: "email or userId required"
            });
        }

        // ---------------------------------
        // 1️⃣ Load User (email OR uid)
        // ---------------------------------
        let user: any = null;

        if (userId) {
            user = await User.findOne({ uid: userId }).lean();
        } else if (email) {
            user = await User.findOne({ email }).lean();
        }

        // If user does NOT exist → return all zero but still success:true
        if (!user) {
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

        // ---------------------------------
        // 2️⃣ Count Upcoming & Completed Bookings
        // Booking schema uses "email", so filter by email only
        // ---------------------------------
        const upcomingBookings = await Booking.countDocuments({
            email: user.email,
            status: "upcoming"
        });

        const completedBookings = await Booking.countDocuments({
            email: user.email,
            status: "completed"
        });

        // ---------------------------------
        // 3️⃣ Payment Total (sum of paid bookings)
        // ---------------------------------
        const paymentsAgg = await Booking.aggregate([
            {
                $match: {
                    email: user.email,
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

        const totalAmountSpent = paymentsAgg?.[0]?.total || 0;

        // ---------------------------------
        // 4️⃣ Count Reviews for this user
        // ---------------------------------
        const totalReviews = await Review.countDocuments({
            userId: user._id
        });

        // ---------------------------------
        // 5️⃣ Final Dashboard Response
        // ---------------------------------
        return res.json({
            success: true,
            data: {
                upcomingBookings,
                completedBookings,
                totalAmountSpent,
                totalReviews
            }
        });

    } catch (err) {
        console.error("dashboardOverview error:", err);
        return res.status(500).json({
            success: false,
            error: "Server error"
        });
    }
}
