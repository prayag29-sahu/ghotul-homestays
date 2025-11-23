// import Booking from "../models/booking.js";

// export const getUpcomingBookings = async (req:any, res:any) => {
//     try {
//         const { userId } = req.query;

//         const bookings = await Booking.find({
//             userId,
//             status: "confirmed",
//             checkIn: { $gte: new Date().toISOString() }
//         }).sort({ checkIn: 1 });

//         res.json({ success: true, data: bookings });
//     } catch (e) {
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };


// export const getCompletedBookings = async (req:any, res:any) => {
//     try {
//         const { userId } = req.query;

//         const bookings = await Booking.find({
//             userId,
//             status: "completed",
//         }).sort({ checkOut: -1 });

//         res.json({ success: true, data: bookings });
//     } catch (e) {
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };


// export const getCancelledBookings = async (req:any, res:any) => {
//     try {
//         const { userId } = req.query;

//         const bookings = await Booking.find({
//             userId,
//             status: "cancelled",
//         }).sort({ updatedAt: -1 });

//         res.json({ success: true, data: bookings });
//     } catch (e) {
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };


// export const getBookingDetails = async (req:any, res:any) => {
//     try {
//         const { bookingId } = req.params;
//         const booking = await Booking.findById(bookingId);

//         if (!booking) return res.status(404).json({ success: false, message: "Not found" });

//         res.json({ success: true, data: booking });
//     } catch (e) {
//         res.status(500).json({ success: false, message: "Server error" });
//     }
// };





import { Request, Response } from "express";
import Booking from "../models/UserBooking.js";

/* ============================
   UPCOMING BOOKINGS
   ============================ */
export const getUpcomingBookings = async (req: Request, res: Response) => {
    try {
        const email = (req.query.email as string)?.toLowerCase();

        if (!email) {
            return res.status(400).json({ success: false, message: "email required" });
        }

        const now = new Date().toISOString();

        const bookings = await Booking.find({
            email,
            status: "upcoming",
            checkIn: { $gte: now }
        })
            .sort({ checkIn: 1 })
            .lean();

        return res.json({ success: true, data: bookings });

    } catch (e) {
        console.error("getUpcomingBookings error:", e);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};


/* ============================
   COMPLETED BOOKINGS
   ============================ */
// export const getCompletedBookings = async (req: Request, res: Response) => {
//     try {
//         const email = (req.query.email as string)?.toLowerCase();

//         if (!email) {
//             return res.status(400).json({ success: false, message: "email required" });
//         }

//         const bookings = await Booking.find({
//             email,
//             status: "completed"
//         })
//             .sort({ checkOut: -1 })
//             .lean();

//         return res.json({ success: true, data: bookings });

//     } catch (e) {
//         console.error("getCompletedBookings error:", e);
//         return res.status(500).json({ success: false, message: "Server error" });
//     }
// };

/** Convert thumbnail to full public URL */
function formatImage(thumbnail: string) {
    if (!thumbnail) return null;

    // If already full URL (https:// OR http://), return as is
    if (thumbnail.startsWith("http://") || thumbnail.startsWith("https://")) {
        return thumbnail;
    }

    // Otherwise convert relative path → full public path
    return `${process.env.NEXT_PUBLIC_BASE_URL}/${thumbnail}`;
}

export const getCompletedBookings = async (req: Request, res: Response) => {
    try {
        const email = (req.query.email as string)?.toLowerCase();

        if (!email) {
            return res.status(400).json({ success: false, message: "email required" });
        }

        let bookings = await Booking.find({
            email,
            status: "completed"
        })
            .sort({ checkOut: -1 })
            .lean();

        // 🔥 FIX: PREPEND domain instead of overwriting thumbnail
        bookings = bookings.map(b => {
            if (b.room?.thumbnail && !b.room.thumbnail.startsWith("http")) {
                b.room.thumbnail = `${process.env.BASE_URL}/${b.room.thumbnail}`;
            }
            return b;
        });

        return res.json({ success: true, data: bookings });

    } catch (e) {
        console.error("getCompletedBookings error:", e);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};


/* ============================
   CANCELLED BOOKINGS
   ============================ */
export const getCancelledBookings = async (req: Request, res: Response) => {
    try {
        const email = (req.query.email as string)?.toLowerCase();

        if (!email) {
            return res.status(400).json({ success: false, message: "email required" });
        }

        const bookings = await Booking.find({
            email,
            status: "cancelled"
        })
            .sort({ updatedAt: -1 })
            .lean();

        return res.json({ success: true, data: bookings });

    } catch (e) {
        console.error("getCancelledBookings error:", e);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};


/* ============================
   BOOKING DETAILS BY ID
   ============================ */
export const getBookingDetails = async (req: Request, res: Response) => {
    try {
        const { bookingId } = req.params;

        if (!bookingId) {
            return res.status(400).json({ success: false, message: "bookingId required" });
        }

        const booking = await Booking.findById(bookingId).lean();

        if (!booking) {
            return res.status(404).json({ success: false, message: "Not found" });
        }

        return res.json({ success: true, data: booking });

    } catch (e) {
        console.error("getBookingDetails error:", e);
        return res.status(500).json({ success: false, message: "Server error" });
    }
};
