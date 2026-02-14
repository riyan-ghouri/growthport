import { connectDB } from "../../../../../lib/db.js"; // adjust path if needed
import User from "../../../../../models/User.js"

export async function GET() {
  try {
    await connectDB();

    const users = await User.find().sort({ createdAt: -1 }); // Latest users first

    return new Response(JSON.stringify({ users }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch users" }), {
      status: 500,
    });
  }
}
