import { Request, Response } from "express";
import { supabase } from "../config/supabase";
import fs from "fs";
import path from "path";
import { randomUUID } from "crypto";

export const createRoom = async (req: Request, res: Response) => {
    try {
        const body = req.body;

        // ⭐ Auto generate UUID primary key
        const payload: any = {
            id: randomUUID(),
            room_id: body.roomId,
            title: body.title,
            description: body.description,
            more_description: body.Moredescription || body.more_description || "",
            price: body.price,
            size: body.size,
            adults: body.adults,
            photos: body.photos || [],
            features: body.features || [],

            // ⭐ Services mapping
            services_free: body.services?.free || [],
            services_paid: body.services?.paid || [],

            // ⭐ Rules mapping
            rules_checkin: body.rules?.checkIn || "",
            rules_checkout: body.rules?.checkOut || "",
            rules_general: body.rules?.general || [],
            rules_cancellation: body.rules?.cancellation || [],

            // ⭐ Extra options
            extra_mattress_enabled: body.extraMattressEnabled || false,
            extra_mattress_price: body.extraMattressPrice || 0,

            suite_extra_enable: body.suiteExtra?.enable || false,
            suite_extra_price_for1: body.suiteExtra?.priceFor1 || 0,
            suite_extra_price_for2: body.suiteExtra?.priceFor2 || 0,

            location_map_url: body.locationMapUrl || "",

            status: "active",
            is_deleted: false,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };

        const { data, error } = await supabase
            .from("rooms")
            .insert([payload])
            .select()
            .single();

        if (error) throw error;

        return res.json({ success: true, data });

    } catch (err: any) {
        console.error("CREATE ROOM ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};


// get all rooms
export const getAllRooms = async (_req: Request, res: Response) => {
    try {
        const { data, error } = await supabase
            .from("rooms")
            .select("*")
            .neq("is_deleted", true)
            .order("created_at", { ascending: false });

        if (error) throw error;

        res.json({ success: true, data });

    } catch (err: any) {
        res.status(500).json({ success: false, message: err.message });
    }
};


// get room by ID
export const getRoomById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;

        const { data, error } = await supabase
            .from("rooms")
            .select("*")
            .eq("id", id)
            .single();

        if (error) throw error;

        res.json({ success: true, data });

    } catch (err: any) {
        res.status(500).json({ success: false, message: err.message });
    }
};


// upload images
export const uploadImages = async (req: Request, res: Response) => {
    try {
        const files = req.files as Express.Multer.File[];

        const urls = files.map((f) => `/uploads/rooms/${f.filename}`);

        res.json({ success: true, urls });

    } catch (err: any) {
        res.status(500).json({ success: false, error: err.message });
    }
};


// update room
export const updateRoom = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;

        const body = req.body;

        const payload = {
            title: body.title,
            description: body.description,
            more_description: body.Moredescription,
            price: body.price,
            size: body.size,
            adults: body.adults,
            photos: body.photos,
            features: body.features,

            services_free: body.services?.free,
            services_paid: body.services?.paid,

            rules_checkin: body.rules?.checkIn,
            rules_checkout: body.rules?.checkOut,
            rules_general: body.rules?.general,
            rules_cancellation: body.rules?.cancellation,

            extra_mattress_enabled: body.extraMattressEnabled,
            extra_mattress_price: body.extraMattressPrice,

            suite_extra_enable: body.suiteExtra?.enable,
            suite_extra_price_for1: body.suiteExtra?.priceFor1,
            suite_extra_price_for2: body.suiteExtra?.priceFor2,

            location_map_url: body.locationMapUrl,
            updated_at: new Date().toISOString()
        };

        const { data, error } = await supabase
            .from("rooms")
            .update(payload)
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;

        res.json({ success: true, data });

    } catch (err: any) {
        res.status(500).json({ success: false, error: err.message });
    }
};


// delete photo
export const deleteRoomPhoto = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;
        const { photoUrl } = req.body;

        const { data: room } = await supabase
            .from("rooms")
            .select("photos")
            .eq("id", id)
            .single();

        const updatedPhotos = room.photos.filter((p: string) => p !== photoUrl);

        await supabase
            .from("rooms")
            .update({ photos: updatedPhotos })
            .eq("id", id);

        res.json({ success: true });

    } catch (err: any) {
        res.status(500).json({ success: false, error: err.message });
    }
};


// update status
export const updateStatus = async (req: Request, res: Response) => {
    try {
        const id = req.params.id;

        const { status } = req.body;

        const { data, error } = await supabase
            .from("rooms")
            .update({ status })
            .eq("id", id)
            .select()
            .single();

        if (error) throw error;

        res.json({ success: true, data });

    } catch (err: any) {
        res.status(500).json({ success: false, error: err.message });
    }
};
