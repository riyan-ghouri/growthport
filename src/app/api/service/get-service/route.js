import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // Adjust the path as needed
import Service from "../../../../../models/Service.js"; // Adjust the path as needed

// GET: Fetch all services
export async function GET() {
  await connectDB();

  try {
    const services = await Service.find({}, "item name category rate min max description status createdAt updatedAt");
    return NextResponse.json({ services }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ message: "Error fetching services", error: err.message }, { status: 500 });
  }
}


