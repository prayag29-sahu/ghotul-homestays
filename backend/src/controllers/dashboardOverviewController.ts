import Booking from "../models/booking.js";

export const getUserDashboardOverview = async (req:any, res:any) => {
    try {
        const userId = req.user?._id || req.query.userId; // based on your auth setup

        if (!userId) {
            return res.status(400).json({ success: false, message: "User ID required" });
        }

        // ============================
        // 1) UPCOMING BOOKINGS
        // ============================
        const upcomingBookings = await Booking.countDocuments({
            userId,
            status: "confirmed",
            checkIn: { $gte: new Date().toISOString() },
        });

        // ============================
        // 2) COMPLETED BOOKINGS
        // ============================
        const completedBookings = await Booking.countDocuments({
            userId,
            status: "completed",
        });

        // ============================
        // 3) TOTAL AMOUNT SPENT
        // ============================
        const completedBookingDocs = await Booking.find({
            userId,
            status: "completed",
        });

        const totalAmountSpent = completedBookingDocs.reduce((sum, b) => {
            return sum + (b?.room?.totalPrice || 0);
        }, 0);

        // ============================
        // 4) REVIEWS COUNT (optional)
        // ============================
        // let totalReviews = 0;
        // try {
        //   // Only if you have a Review model
        //   const Review = (await import("../models/review.js")).default;
        //   totalReviews = await Review.countDocuments({ userId });
        // } catch (e) {
        //   // If no review model exists, keep zero
        //   totalReviews = 0;
        // }

        // ============================
        // 5) RESPONSE
        // ============================
        return res.json({
            success: true,
            data: {
                upcomingBookings: upcomingBookings || 0,
                completedBookings: completedBookings || 0,
                totalAmountSpent: totalAmountSpent || 0,
                // totalReviews: totalReviews || 0,
            },
        });
    } catch (error) {
        console.error("Dashboard Overview Error:", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};
