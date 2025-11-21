import User from "../models/User.js";
import bcrypt from "bcrypt";

export const getSecuritySettings = async (req: any, res: any) => {
    const { userId } = req.query;
    const user = await User.findById(userId);
    res.json({
        success: true,
        data: { twoFactor: user?.twoFactor || false }
    });
};

export const updateTwoFactor = async (req: any, res: any) => {
    const { userId } = req.query;
    const { twoFactor } = req.body;

    await User.findByIdAndUpdate(userId, { twoFactor });
    res.json({ success: true });
};

export const updatePassword = async (req:any, res:any) => {
    const { userId } = req.query;
    const { oldPass, newPass } = req.body;

    const user = await User.findById(userId);

    if (!user) {
        return res.json({ success: false, message: "User not found" });
    }

    if (!user.passwordHash) {
        return res.json({
            success: false,
            message: "This account does not have a password. (OTP login only)",
        });
    }

    const isMatch = await bcrypt.compare(oldPass, user.passwordHash || "");
    if (!isMatch) {
        return res.json({ success: false, message: "Wrong password" });
    }

    const newHash = await bcrypt.hash(newPass, 10);

    user.passwordHash = newHash;
    await user.save();

    res.json({ success: true });
};


export const logoutAllDevices = async (req: any, res: any) => {
    const { userId } = req.query;
    await User.findByIdAndUpdate(userId, { refreshTokenHash: "" });
    res.json({ success: true });
};

export const deleteAccount = async (req: any, res: any) => {
    const { userId } = req.query;
    await User.findByIdAndDelete(userId);
    res.json({ success: true });
};
