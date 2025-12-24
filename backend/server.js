import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

import adminAuthRoutes from "./routes/adminAuthRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import packageRoutes from "./routes/packageRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import homeCollectionRoutes from "./routes/homeCollectionRoutes.js";
import adminSettingsRoutes from "./routes/adminSettingsRoutes.js";


dotenv.config();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/admin/auth", adminAuthRoutes);

app.use("/api/admin/dashboard", dashboardRoutes);

app.use("/api/admin/tests", testRoutes);
app.use("/api/admin/tests", testRoutes);
app.use("/api/admin/packages", packageRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/admin/categories", categoryRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/admin/contacts", contactRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/home-collections", homeCollectionRoutes);
app.use("/api/admin/home-collection", homeCollectionRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Parth Laboratory Backend Running Successfully");
});

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed:", err.message);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
