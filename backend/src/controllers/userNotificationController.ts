import Notification from "../models/notification.js";

export const getUserNotifications = async (req:any, res:any) => {
    try {
        const { userId } = req.query;

        const noti = await Notification.find({ userId }).sort({ createdAt: -1 });

        res.json({ success: true, data: noti });
    } catch (e) {
        res.status(500).json({ success: false });
    }
};

export const markNotificationRead = async (req:any, res:any) => {
    try {
        const { id } = req.params;

        await Notification.findByIdAndUpdate(id, { read: true });

        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ success: false });
    }
};

export const createNotification = async (req:any, res:any) => {
    try {
        const created = await Notification.create(req.body);
        res.json({ success: true, data: created });
    } catch (e) {
        res.status(500).json({ success: false });
    }
};
