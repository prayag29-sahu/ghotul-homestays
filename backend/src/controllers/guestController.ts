import Booking from "../models/booking.js";

// =============== ALL GUESTS AGGREGATED ===============
export const getAllGuests = async (req:any, res:any) => {
    try {
        const guests = await Booking.aggregate([
            {
                $group: {
                    _id: "$email",
                    name: { $first: { $concat: ["$firstName", " ", "$lastName"] } },
                    email: { $first: "$email" },
                    phone: { $first: "$phone" },
                    totalBookings: { $sum: 1 },
                    lastVisit: { $max: "$createdAt" }
                }
            },
            { $sort: { lastVisit: -1 } }
        ]);

        res.json({ success: true, data: guests });
    } catch (error) {
        console.error("Guest Fetch Error:", error);
        res.json({ success: false });
    }
};


// =============== SINGLE GUEST DETAILS ===============
export const getGuestDetails = async (req:any, res:any) => {
    try {
        const email = req.params.id;

        const bookings = await Booking.find({ email }).sort({ createdAt: -1 });

        if (!bookings.length)
            return res.json({ success: false, message: "Guest not found" });

        const guestProfile = {
            id: email,
            name: `${bookings[0].firstName} ${bookings[0].lastName}`,
            email,
            phone: bookings[0].phone,
            totalBookings: bookings.length,
            lastVisit: bookings[0].createdAt,
        };

        res.json({
            success: true,
            data: {
                guest: guestProfile,
                bookings
            }
        });

    } catch (err) {
        console.error("Guest details error:", err);
        res.json({ success: false });
    }
};
