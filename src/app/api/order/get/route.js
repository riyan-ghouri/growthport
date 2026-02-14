import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // Adjust path as needed
import Order from "../../../../../models/Order.js"; // Adjust path as needed

export async function GET(req) {
  // Connect to the database
  await connectDB();

  try {
    // Fetch all orders from the database
    const orders = await Order.find().lean(); // Return plain JavaScript objects for better performance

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
