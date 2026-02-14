import { connectDB } from '../../../../../lib/db.js';
import Upload from '../../../../../models/Upload.js';
import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET;

export async function GET(req) {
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

    // Fetch uploads for this user sorted by createdAt descending
    const uploads = await Upload.find({ user: userId }).sort({ createdAt: -1 });

    return NextResponse.json({ uploads }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch uploads", details: error.message }, { status: 500 });
  }
}
