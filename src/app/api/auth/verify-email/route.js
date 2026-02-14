import { connectDB } from "../../../../../lib/db.js"; // adjust path as needed
import User from "../../../../../models/User.js"; // your User model path

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) {
      return new Response(
        JSON.stringify({ error: "Email is required" }),
        { status: 400 }
      );
    }

    await connectDB();

    // Find user by email and update isVerified to true
    const user = await User.findOneAndUpdate(
      { email },
      { varified: true },
      { new: true }
    );

    if (!user) {
      return new Response(
        JSON.stringify({ error: "User not found" }),
        { status: 404 }
      );
    }

    return new Response(
      JSON.stringify({ message: "User verified successfully", user }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Verify Email Error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to verify email" }),
      { status: 500 }
    );
  }
}
