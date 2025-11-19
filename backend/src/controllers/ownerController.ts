import OwnerProfile from "../models/OwnerProfile.js";
import bcrypt from "bcrypt";

// GET PROFILE
export const getOwnerProfile = async (req: any, res: any) => {
    const profile = await OwnerProfile.findOne();
    return res.json({ success: true, data: profile });
};

// UPDATE PROFILE
export const updateOwnerProfile = async (req: any, res: any) => {
    const updated = await OwnerProfile.findOneAndUpdate({}, req.body, { new: true });
    return res.json({ success: true, data: updated });
};

// CHANGE PASSWORD
export const changePassword = async (req: any, res: any) => {
    const { oldPassword, newPassword } = req.body;
    const owner = await OwnerProfile.findOne();

    if (!owner) return res.json({ success: false, message: "No owner found" });

    const match = await bcrypt.compare(oldPassword, owner.password ?? "");

    if (!match) return res.json({ success: false, message: "Wrong old password" });

    owner.password = await bcrypt.hash(newPassword, 10);
    await owner.save();

    return res.json({ success: true });
};

// UPLOAD AVATAR
export const uploadAvatar = async (req: any, res: any) => {
    const url = `/uploads/${req.file.filename}`;

    const updated = await OwnerProfile.findOneAndUpdate({}, { avatar: url }, { new: true });

    return res.json({ success: true, url });
};
