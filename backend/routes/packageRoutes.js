import express from "express";
import Package from "../models/Package.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


router.get("/public/active", async (req, res) => {
  try {
    const packages = await Package.find({ status: "Active" });
    res.json(packages);
  } catch (err) {
    console.error("Fetch public packages error:", err);
    res.status(500).json({ message: "Failed to fetch packages" });
  }
});

router.get("/", protect, async (req, res) => {
  try {
    const packages = await Package.find();
    res.json(packages);
  } catch (err) {
    console.error("Fetch packages error:", err);
    res.status(500).json({ message: "Failed to fetch packages" });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    console.log("PACKAGE BODY:", req.body);
    status:"Active"
    const pack = await Package.create(req.body);
    res.status(201).json(pack);
  } catch (err) {
    console.error("Add package error:", err);
    res.status(500).json({ message: "Failed to add package" });
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const updated = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error("Update package error:", err);
    res.status(500).json({ message: "Failed to update package" });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: "Package deleted" });
  } catch (err) {
    console.error("Delete package error:", err);
    res.status(500).json({ message: "Failed to delete package" });
  }
});

export default router;
