import Ticket from "../models/ticket.js";

export const createTicket = async (req:any, res:any) => {
  try {
    const ticket = await Ticket.create(req.body);
    res.json({ success: true, data: ticket });
  } catch (e) {
    res.status(500).json({ success: false });
  }
};
