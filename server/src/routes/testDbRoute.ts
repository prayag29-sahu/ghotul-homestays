import express from "express";
import { supabase } from "../config/supabase";

const router = express.Router();

router.get("/test-db", async (req, res) => {
  const { data, error } = await supabase
    .from("test_table")
    .select("*");

  if (error) return res.status(500).json({ success: false, error });

  res.json({ success: true, data });
});

export default router;
