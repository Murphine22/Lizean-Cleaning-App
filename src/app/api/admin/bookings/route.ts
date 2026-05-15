import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Booking from '@/models/Booking';
import { verifyToken } from '@/lib/auth';

async function checkAdmin(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.split(' ')[1];
  const decoded: any = verifyToken(token);
  if (!decoded || decoded.role !== 'admin') return null;
  return decoded;
}

export async function GET(req: Request) {
  try {
    const admin = await checkAdmin(req);
    if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    return NextResponse.json(bookings);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const admin = await checkAdmin(req);
    if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    const { bookingId, status } = await req.json();
    await dbConnect();
    const booking = await Booking.findByIdAndUpdate(bookingId, { status }, { new: true });

    return NextResponse.json(booking);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
