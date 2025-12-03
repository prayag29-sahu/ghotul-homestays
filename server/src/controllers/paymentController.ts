import { Request, Response } from "express";
import { razorpay } from "../utils/razorpay";
import crypto from "crypto";
import { supabase } from "../config/supabase";

// ===========================
// ⭐ CREATE ORDER
// ===========================
export const createOrder = async (req: Request, res: Response) => {
    try {
        const { amount, currency = "INR", bookingId, notes } = req.body;

        if (!amount) {
            return res.status(400).json({
                success: false,
                message: "Amount is required",
            });
        }

        // Razorpay order payload
        const orderPayload: any = {
            amount,
            currency,
            receipt: `rcpt_${Date.now()}`,
            notes: notes || {},
        };

        const order = await razorpay.orders.create(orderPayload);

        // Save in DB
        const { error } = await supabase
            .from("payments")
            .insert([
                {
                    order_id: order.id,
                    amount,
                    currency,
                    booking_id: bookingId || null,
                    notes: notes || {},
                    status: "created",
                },
            ]);

        if (error) throw error;

        return res.json({
            success: true,
            order,
        });
    } catch (err: any) {
        console.log("❌ ORDER CREATION ERROR:", err);
        return res.status(500).json({
            success: false,
            message: err.message || "Order creation failed",
        });
    }
};

// ===========================
// ⭐ VERIFY PAYMENT
// ===========================
export const verifyPayment = async (req: Request, res: Response) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Missing payment fields",
            });
        }

        // Generate expected signature
        const expectedSign = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET!)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest("hex");

        if (expectedSign !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment signature",
            });
        }

        // Update DB
        const { error } = await supabase
            .from("payments")
            .update({
                payment_id: razorpay_payment_id,
                signature: razorpay_signature,
                status: "paid",
                updated_at: new Date(),
            })
            .eq("order_id", razorpay_order_id);

        if (error) throw error;

        return res.json({
            success: true,
            message: "Payment verified",
            orderId: razorpay_order_id,
            paymentId: razorpay_payment_id,
        });
    } catch (err: any) {
        console.log("❌ VERIFY ERROR:", err);
        return res.status(500).json({
            success: false,
            message: err.message || "Verification failed",
        });
    }
};
