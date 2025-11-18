import Booking from "../models/booking.js";
import Room from "../models/Room.js";
import RequestSignup from "../models/EmailVerification.js"; // pending/verified users

export const getDashboardSummary = async (req: any, res: { json: (arg0: { success: boolean; data: { bookings: number; rooms: number; users: number; revenue: any; }; }) => any; status: (arg0: number) => { (): any; new(): any; json: { (arg0: { success: boolean; message: string; }): any; new(): any; }; }; }) => {
    try {
        // ⭐ TOTAL BOOKINGS
        const totalBookings = await Booking.countDocuments({});

        // ⭐ TOTAL ROOMS
        const totalRooms = await Room.countDocuments({});

        // ⭐ TOTAL USERS (verified + pending)
        const totalUsers = await RequestSignup.countDocuments({});

        // ⭐ TOTAL REVENUE (payment.amount → fallback totalPrice)
        const revenueAgg = await Booking.aggregate([
            {
                $project: {
                    amount: {
                        $ifNull: ["$payment.amount", "$room.totalPrice"]
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: { $ifNull: ["$amount", 0] } }
                }
            }
        ]);

        const totalRevenue =
            revenueAgg?.[0]?.total ? revenueAgg[0].total : 0;

        return res.json({
            success: true,
            data: {
                bookings: totalBookings,
                rooms: totalRooms,
                users: totalUsers,
                revenue: totalRevenue,
            }
        });

    } catch (err) {
        console.error("🔥 Dashboard Summary Error:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to load dashboard summary",
        });
    }
};
