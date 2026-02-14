import { connectDB } from "../../../../../lib/db.js"; // adjust path if needed
import Otp from "../../../../../models/Otp.js"; // adjust path if needed

export async function GET() {
  try {
    await connectDB();

    const otps = await Otp.find().sort({ createdAt: -1 }); // Latest OTPs first

    return new Response(JSON.stringify({ otps }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error fetching OTPs:", error);
    return new Response(JSON.stringify({ error: "Failed to fetch OTPs" }), {
      status: 500,
    });
  }
}
