import express from "express";
import Setting from "../models/Setting.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  let settings = await Setting.findOne();

  if (!settings) {
    settings = await Setting.create({});
  }

  res.json(settings);
});

router.put("/", protect, async (req, res) => {
  let settings = await Setting.findOne();

  if (!settings) {
    settings = await Setting.create(req.body);
  } else {
    settings.set(req.body);
    await settings.save();
  }

  res.json(settings);
});

export default router;
