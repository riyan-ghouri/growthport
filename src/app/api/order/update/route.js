import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // Adjust path as needed
import Order from "../../../../../models/Order.js"; // Adjust path as needed

export async function PUT(req) {
  // Connect to the database
  await connectDB();

  try {
    // Parse the incoming request body
    const { status, id, start, remaining } = await req.json();

    // Prepare the update object, only including fields that are present
    const updateFields = {};

    if (status) {
      const validStatuses = ["pending", "processing", "completed", "cancelled"];
      if (!validStatuses.includes(status)) {
        return NextResponse.json(
          { message: "Invalid status. Allowed values: pending, processing, completed, cancelled." },
          { status: 400 }
        );
      }
      updateFields.status = status;
    }

    if (start !== undefined) {  // Allow start to be 0 or any valid number
      updateFields.start = start;
    }

    if (remaining !== undefined) {  // Allow remaining to be 0 or any valid number
      updateFields.remaining = remaining;
    }

    // Ensure at least one field is provided to update
    if (Object.keys(updateFields).length === 0) {
      return NextResponse.json(
        { message: "No fields to update" },
        { status: 400 }
      );
    }

    // Find the order by ID and update the provided fields
    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { $set: updateFields }, // Use $set to update only the fields passed in the request
      { new: true } // Return the updated document
    );

    // Check if the order was found and updated
    if (!updatedOrder) {
      return NextResponse.json(
        { message: "Order not found" },
        { status: 404 }
      );
    }

    // Return the updated order details
    return NextResponse.json(
      {
        message: "Order updated successfully",
        order: updatedOrder,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json(
      { message: "Error updating order", error: error.message },
      { status: 500 }
    );
  }
}
