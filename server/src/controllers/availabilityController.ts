// import { Request, Response } from "express";
// import { supabase } from "../config/supabase";

// /**
//  * GET /api/availability?roomId=1&start=2025-01-01&end=2025-01-10
//  */
// export const getAvailability = async (req: Request, res: Response) => {
//     try {
//         const roomId = req.query.roomId as string;
//         const start = req.query.start as string;
//         const end = req.query.end as string;

//         if (!roomId || !start || !end) {
//             return res.status(400).json({ success: false, message: "roomId, start, end required" });
//         }

//         const { data, error } = await supabase
//             .from("availability_dates")
//             .select("*")
//             .eq("room_id", roomId)
//             .gte("date", start)
//             .lte("date", end)
//             .order("date", { ascending: true });

//         if (error) throw error;

//         return res.json({ success: true, data });

//     } catch (err: any) {
//         console.error("GET AVAILABILITY ERROR:", err);
//         return res.status(500).json({ success: false, error: err.message });
//     }
// };


// /**
//  * PATCH /api/availability/update
//  * Body: { roomId, date, bookedRooms }
//  */
// export const updateAvailability = async (req: Request, res: Response) => {
//     try {
//         const { roomId, date, bookedRooms, totalRooms } = req.body;

//         if (!roomId || !date) {
//             return res.status(400).json({ success: false, message: "roomId & date required" });
//         }

//         const payload: any = {
//             updated_at: new Date().toISOString()
//         };
//         if (totalRooms !== undefined) payload.total_rooms = totalRooms;
//         if (bookedRooms !== undefined) payload.booked_rooms = bookedRooms;

//         const { data, error } = await supabase
//             .from("availability_dates")
//             .upsert({
//                 room_id: roomId,
//                 date,
//                 ...payload
//             })
//             .select()
//             .single();

//         if (error) throw error;

//         return res.json({ success: true, data });

//     } catch (err: any) {
//         console.error("UPDATE AVAILABILITY ERROR:", err);
//         return res.status(500).json({ success: false, error: err.message });
//     }
// };


// /**
//  * POST /api/availability/block
//  * For maintenance blocks (PMS feature)
//  */
// export const blockDates = async (req: Request, res: Response) => {
//     try {
//         const { roomId, startDate, endDate, reason } = req.body;

//         if (!roomId || !startDate || !endDate) {
//             return res.status(400).json({ success: false, message: "roomId, startDate, endDate required" });
//         }

//         const { data, error } = await supabase
//             .from("maintenance_blocks")
//             .insert([
//                 {
//                     room_id: roomId,
//                     start_date: startDate,
//                     end_date: endDate,
//                     reason
//                 }
//             ])
//             .select()
//             .single();

//         if (error) throw error;

//         return res.json({ success: true, data });

//     } catch (err: any) {
//         console.error("BLOCK DATE ERROR:", err);
//         return res.status(500).json({ success: false, error: err.message });
//     }
// };




// import { Request, Response } from "express";
// import { supabase } from "../config/supabase.js";

// /**
//  * Helpers
//  */
// const DEFAULT_LOOKAHEAD_DAYS = 365;

// /** parse ISO date string -> Date */
// function parseDate(s?: string) {
//     if (!s) return null;
//     const d = new Date(s);
//     if (Number.isNaN(d.getTime())) return null;
//     // normalize timezone to UTC date (strip time)
//     return new Date(d.toISOString().slice(0, 10));
// }

// /** returns array of YYYY-MM-DD between inclusive */
// function dateRange(start: Date, end: Date) {
//     const arr: string[] = [];
//     const cur = new Date(start);
//     while (cur <= end) {
//         arr.push(cur.toISOString().slice(0, 10));
//         cur.setDate(cur.getDate() + 1);
//     }
//     return arr;
// }

// /** Get room defaults from rooms table */
// async function getRoomDefaults(roomId: string) {
//     const { data, error } = await supabase
//         .from("rooms")
//         .select("id, inventory_count, price, max_occupancy")
//         .eq("id", roomId)
//         .single();

//     if (error) throw error;
//     return data;
// }

// /**
//  * GET /api/availability?startDate=&endDate=&roomId=
//  */
// export const getAvailability = async (req: Request, res: Response) => {
//     try {
//         const { startDate, endDate, roomId } = req.query as any;

//         const start = parseDate(startDate) || new Date();
//         const end = parseDate(endDate) || new Date(new Date().setDate(start.getDate() + 30));

//         // ensure rows exist for requested rooms/dates (on the fly generation)
//         if (roomId) {
//             await ensureAvailabilityForRange(roomId, start, end);
//         } else {
//             // generate for all rooms? be careful — we will not auto-generate for all unless requested
//         }

//         const query = supabase
//             .from("room_availability")
//             .select("*")
//             .gte("date", start.toISOString().slice(0, 10))
//             .lte("date", end.toISOString().slice(0, 10))
//             .order("date", { ascending: true });

//         const { data, error } = roomId ? await query.eq("room_id", roomId) : await query;

//         if (error) throw error;
//         return res.json({ success: true, data });
//     } catch (err: any) {
//         console.error("GET AVAIL ERROR:", err);
//         return res.status(500).json({ success: false, message: err.message || err });
//     }
// };

// /**
//  * GET single day
//  */
// export const getAvailabilityForRoomDate = async (req: Request, res: Response) => {
//     try {
//         const { roomId, date } = req.params;
//         const parsed = parseDate(date);
//         if (!parsed) return res.status(400).json({ success: false, message: "Invalid date" });

//         await ensureAvailabilityForRange(roomId, parsed, parsed);

//         const { data, error } = await supabase
//             .from("room_availability")
//             .select("*")
//             .eq("room_id", roomId)
//             .eq("date", parsed.toISOString().slice(0, 10))
//             .single();

//         if (error) {
//             if (error.code === "PGRST116") return res.status(404).json({ success: false, message: "No availability" });
//             throw error;
//         }
//         return res.json({ success: true, data });
//     } catch (err: any) {
//         console.error("GET ROOM DATE ERROR:", err);
//         return res.status(500).json({ success: false, message: err.message || err });
//     }
// };

// /**
//  * Generate availability rows for a room in range
//  * POST /api/availability/generate
//  * body: { roomId, startDate, endDate }
//  */
// export const generateAvailability = async (req: Request, res: Response) => {
//     try {
//         const { roomId, startDate, endDate } = req.body;
//         if (!roomId) return res.status(400).json({ success: false, message: "roomId required" });

//         const start = parseDate(startDate) || new Date();
//         const end = parseDate(endDate) || new Date(new Date().setDate(start.getDate() + 90));

//         await ensureAvailabilityForRange(roomId, start, end);

//         return res.json({ success: true, message: "Availability generated" });
//     } catch (err: any) {
//         console.error("GEN AVAIL ERROR:", err);
//         return res.status(500).json({ success: false, message: err.message || err });
//     }
// };

// /**
//  * Update single day
//  * POST /api/availability/update
//  * body: { roomId, date, available?, blocked?, status?, min_price? }
//  */
// export const updateAvailability = async (req: Request, res: Response) => {
//     try {
//         const { roomId, date, available, blocked, status, min_price, performedBy, reason } = req.body;
//         if (!roomId || !date) return res.status(400).json({ success: false, message: "roomId and date required" });

//         const parsed = parseDate(date);
//         if (!parsed) return res.status(400).json({ success: false, message: "Invalid date" });

//         // ensure row
//         await ensureAvailabilityForRange(roomId, parsed, parsed);

//         const updates: any = { updated_at: new Date().toISOString() };
//         if (available !== undefined) updates.available = available;
//         if (blocked !== undefined) updates.blocked = blocked;
//         if (status !== undefined) updates.status = status;
//         if (min_price !== undefined) updates.min_price = min_price;

//         const { data, error } = await supabase
//             .from("room_availability")
//             .update(updates)
//             .eq("room_id", roomId)
//             .eq("date", parsed.toISOString().slice(0, 10))
//             .select()
//             .single();

//         if (error) throw error;

//         // log audit
//         await supabase.from("availability_changes").insert([{
//             room_id: roomId,
//             date: parsed.toISOString().slice(0, 10),
//             change_by: performedBy || "admin",
//             change_type: "set",
//             delta: updates.available ?? 0,
//             reason: reason || null
//         }]);

//         return res.json({ success: true, data });
//     } catch (err: any) {
//         console.error("UPDATE AVAIL ERROR:", err);
//         return res.status(500).json({ success: false, message: err.message || err });
//     }
// };

// /**
//  * Bulk update
//  * POST /api/availability/bulk-update
//  * body: { roomId, startDate, endDate, delta?, setAvailable?, blocked?, reason, performedBy }
//  */
// export const bulkUpdateAvailability = async (req: Request, res: Response) => {
//     try {
//         const { roomId, startDate, endDate, delta, setAvailable, blocked, reason, performedBy } = req.body;
//         if (!roomId || !startDate || !endDate) return res.status(400).json({ success: false, message: "roomId + startDate + endDate required" });

//         const start = parseDate(startDate)!;
//         const end = parseDate(endDate)!;
//         const days = dateRange(start, end);

//         await ensureAvailabilityForRange(roomId, start, end);

//         // Perform updates day-by-day (you can optimize using SQL updates)
//         const results = [];
//         for (const d of days) {
//             const fetch = await supabase.from("room_availability").select("*").eq("room_id", roomId).eq("date", d).single();
//             if (fetch.error) throw fetch.error;
//             let newAvail = fetch.data.available;
//             if (delta !== undefined) newAvail = Math.max(0, newAvail + Number(delta));
//             if (setAvailable !== undefined) newAvail = Number(setAvailable);

//             const upd = await supabase.from("room_availability")
//                 .update({ available: newAvail, blocked: blocked ?? fetch.data.blocked, updated_at: new Date().toISOString() })
//                 .eq("room_id", roomId)
//                 .eq("date", d)
//                 .select()
//                 .single();

//             if (upd.error) throw upd.error;

//             await supabase.from("availability_changes").insert([{
//                 room_id: roomId,
//                 date: d,
//                 change_by: performedBy || "admin",
//                 change_type: delta ? (delta < 0 ? "decrement" : "increment") : "set",
//                 delta: delta ?? (setAvailable ? Number(setAvailable) - fetch.data.available : 0),
//                 reason: reason || null
//             }]);

//             results.push(upd.data);
//         }

//         return res.json({ success: true, data: results });
//     } catch (err: any) {
//         console.error("BULK UPDATE ERROR:", err);
//         return res.status(500).json({ success: false, message: err.message || err });
//     }
// };

// /**
//  * Adjust availability on booking / cancellation.
//  * POST /api/availability/adjust
//  * body: { roomId, startDate, endDate, delta: -1|1, reason, bookingId, performedBy }
//  */
// export const adjustAvailability = async (req: Request, res: Response) => {
//     try {
//         const { roomId, startDate, endDate, delta = -1, reason, bookingId, performedBy } = req.body;
//         if (!roomId || !startDate || !endDate) return res.status(400).json({ success: false, message: "roomId + startDate + endDate required" });

//         const start = parseDate(startDate)!;
//         const end = parseDate(endDate)!;
//         const days = dateRange(start, end);

//         // Ensure rows exist
//         await ensureAvailabilityForRange(roomId, start, end);

//         // For each day decrement/increment atomically: we read -> check -> update
//         const adjusted: any[] = [];
//         for (const d of days) {
//             // fetch current
//             const { data: cur, error: curErr } = await supabase
//                 .from("room_availability")
//                 .select("*")
//                 .eq("room_id", roomId)
//                 .eq("date", d)
//                 .single();

//             if (curErr) throw curErr;

//             const newAvailable = Math.max(0, (cur.available ?? 0) + Number(delta));
//             const newStatus = newAvailable <= 0 ? "sold_out" : (cur.blocked ? "blocked" : "available");

//             const { data, error } = await supabase
//                 .from("room_availability")
//                 .update({ available: newAvailable, status: newStatus, updated_at: new Date().toISOString() })
//                 .eq("room_id", roomId)
//                 .eq("date", d)
//                 .select()
//                 .single();

//             if (error) throw error;

//             // write audit
//             await supabase.from("availability_changes").insert([{
//                 room_id: roomId,
//                 date: d,
//                 change_by: performedBy || bookingId || "booking-service",
//                 change_type: delta < 0 ? "decrement" : "increment",
//                 delta: Number(delta),
//                 reason: reason || (bookingId ? `booking:${bookingId}` : "adjust")
//             }]);

//             adjusted.push(data);
//         }

//         return res.json({ success: true, data: adjusted });
//     } catch (err: any) {
//         console.error("ADJUST AVAIL ERROR:", err);
//         return res.status(500).json({ success: false, message: err.message || err });
//     }
// };


// /**
//  * Ensure availability rows exist for a room for the given date range.
//  * Uses room.inventory_count as default available value.
//  */
// export async function ensureAvailabilityForRange(roomId: string, start: Date, end: Date) {
//     try {
//         const days = dateRange(start, end);

//         // Fetch existing dates
//         const { data: existing, error: existErr } = await supabase
//             .from("room_availability")
//             .select("date")
//             .eq("room_id", roomId)
//             .in("date", days);

//         if (existErr) throw existErr;

//         const existingDates = new Set((existing || []).map((r: any) => r.date.slice(0, 10)));

//         // Get room default inventory
//         const roomDefaults = await getRoomDefaults(roomId); // may throw if room not found
//         const inventoryDefault = Number(roomDefaults?.inventory_count ?? 1);

//         const toInsert: any[] = [];
//         for (const d of days) {
//             if (!existingDates.has(d)) {
//                 toInsert.push({
//                     room_id: roomId,
//                     date: d,
//                     available: inventoryDefault,
//                     blocked: false,
//                     status: inventoryDefault > 0 ? "available" : "sold_out",
//                     min_price: roomDefaults?.price ?? null,
//                     created_at: new Date().toISOString(),
//                     updated_at: new Date().toISOString()
//                 });
//             }
//         }

//         if (toInsert.length) {
//             const { error } = await supabase.from("room_availability").insert(toInsert);
//             if (error) throw error;
//         }

//         return true;
//     } catch (err) {
//         console.error("ENSURE RANGE ERROR:", err);
//         throw err;
//     }
// }










// import { Request, Response } from "express";
// import { supabase } from "../config/supabase.js"; // your existing supabase client

// // Helper: ensure date string format YYYY-MM-DD
// const normalizeDate = (val: any) => {
//     if (!val) return null;
//     const s = String(val);
//     // if already YYYY-MM-DD return; else try create Date
//     if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
//     const d = new Date(s);
//     if (isNaN(d.getTime())) return null;
//     const y = d.getFullYear();
//     const m = String(d.getMonth() + 1).padStart(2, "0");
//     const day = String(d.getDate()).padStart(2, "0");
//     return `${y}-${m}-${day}`;
// };

// /**
//  * GET availability for date range
//  * Query params:
//  *   start (required) YYYY-MM-DD
//  *   end   (required) YYYY-MM-DD
//  *   roomId (optional)
//  */
// export const getAvailabilityRange = async (req: Request, res: Response) => {
//     try {
//         const start = normalizeDate(req.query.start);
//         const end = normalizeDate(req.query.end);
//         const roomId = req.query.roomId ? String(req.query.roomId) : null;

//         if (!start || !end) {
//             return res.status(400).json({ success: false, message: "start and end are required (YYYY-MM-DD)" });
//         }

//         // Build supabase query
//         let q = supabase
//             .from("availability")
//             .select("room_id, date, status")
//             .gte("date", start)
//             .lte("date", end)
//             .order("date", { ascending: true });

//         if (roomId) q = q.eq("room_id", roomId);

//         const { data, error } = await q;

//         if (error) {
//             console.error("AVAIL GET ERROR:", error);
//             throw error;
//         }

//         // Ensure consistent return format expected by UI
//         const formatted = (data || []).map((r: any) => ({
//             date: r.date, // YYYY-MM-DD
//             roomId: String(r.room_id),
//             status: r.status,
//         }));

//         return res.json({ success: true, data: formatted });
//     } catch (err: any) {
//         console.error("AVAILABILITY GET ERROR:", err);
//         return res.status(500).json({ success: false, message: "Failed to fetch availability", error: err?.message || err });
//     }
// };

// /**
//  * Upsert single availability row
//  * body: { room_id, date, status, note? }
//  */
// export const upsertAvailability = async (req: Request, res: Response) => {
//     try {
//         const { room_id, date, status, note } = req.body;
//         const d = normalizeDate(date);
//         if (!room_id || !d || typeof status === "undefined") {
//             return res.status(400).json({ success: false, message: "room_id, date and status required" });
//         }

//         const payload = {
//             room_id: String(room_id),
//             date: d,
//             status,
//             note: note ?? null,
//             updated_at: new Date().toISOString(),
//         };

//         const { data, error } = await supabase
//             .from("availability")
//             .upsert(payload, { onConflict: "room_id,date" })  // FIXED
//             .select();

//         if (error) {
//             console.error("AVAIL UPSERT ERROR:", error);
//             throw error;
//         }

//         return res.json({ success: true, data });
//     } catch (err: any) {
//         console.error("AVAIL UPSERT ERROR:", err);
//         return res.status(500).json({ success: false, message: "Failed to upsert availability", error: err?.message || err });
//     }
// };

// /**
//  * Bulk upsert: body = [{ room_id, date, status, note? }, ...]
//  */
// export const bulkUpsertAvailability = async (req: Request, res: Response) => {
//     try {
//         const rows = Array.isArray(req.body) ? req.body : req.body.rows || [];
//         if (!rows.length) return res.status(400).json({ success: false, message: "rows array required" });

//         // normalize each row
//         const payload = rows.map((r: any) => {
//             const d = normalizeDate(r.date);
//             if (!r.room_id || !d || typeof r.status === "undefined") {
//                 throw new Error("Each row must have room_id, date and status");
//             }
//             return {
//                 room_id: String(r.room_id),
//                 date: d,
//                 status: r.status,
//                 note: r.note ?? null,
//                 updated_at: new Date().toISOString(),
//             };
//         });

//         const { data, error } = await supabase
//             .from("availability")
//             .upsert(payload, { onConflict: "room_id,date" })  // FIXED
//             .select();

//         if (error) {
//             console.error("AVAIL BULK UPSERT ERROR:", error);
//             throw error;
//         }

//         return res.json({ success: true, data });
//     } catch (err: any) {
//         console.error("AVAIL BULK UPSERT ERROR:", err);
//         return res.status(500).json({ success: false, message: "Bulk upsert failed", error: err?.message || err });
//     }
// };

// /**
//  * Delete a specific availability row
//  * body: { room_id, date }
//  */
// export const deleteAvailability = async (req: Request, res: Response) => {
//     try {
//         const { room_id, date } = req.body;
//         const d = normalizeDate(date);
//         if (!room_id || !d) return res.status(400).json({ success: false, message: "room_id and date required" });

//         const { error } = await supabase
//             .from("availability")
//             .delete()
//             .match({ room_id: String(room_id), date: d });

//         if (error) {
//             console.error("AVAIL DELETE ERROR:", error);
//             throw error;
//         }

//         return res.json({ success: true });
//     } catch (err: any) {
//         console.error("AVAIL DELETE ERROR:", err);
//         return res.status(500).json({ success: false, message: "Delete failed", error: err?.message || err });
//     }
// };









import { Request, Response } from "express";
import { supabase } from "../config/supabase";

// GET /api/availability?roomId=1&start=2025-12-01&end=2025-12-10
// export const getAvailability = async (req: Request, res: Response) => {
//     try {
//         const { roomId, start, end } = req.query;

//         if (!roomId || !start || !end) {
//             return res
//                 .status(400)
//                 .json({ success: false, message: "roomId, start, end are required" });
//         }

//         const { data, error } = await supabase
//             .from("availability_dates")
//             .select("*")
//             .eq("room_id", roomId as string)
//             .gte("date", start as string)
//             .lte("date", end as string)
//             .order("date");

//         if (error) throw error;

//         const formatted = data.map((d) => ({
//             date: d.date,
//             roomId: d.room_id,
//             status: d.status,
//         }));

//         return res.json({ success: true, data: formatted });
//     } catch (err: any) {
//         console.error("GET AVAILABILITY ERROR:", err);
//         return res.status(500).json({ success: false, error: err.message });
//     }
// };

// export const getAvailability = async (req: Request, res: Response) => {
//     try {
//         const start = req.query.start as string;
//         const end = req.query.end as string;
//         const roomId = req.query.roomId as string | undefined;

//         if (!start || !end) {
//             return res.status(400).json({
//                 success: false,
//                 message: "start and end dates are required"
//             });
//         }

//         let query = supabase
//             .from("availability_dates")
//             .select("*")
//             .gte("date", start)
//             .lte("date", end)
//             .order("date", { ascending: true });

//         if (roomId) {
//             query = query.eq("room_id", roomId);
//         }

//         const { data, error } = await query;

//         if (error) throw error;

//         return res.json({ success: true, data });

//     } catch (err: any) {
//         console.error("GET AVAILABILITY ERROR:", err);
//         return res.status(500).json({ success: false, error: err.message });
//     }
// };

export const getAvailability = async (req: Request, res: Response) => {
    try {
        const start = req.query.start as string;
        const end = req.query.end as string;

        if (!start || !end) {
            return res.status(400).json({
                success: false,
                message: "start and end dates are required"
            });
        }

        const { data, error } = await supabase
            .from("availability_dates")
            .select("*")
            .gte("date", start)
            .lte("date", end)
            .order("date");

        if (error) throw error;

        const finalData = data.map((row) => {
            return {
                date: row.date,
                roomId: row.room_id,
                status: row.status_map ? row.status_map : row.status
            };
        });

        return res.json({ success: true, data: finalData });

    } catch (err: any) {
        return res.status(500).json({ success: false, error: err.message });
    }
};


// PATCH /api/availability/update
// export const updateAvailability = async (req: Request, res: Response) => {
//     try {
//         const { roomId, date, status, note } = req.body;

//         if (!roomId || !date) {
//             return res
//                 .status(400)
//                 .json({ success: false, message: "roomId & date required" });
//         }

//         const { data, error } = await supabase
//             .from("availability_dates")
//             .upsert(
//                 {
//                     room_id: roomId,
//                     date: date,
//                     status: status,
//                     updated_at: new Date().toISOString(),
//                 },
//                 { onConflict: "room_id,date" }
//             )
//             .select()
//             .single();

//         if (error) throw error;

//         return res.json({ success: true, data });
//     } catch (err: any) {
//         console.error("UPDATE AVAILABILITY ERROR:", err);
//         return res.status(500).json({ success: false, error: err.message });
//     }
// };
export const updateAvailability = async (req: Request, res: Response) => {
    try {
        const { roomId, date, status } = req.body;

        if (!roomId || !date) {
            return res.status(400).json({ success: false, message: "roomId & date required" });
        }

        const { data, error } = await supabase
            .from("availability_dates")
            .upsert(
                {
                    room_id: roomId,
                    date: date,
                    status_map: status,
                    updated_at: new Date().toISOString()
                },
                { onConflict: "room_id,date" }
            )
            .select()
            .single();

        if (error) throw error;

        return res.json({ success: true, data });

    } catch (err: any) {
        return res.status(500).json({ success: false, error: err.message });
    }
};



// POST /api/availability/block
export const blockDates = async (req: Request, res: Response) => {
    try {
        const { roomId, startDate, endDate, reason } = req.body;

        if (!roomId || !startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: "roomId, startDate, endDate required",
            });
        }

        const { data, error } = await supabase
            .from("maintenance_blocks")
            .insert({
                room_id: roomId,
                start_date: startDate,
                end_date: endDate,
                reason,
            })
            .select()
            .single();

        if (error) throw error;

        return res.json({ success: true, data });
    } catch (err: any) {
        console.error("MAINTENANCE BLOCK ERROR:", err);
        return res.status(500).json({ success: false, error: err.message });
    }
};
