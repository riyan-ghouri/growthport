import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // Adjust path as needed
import Order from "../../../../../models/Order.js"; // Adjust path as needed

export async function GET(req, { params }) {
  const { orderId } = params;  // Extract orderId from the URL params

  // Connect to the database
  await connectDB();

  try {
    // Fetch the specific order from the database using the orderId
    const order = await Order.findById(orderId).lean(); // Use lean() for better performance

    if (!order) {
      return NextResponse.json(
        { message: "Order not found" },
        { status: 404 }
      );
    }

    // Return the order details if found
    return NextResponse.json({
      message: "Order fetched successfully",
      order,
    }, { status: 200 });
  } catch (error) {
    console.error("Error fetching order:", error);
    return NextResponse.json(
      { message: "Error fetching order", error: error.message },
      { status: 500 }
    );
  }
}
