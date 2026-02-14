import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js";
import User from "../../../../../models/User.js";

export async function PATCH(req) {
  await connectDB();

  try {
    const { userId, blocked } = await req.json();

    if (typeof userId !== "string" || typeof blocked !== "boolean") {
      return NextResponse.json(
        { message: "userId (string) and blocked (boolean) are required." },
        { status: 400 }
      );
    }

    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    user.blocked = blocked;
    await user.save();

    return NextResponse.json({
      message: `User ${blocked ? "false" : "true"} successfully.`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        blocked: user.blocked,
        varified: user.varified,
      },
    });
  } catch (err) {
    console.error("Block user error:", err);
    return NextResponse.json({ message: "Internal server error." }, { status: 500 });
  }
}
