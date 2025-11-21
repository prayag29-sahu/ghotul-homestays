import User from "../models/EmailVerification.js";

export const getUserProfile = async (req:any, res:any) => {
  try {
    const { userId } = req.query;
    const user = await User.findById(userId).select("-passwordHash -refreshTokenHash");
    res.json({ success: true, data: user });
  } catch (e) {
    res.status(500).json({ success: false });
  }
};

export const updateUserProfile = async (req:any, res:any) => {
  try {
    const { userId } = req.query;
    const updated = await User.findByIdAndUpdate(userId, req.body, { new: true });
    res.json({ success: true, data: updated });
  } catch (e) {
    res.status(500).json({ success: false });
  }
};
