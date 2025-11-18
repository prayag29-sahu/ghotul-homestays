import { Request, Response } from "express";
import RoomDetails from "../models/RoomDetails.js";

// GET All Room Details
export const getAllRoomDetails = async (req: Request, res: Response) => {
  try {
    const data = await RoomDetails.find();
    res.json({ success: true, data });
  } catch (err) {
    console.error("RoomDetails Fetch Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET Single Room Details
export const getRoomDetails = async (req: Request, res: Response) => {
  try {
    const data = await RoomDetails.findOne({ roomId: req.params.roomId });

    if (!data)
      return res.status(404).json({ success: false, message: "Room not found" });

    res.json({ success: true, data });
  } catch (err) {
    console.error("Fetch Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// CREATE Room Details
export const createRoomDetails = async (req: Request, res: Response) => {
  try {
    const newRoom = new RoomDetails(req.body);
    const saved = await newRoom.save();

    res.json({ success: true, data: saved });
  } catch (err) {
    console.error("Create Error:", err);
    res.status(500).json({ success: false, message: "DB error" });
  }
};

// UPDATE Room Details
export const updateRoomDetails = async (req: Request, res: Response) => {
  try {
    const updated = await RoomDetails.findOneAndUpdate(
      { roomId: req.params.roomId },
      req.body,
      { new: true }
    );

    if (!updated)
      return res
        .status(404)
        .json({ success: false, message: "Room details not found" });

    res.json({ success: true, data: updated });
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ success: false, message: "DB error" });
  }
};

// DELETE Room Details
export const deleteRoomDetails = async (req: Request, res: Response) => {
  try {
    const deleted = await RoomDetails.findOneAndDelete({
      roomId: req.params.roomId,
    });

    if (!deleted)
      return res
        .status(404)
        .json({ success: false, message: "Room not found" });

    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
