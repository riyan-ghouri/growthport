import { connectDB } from '../../../../../lib/db.js';
import Upload from '../../../../../models/Upload.js';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();

    // Fetch all uploads sorted by createdAt descending
    const uploads = await Upload.find({}).populate('user').sort({ createdAt: -1 });

    return NextResponse.json({ uploads }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch uploads", details: error.message }, { status: 500 });
  }
}
