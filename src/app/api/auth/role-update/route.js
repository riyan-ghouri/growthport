import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // Adjust if needed
import User from "../../../../../models/User.js"; // Adjust if needed

export async function PATCH(req) {
  await connectDB();

  try {
    const { userId, role } = await req.json(); // Get userId and role from the request body

    if (!userId || !role) {
      return NextResponse.json({ message: "User ID and role are required" }, { status: 400 });
    }

    // Find user by ID
    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Validate role input
    const allowedRoles = ['admin', 'user'];
    if (!allowedRoles.includes(role)) {
      return NextResponse.json(
        { message: "Invalid role. Allowed roles are: admin, user" },
        { status: 400 }
      );
    }

    // Update the user's role
    user.role = role;

    await user.save();

    return NextResponse.json({
      message: "User role updated successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("User update error:", err);
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
