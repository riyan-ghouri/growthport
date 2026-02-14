import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { connectDB } from "../../../../../lib/db.js"; // Adjust if needed
import User from "../../../../../models/User.js"; // Adjust if needed

export async function PATCH(req) {
  await connectDB();

  try {
    // Get token from cookies or Authorization header
    const token =
      req.cookies.get("token")?.value ||
      req.headers.get("Authorization")?.split(" ")[1];

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Decode token and find user
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId || decoded.id);

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const { currency, name, password } = await req.json();

    const allowedCurrencies = ['PKR', 'USD'];
    if (currency && !allowedCurrencies.includes(currency)) {
      return NextResponse.json(
        { message: "Invalid currency. Allowed: PKR, USD" },
        { status: 400 }
      );
    }

    if (name && (typeof name !== "string" || name.trim().length < 4)) {
      return NextResponse.json(
        { message: "Invalid name. Name must be at least 4 characters." },
        { status: 400 }
      );
    }

    if (password && (typeof password !== "string" || password.length < 6)) {
      return NextResponse.json(
        { message: "Invalid password. Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    // Update fields if provided
    if (currency) user.currency = currency;
    if (name) user.name = name.trim();

    if (password) {
      // Hash new password before saving
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    return NextResponse.json({
      message: "User updated successfully",
      user: {
        name: user.name,
        currency: user.currency,
      },
    });
  } catch (err) {
    console.error("User update error:", err);
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
