import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // adjust path if needed
import User from "../../../../../models/User.js"; // adjust path if needed

export async function GET() {
  await connectDB();

  try {
    // Get all users and return name, email, and balance
    const users = await User.find({}, "name email balance");

    return NextResponse.json({ users }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ message: "Error fetching balances", error: err.message }, { status: 500 });
  }
}
