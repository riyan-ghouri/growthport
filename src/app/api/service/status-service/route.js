import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // adjust path
import Service from "../../../../../models/Service.js"; // adjust path

export async function PATCH(req) {
  await connectDB();

  try {
    const { _id, status } = await req.json();

    if (!_id || !status) {
      return NextResponse.json({ message: "Both _id and status are required" }, { status: 400 });
    }

    if (!["active", "inactive"].includes(status)) {
      return NextResponse.json({ message: "Status must be 'active' or 'inactive'" }, { status: 400 });
    }

    const updatedService = await Service.findByIdAndUpdate(
      _id,
      { status },
      { new: true }
    );

    if (!updatedService) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Service status updated", service: updatedService }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ message: "Error updating service status", error: err.message }, { status: 500 });
  }
}
