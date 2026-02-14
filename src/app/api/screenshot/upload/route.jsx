import { v2 as cloudinary } from 'cloudinary';
import jwt from 'jsonwebtoken';
import { connectDB } from '../../../../../lib/db.js';
import Upload from '../../../../../models/Upload.js';
import { NextResponse } from 'next/server';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const JWT_SECRET = process.env.JWT_SECRET;

export async function POST(req) {
  try {
    await connectDB();

    const cookieToken = req.cookies.get("token")?.value;
    const authHeader = req.headers.get("Authorization");

    let token = cookieToken;

    if (!token && authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!token) {
      return NextResponse.json({ error: "Authorization token missing" }, { status: 401 });
    }

    let userId;
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      userId = decoded.id || decoded.userId;
      if (!userId) throw new Error("User ID not found in token");
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("image");
    const balanceStr = formData.get("balance");
    const method = formData.get("method"); // 👈 Get method

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Image size should be less than 10MB" }, { status: 413 });
    }

    if (!method) {
      return NextResponse.json({ error: "Payment method is required" }, { status: 400 });
    }

    const balance = parseFloat(balanceStr);
    if (isNaN(balance) || balance < 0) {
      return NextResponse.json({ error: "Invalid balance amount" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream({ folder: "uploads" }, (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }).end(buffer);
    });

    const newUpload = new Upload({
      user: userId,
      url: result.secure_url,
      public_id: result.public_id,
      balance,
      method, // 👈 Save method
      createdAt: new Date(),
    });

    await newUpload.save();

    return NextResponse.json({
      url: result.secure_url,
      public_id: result.public_id,
      dbId: newUpload._id,
      balance: newUpload.balance,
      method: newUpload.method,
    });

  } catch (error) {
    return NextResponse.json({ error: "Upload failed", details: error.message }, { status: 500 });
  }
}
