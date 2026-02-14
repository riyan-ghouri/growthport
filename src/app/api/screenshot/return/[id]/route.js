import { connectDB } from '../../../../../../lib/db.js';
import Upload from '../../../../../../models/Upload.js';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export async function GET(req, { params }) {
  try {
    await connectDB();

    const uploadId = params.id;
    if (!uploadId) {
      return NextResponse.json({ error: 'Upload ID is required' }, { status: 400 });
    }

    // Optional: check auth token before fetching
    const cookieToken = req.cookies.get("token")?.value;
    const authHeader = req.headers.get("Authorization");
    let token = cookieToken || (authHeader?.startsWith("Bearer ") && authHeader.split(" ")[1]);

    if (!token) {
      return NextResponse.json({ error: "Authorization token missing" }, { status: 401 });
    }

    try {
      jwt.verify(token, JWT_SECRET);
    } catch {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const upload = await Upload.findById(uploadId);
    if (!upload) {
      return NextResponse.json({ error: "Upload not found" }, { status: 404 });
    }

    return NextResponse.json({ upload }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch upload", details: error.message }, { status: 500 });
  }
}
