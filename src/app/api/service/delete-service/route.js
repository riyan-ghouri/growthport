import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // adjust as needed
import Service from "../../../../../models/Service.js"; // adjust as needed

export async function DELETE(req) {
  await connectDB();

  try {
    const { _id } = await req.json();

    if (!_id) {
      return NextResponse.json({ message: "Service ID (_id) is required" }, { status: 400 });
    }

    const deletedService = await Service.findByIdAndDelete(_id);

    if (!deletedService) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Service deleted successfully", service: deletedService }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ message: "Error deleting service", error: err.message }, { status: 500 });
  }
}
