import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Booking from '@/models/Booking';
import { verifyToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const decoded: any = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const { 
      servicePackage, 
      location, 
      address, 
      basePrice, 
      totalPrice, 
      scheduledDate 
    } = await req.json();

    await dbConnect();

    const booking = await Booking.create({
      user: decoded.id,
      servicePackage,
      frequency: servicePackage, // Using package as frequency for now
      location,
      address,
      basePrice,
      totalPrice,
      scheduledDate: new Date(scheduledDate),
      status: 'pending',
      paymentStatus: 'pending'
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Server error' }, { status: 500 });
  }
}
