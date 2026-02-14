import mongoose from 'mongoose';

const uploadSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  url: { type: String, required: true },
  public_id: { type: String, required: true },
  balance: { type: Number, required: true },
  method: { type: String, required: true }, // Payment method
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'], // Optional: validation
    default: 'pending', // Default value
  },
  createdAt: { type: Date, default: Date.now },
});

const Upload = mongoose.models.Upload || mongoose.model('Upload', uploadSchema);

export default Upload;
