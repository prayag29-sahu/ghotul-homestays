import { Request, Response } from "express";
import { supabase } from "../config/supabase";

// 🟢 Add Review (only if booking completed)
export const addReview = async (req: Request, res: Response) => {
    try {
        const { user_id, email, booking_id, room_id, rating, review } = req.body;

        if (!user_id || !email || !booking_id || !room_id || !rating || !review) {
            return res.status(400).json({ success: false, message: "Missing fields" });
        }

        // 1) Check if booking exists + completed
        const { data: booking, error: bookingErr } = await supabase
            .from("bookings")
            .select("status, room_title, room_image")
            .eq("id", booking_id)
            .single();

        if (bookingErr || !booking) {
            return res.status(400).json({ success: false, message: "Invalid booking" });
        }

        if (booking.status !== "completed") {
            return res.status(403).json({ success: false, message: "Review allowed only after completed stay" });
        }

        // 2) Insert review
        const { data, error } = await supabase
            .from("reviews")
            .insert([{
                user_id,
                email,
                booking_id,
                room_id,
                rating,
                review,
                room_title: booking.room_title,
                room_image: booking.room_image
            }])
            .select()
            .single();

        if (error) throw error;

        return res.json({ success: true, message: "Review submitted", data });

    } catch (err: any) {
        console.error("ADD REVIEW ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

// 🟢 Edit Review (User Only)
export const editReview = async (req: Request, res: Response) => {
    try {
        const review_id = req.params.id;
        const { user_id, rating, review } = req.body;

        if (!user_id) return res.status(400).json({ success: false, message: "user_id required" });

        const { data: existing } = await supabase
            .from("reviews")
            .select("user_id")
            .eq("id", review_id)
            .single();

        if (!existing) return res.status(404).json({ success: false, message: "Review not found" });

        if (existing.user_id !== user_id) {
            return res.status(403).json({ success: false, message: "Not allowed" });
        }

        const { data, error } = await supabase
            .from("reviews")
            .update({
                rating,
                review,
                updated: true,
                updated_at: new Date().toISOString()
            })
            .eq("id", review_id)
            .select()
            .single();

        if (error) throw error;

        return res.json({ success: true, message: "Review updated", data });

    } catch (err: any) {
        console.error("EDIT REVIEW ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

// 🟢 Delete Review (User)
export const deleteReview = async (req: Request, res: Response) => {
    try {
        const review_id = req.params.id;
        const { user_id } = req.body;

        const { data: existing } = await supabase
            .from("reviews")
            .select("user_id")
            .eq("id", review_id)
            .single();

        if (!existing) return res.status(404).json({ success: false, message: "Review not found" });

        if (existing.user_id !== user_id) {
            return res.status(403).json({ success: false, message: "Not allowed" });
        }

        await supabase.from("reviews").delete().eq("id", review_id);

        return res.json({ success: true, message: "Review deleted" });

    } catch (err: any) {
        console.error("DELETE REVIEW ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

// 🟢 Owner Approve / Hide Review
export const toggleReviewApproval = async (req: Request, res: Response) => {
    try {
        const review_id = req.params.id;
        const { approve } = req.body;

        const { data, error } = await supabase
            .from("reviews")
            .update({ is_approved: approve })
            .eq("id", review_id)
            .select()
            .single();

        if (error) throw error;

        return res.json({ success: true, data });

    } catch (err: any) {
        console.error("APPROVAL ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

// 🟢 Get Reviews by User
export const getUserReviews = async (req: Request, res: Response) => {
    try {
        const user_id = req.query.userId as string;

        const { data, error } = await supabase
            .from("reviews")
            .select("*")
            .eq("user_id", user_id)
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });

    } catch (err: any) {
        console.error("USER REVIEW ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};

// 🟢 Get Reviews by Property/Room
export const getPropertyReviews = async (req: Request, res: Response) => {
    try {
        const room_id = req.params.roomId;

        const { data, error } = await supabase
            .from("reviews")
            .select("*")
            .eq("room_id", room_id)
            .eq("is_approved", true) // only show approved reviews publicly
            .order("created_at", { ascending: false });

        if (error) throw error;

        return res.json({ success: true, data });

    } catch (err: any) {
        console.error("ROOM REVIEW ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};
