import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // Adjust path as needed
import Order from "../../../../../models/Order.js"; // Adjust path as needed
import jwt from "jsonwebtoken"; // For decoding the token
import User from "../../../../../models/User.js"; // Adjust path as needed

export async function GET(req) {
  await connectDB(); // Connect to the database

  const token =
    req.cookies.token || req.headers.get("Authorization")?.split(" ")[1]; // Get token from cookies or Authorization header

  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    // Decode the token to get user data
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user by decoded userId from the token
    const user = await User.findById(decoded.userId);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Fetch orders for the user
    const orders = await Order.find({ user: user._id }).lean(); // Find all orders related to the user

    // Return the orders
    return NextResponse.json({
      message: "Orders fetched successfully",
      orders,
    }, { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { message: "Error fetching orders", error: error.message },
      { status: 500 }
    );
  }
}
