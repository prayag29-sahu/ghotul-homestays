import { Request, Response } from "express";
import { supabase } from "../config/supabase";

export const getOwnerProfile = async (_req: Request, res: Response) => {
    const { data, error } = await supabase.from("owners").select("*").single();
    if (error) return res.status(500).json({ success: false });
    res.json({ success: true, data });
};

export const updateOwnerProfile = async (req: Request, res: Response) => {
    const payload = req.body;

    const { data, error } = await supabase
        .from("owners")
        .update(payload)
        .eq("email", payload.email)
        .select()
        .single();

    if (error) return res.status(500).json({ success: false });

    res.json({ success: true, data });
};

export const getOwnerNotifications = async (_req: Request, res: Response) => {
    const { data, error } = await supabase
        .from("owners")
        .select("notifications")
        .single();

    if (error) return res.status(500).json({ success: false });

    res.json({ success: true, data: data?.notifications ?? [] });
};
