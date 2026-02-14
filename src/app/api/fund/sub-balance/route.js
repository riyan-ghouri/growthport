import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "../../../../../lib/db.js"; // adjust path as needed
import User from "../../../../../models/User.js"; // adjust path as needed

export async function POST(req) {
  await connectDB();

  const token =
    req.cookies.get("token")?.value || req.headers.get("Authorization")?.split(" ")[1];

  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const { amount } = await req.json();

    if (typeof amount !== "number") {
      return NextResponse.json({ message: "Invalid amount" }, { status: 400 });
    }

    // Check if the user has enough balance
    if (user.balance <= 0 || user.balance < amount) {
      return NextResponse.json(
        { message: "You have insufficient balance" },
        { status: 400 }
      );
    }

    // Deduct the amount from the user's balance
    user.balance -= amount;
    await user.save();

    return NextResponse.json({
      message: "Balance updated successfully",
      balance: user.balance,
    });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
