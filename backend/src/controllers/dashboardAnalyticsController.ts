import Booking from "../models/booking.js";

export const getAnalyticsStats = async (req:any, res:any) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // ⭐ COUNT CHECK-INS TODAY
        const checkins = await Booking.countDocuments({
            checkIn: { $gte: today.toISOString() }
        });

        // ⭐ COUNT EXTENDED BOOKINGS
        const extended = await Booking.countDocuments({
            "payment.status": "extended"
        });

        // ⭐ COUNT CANCELLED BOOKINGS
        const cancelled = await Booking.countDocuments({
            "payment.status": "cancelled"
        });

        return res.json({
            success: true,
            checkins,
            extended,
            cancelled
        });

    } catch (error) {
        console.error("🔥 Analytics Error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to load analytics"
        });
    }
};
