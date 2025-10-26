import { Request, Response } from "express";
import Room from "../models/Room.js";

export const getAllRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch rooms", error: err });
  }
};
