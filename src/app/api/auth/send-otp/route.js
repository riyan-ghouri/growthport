import nodemailer from "nodemailer";
import { connectDB } from "../../../../../lib/db.js"; // adjust path if needed
import Otp from "../../../../../models/Otp.js"; // adjust path if needed

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) {
      return new Response(JSON.stringify({ error: "Email is required" }), {
        status: 400,
      });
    }

    await connectDB();

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save to DB
    await Otp.create({ email, otp });

    // Create reusable transporter
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Growth Port" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Code",
      html: `
        <div style="
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          color: #0d9488; 
          padding: 30px; 
          background: linear-gradient(135deg, #d9f7f3 0%, #f0fdfa 100%);
          border-radius: 12px; 
          box-shadow: 0 4px 12px rgba(13, 148, 136, 0.15);
          max-width: 400px; 
          margin: auto;
          text-align: center;
        ">
          <h2 style="color: #115e59; font-weight: 700; font-size: 28px;">
            Your OTP Code
          </h2>
          <p style="font-size: 18px; color: #0f766e;">
            Use the code below to verify your email address:
          </p>
          <div style="
            font-size: 36px; 
            font-weight: 800; 
            letter-spacing: 6px; 
            color: #065f46; 
            background: #a7f3d0; 
            border-radius: 8px; 
            padding: 15px 0;
            box-shadow: 0 2px 8px rgba(6, 95, 70, 0.2);
            user-select: all;
          ">
            ${otp}
          </div>
          <p style="font-size: 14px; color: #115e59;">
            This code will expire in <strong>2 minutes</strong>.
          </p>
          <hr style="border-top: 1px solid #81e6d9;" />
          <p style="font-size: 12px; color: #0f766e; font-style: italic;">
            If you did not request this code, please ignore this email.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ message: "OTP sent successfully", otp}), {
      status: 200,
    });
  } catch (error) {
    console.error("OTP Error:", error);
    return new Response(JSON.stringify({ error: "Failed to send OTP" }), {
      status: 500,
    });
  }
}
