// models/Otp.js
import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  otp: {
    type: String, // or Number if you generate numeric OTPs
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 120, // 120 seconds
  },
});

export default mongoose.models.Otp || mongoose.model("Otp", otpSchema);
//     JSON.stringify({ message: "OTP sent successfully" }),
//       { status: 200 }