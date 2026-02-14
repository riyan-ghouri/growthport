import { NextResponse } from 'next/server';
import { connectDB } from '../../../../../lib/db.js'; // adjust path as needed
import Newsletter from '../../../../../models/Email.js'; // adjust path as needed

export async function POST(req) {
  await connectDB();

  try {
    const { email } = await req.json();

    if (!email || !email.match(/.+@.+\..+/)) {
      return NextResponse.json({ message: 'Invalid email address' }, { status: 400 });
    }

    // Check if email already subscribed
    const existing = await Newsletter.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return NextResponse.json({ message: 'Email already subscribed' }, { status: 409 });
    }

    const subscription = new Newsletter({ email });
    await subscription.save();

    return NextResponse.json({ message: 'Subscribed successfully' }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
