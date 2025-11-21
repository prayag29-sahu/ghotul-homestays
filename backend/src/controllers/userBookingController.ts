import Booking from "../models/booking.js";

export const getUpcomingBookings = async (req:any, res:any) => {
    try {
        const { userId } = req.query;

        const bookings = await Booking.find({
            userId,
            status: "confirmed",
            checkIn: { $gte: new Date().toISOString() }
        }).sort({ checkIn: 1 });

        res.json({ success: true, data: bookings });
    } catch (e) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};


export const getCompletedBookings = async (req:any, res:any) => {
    try {
        const { userId } = req.query;

        const bookings = await Booking.find({
            userId,
            status: "completed",
        }).sort({ checkOut: -1 });

        res.json({ success: true, data: bookings });
    } catch (e) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};


export const getCancelledBookings = async (req:any, res:any) => {
    try {
        const { userId } = req.query;

        const bookings = await Booking.find({
            userId,
            status: "cancelled",
        }).sort({ updatedAt: -1 });

        res.json({ success: true, data: bookings });
    } catch (e) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};


export const getBookingDetails = async (req:any, res:any) => {
    try {
        const { bookingId } = req.params;
        const booking = await Booking.findById(bookingId);

        if (!booking) return res.status(404).json({ success: false, message: "Not found" });

        res.json({ success: true, data: booking });
    } catch (e) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};
