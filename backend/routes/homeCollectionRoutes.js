import express from "express";
import HomeCollection from "../models/HomeCollection.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const data = await HomeCollection.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    console.error("Home collection error:", error);
    res.status(500).json({ message: "Failed to submit home collection request" });
  }
});

router.get("/", protect, async (req, res) => {
  const data = await HomeCollection.find().sort({ createdAt: -1 });
  res.json(data);
});

router.put("/:id", protect, async (req, res) => {
  await HomeCollection.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated" });
});

export default router;
