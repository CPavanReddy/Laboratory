import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    testsIncluded: {
      type: [String],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    bestFor: {
      type: String,
    },
     status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    }
  },
  { timestamps: true }
);

export default mongoose.model("Package", packageSchema);
