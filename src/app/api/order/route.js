import { NextResponse } from "next/server";
import Order from "../../../../models/Order.js";
import { connectDB } from "../../../../lib/db.js";
import jwt from "jsonwebtoken";
import User from "../../../../models/User.js"; // Adjust path as needed

export async function POST(req) {
  await connectDB();

  // Get the token from cookies or Authorization header
  const token =
    req.cookies.token || // Ensure token is being correctly extracted from cookies
    req.headers.get("Authorization")?.split(" ")[1]; // Authorization Bearer Token

  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    // Verify token and decode
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the user from decoded token data
    const user = await User.findById(decoded.userId);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Parse incoming request body
    const { service, id, link, quantity, totalPrice } = await req.json();

    // Validate the incoming data
    if (!service || !link || !id || !quantity || !totalPrice) {
      return NextResponse.json(
        {
          message:
            "All fields are required: service, id, link, quantity, totalPrice",
        },
        { status: 400 }
      );
    }

    // Create a new order
    const newOrder = new Order({
      id, // Use the provided ID for the order
      user: user._id, // Store only user ID in the order (referencing the user)
      service,
      link,
      quantity,
      totalPrice,
      remaining: quantity, // Set remaining quantity to quantity by default
    });

    // Save the order in the database
    await newOrder.save();

    return NextResponse.json(
      {
        message: "Order created successfully",
        order: newOrder,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { message: "Error creating order", error: error.message },
      { status: 500 }
    );
  }
}
