import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Booking from '@/models/Booking';
import Payment from '@/models/Payment';
import { verifyToken } from '@/lib/auth';
import axios from 'axios';

export async function POST(req: Request) {
  try {
    const { reference, bookingId } = await req.json();

    if (!reference || !bookingId) {
      return NextResponse.json({ message: 'Missing parameters' }, { status: 400 });
    }

    // Verify with Paystack
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const { data } = response.data;

    if (data.status === 'success') {
      await dbConnect();

      // Update Booking
      const booking = await Booking.findByIdAndUpdate(
        bookingId,
        { 
          paymentStatus: 'paid', 
          status: 'confirmed',
          paymentReference: reference 
        },
        { new: true }
      );

      // Create Payment Record
      await Payment.create({
        booking: bookingId,
        user: booking?.user,
        amount: data.amount / 100, // Paystack returns amount in kobo
        reference: reference,
        status: 'success',
        channel: data.channel,
        currency: data.currency,
        metadata: data.metadata
      });

      return NextResponse.json({ message: 'Payment verified', booking });
    } else {
      return NextResponse.json({ message: 'Payment verification failed' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Paystack verification error:', error.response?.data || error.message);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
