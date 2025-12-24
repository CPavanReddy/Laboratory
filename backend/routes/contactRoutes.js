import express from "express";
import Contact from "../models/Contact.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (err) {
    console.error("Contact error:", err);
    res.status(400).json({ message: "Failed to submit enquiry" });
  }
});

router.get("/", protect, async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
});

router.put("/:id", protect, async (req, res) => {
  await Contact.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Status updated" });
});

export default router;
