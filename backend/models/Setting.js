import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    labName: { type: String, default: "Parth Laboratory" },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    address: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Setting", settingSchema);
