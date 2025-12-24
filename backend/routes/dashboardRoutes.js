import express from "express";
import Test from "../models/Test.js";
import Package from "../models/Package.js";
import HomeCollection from "../models/HomeCollection.js";
import Contact from "../models/Contact.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    const totalTests = await Test.countDocuments();
    const totalPackages = await Package.countDocuments();
    const homeCollections = await HomeCollection.countDocuments();
    const contactEnquiries = await Contact.countDocuments();

    res.json({
      totalTests,
      totalPackages,
      homeCollections,
      contactEnquiries,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Dashboard data fetch failed" });
  }
});

export default router;
