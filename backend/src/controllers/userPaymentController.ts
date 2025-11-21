import Booking from "../models/booking.js";

export const getUserPayments = async (req:any, res:any) => {
    try {
        const { userId } = req.query;

        const bookings = await Booking.find({ userId });

        const paymentHistory = bookings.map((b) => ({
            orderId: b?.payment?.orderId,
            paymentId: b?.payment?.paymentId,
            amount: b?.room?.totalPrice || 0,
            status: b?.payment?.status || "pending",
            date: b?.bookingDate || "",
            method: "Online Payment",
        }));

        res.json({ success: true, data: paymentHistory });
    } catch (e) {
        console.error("Payment History Error:", e);
        res.status(500).json({ success: false, message: "Server error" });
    }
};
