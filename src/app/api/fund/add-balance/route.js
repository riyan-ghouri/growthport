import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "../../../../../lib/db";
import User from "../../../../../models/User";

export async function POST(req) {
  await connectDB();

  try {
    const token =
      req.cookies.get("token")?.value || req.headers.get("Authorization")?.split(" ")[1];

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const body = await req.json();
    const { userId, balance } = body;

    if (!userId || typeof balance !== "number") {
      return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
    }

    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return NextResponse.json({ message: "Target user not found" }, { status: 404 });
    }

    targetUser.balance += balance;
    await targetUser.save();

    return NextResponse.json({
      message: "Balance updated successfully",
      balance: targetUser.balance,
    });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
