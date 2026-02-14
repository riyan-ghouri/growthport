import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    item: {
      type: String,
      required: true,
      unique: true, // optional if you want it unique
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
    },
    rate: {
      type: Number, // price per 1000 units
      required: true,
    },
    min: {
      type: Number,
      required: true,
    },
    max: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

export default mongoose.models.Service ||
  mongoose.model("Service", serviceSchema);
