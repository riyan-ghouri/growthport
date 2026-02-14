import { connectDB } from '../../../../../../lib/db.js';
import Upload from '../../../../../../models/Upload.js';
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export async function PATCH(req, context) {
  try {
    await connectDB();

    const { params } = await context;
    const uploadId = params.id;

    if (!uploadId) {
      return NextResponse.json({ error: 'Upload ID is required' }, { status: 400 });
    }

    const body = await req.json();
    const { status } = body;

    if (!status || !['pending', 'approved', 'rejected'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status value' }, { status: 400 });
    }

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

    const updated = await Upload.findByIdAndUpdate(
      uploadId,
      { status },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Upload not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Status updated successfully", upload: updated });

  } catch (error) {
    return NextResponse.json({ error: "Failed to update status", details: error.message }, { status: 500 });
  }
}
