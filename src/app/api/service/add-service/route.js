import { NextResponse } from "next/server";
import { connectDB } from "../../../../../lib/db.js"; // adjust the path if necessary
import Service from "../../../../../models/Service.js"; // adjust the path if necessary

export async function POST(req) {
  await connectDB();

  try {
    const body = await req.json();
    const { name, item, category, rate, min, max, description, status } = body;

    // Basic validation
    if (!name || !item || !category || rate == null || min == null || max == null) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const newService = new Service({
      item,
      name,
      category,
      rate,
      min,
      max,
      description: description || "",
      status: status || "active",
    });

    const savedService = await newService.save();

    return NextResponse.json({ service: savedService }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: "Error creating service", error: err.message }, { status: 500 });
  }
}
