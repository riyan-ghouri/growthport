import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import {connectDB} from "../../../../../lib/db.js"; // adjust path as needed
import User from "../../../../../models/User.js"; // adjust path as needed

export async function GET(req) {
  await connectDB();

  console.log("Headers:", req.headers);
  const token =
    req.cookies.get("token")?.value || req.headers.get("Authorization")?.split(" ")[1];

  console.log("Token:", token);

  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const user = await User.findById(decoded.userId).select("-password");

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user }, { status: 200 });
} catch (error) {
  return NextResponse.json({ message: "Invalid token" }, { status: 401 });
}
 
}

