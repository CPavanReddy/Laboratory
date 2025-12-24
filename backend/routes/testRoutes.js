import express from "express";
import Test from "../models/Test.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/public/active", async (req, res) => {
  try {
    const tests = await Test.find({ status: "Active" }).populate("category");
    res.status(200).json(tests);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tests" });
  }
});
router.get("/", protect, async (req, res) => {
  const tests = await Test.find().populate("category");
  res.json(tests);
});

router.post("/", protect, async (req, res) => {
  const test = await Test.create(req.body);
  res.status(201).json(test);
});

router.put("/:id", protect, async (req, res) => {
  const updated = await Test.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

router.delete("/:id", protect, async (req, res) => {
  await Test.findByIdAndDelete(req.params.id);
  res.json({ message: "Test deleted" });
});

export default router;
