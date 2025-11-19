import Booking from "../models/booking.js";

export const getMonthlyRevenue = async (req:any, res:any) => {
    try {
        // Today date
        const now = new Date();

        // Last 6 months
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const revenueData = await Booking.aggregate([
            {
                $match: {
                    createdAt: { $gte: sixMonthsAgo }
                }
            },
            {
                $project: {
                    month: { $dateToString: { format: "%b", date: "$createdAt" } },
                    amount: {
                        $ifNull: ["$payment.amount", "$room.totalPrice"]
                    }
                }
            },
            {
                $group: {
                    _id: "$month",
                    revenue: { $sum: "$amount" }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Normalize format
        const formatted = revenueData.map((item) => ({
            month: item._id,
            revenue: item.revenue || 0,
        }));

        return res.json({
            success: true,
            data: formatted
        });

    } catch (err) {
        console.error("🔥 Revenue API Error:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch revenue data"
        });
    }
};
