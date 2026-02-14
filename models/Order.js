import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  service: {
    type: String,
    trim: true,
    required: true,
  },
  link: {
    type: String,
    required: true,
    trim: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  start: {
    type: Number,
    default: 0,
  },
  remaining: {
    type: Number,
  },
  status: {
    type: String,
    enum: ["pending", "processing", "completed", "cancelled", "failed"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Pre-save hook to set `remaining` to `quantity` if not already set
orderSchema.pre("save", function (next) {
  if (this.isNew && this.remaining === undefined) {
    this.remaining = this.quantity;
  }
  next();
});

export default mongoose.models.Order || mongoose.model("Order", orderSchema);
