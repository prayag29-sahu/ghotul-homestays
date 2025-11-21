import Review from "../models/review.js";

export const getUserReviews = async (req:any, res:any) => {
  try {
    const { userId } = req.query;

    const reviews = await Review.find({ userId }).sort({ createdAt: -1 });

    res.json({ success: true, data: reviews });
  } catch (error) {
    console.error("Review Error:", error);
    res.status(500).json({ success: false });
  }
};

export const createReview = async (req:any, res:any) => {
  try {
    const review = await Review.create(req.body);
    res.json({ success: true, data: review });
  } catch (e) {
    res.status(500).json({ success: false });
  }
};

export const updateReview = async (req:any, res:any) => {
  try {
    const updated = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: updated });
  } catch (e) {
    res.status(500).json({ success: false });
  }
};

export const deleteReview = async (req:any, res:any) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false });
  }
};
