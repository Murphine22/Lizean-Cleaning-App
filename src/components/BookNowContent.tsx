'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import { BASE_PRICES, PREMIUM_LOCATIONS, calculatePrice } from '@/utils/pricing';
import { Check, Info, Loader2 } from 'lucide-react';
import { usePaystackPayment } from 'react-paystack';

export default function BookNowContent() {
  const { user, token } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    package: 'once-weekly',
    location: '',
    address: '',
    date: '',
  });

  const [price, setPrice] = useState(BASE_PRICES['once-weekly']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const base = BASE_PRICES[formData.package as keyof typeof BASE_PRICES];
    const total = calculatePrice(base, formData.location);
    setPrice(total);
  }, [formData.package, formData.location]);

  const config = {
    reference: (new Date()).getTime().toString(),
    email: user?.email || '',
    amount: price * 100, // Amount in kobo
    publicKey: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || '',
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = async (reference: any, bookingId: string) => {
    try {
      const res = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference: reference.reference, bookingId }),
      });
      if (res.ok) {
        alert('Payment successful! Your booking is confirmed.');
        router.push('/');
      }
    } catch (err) {
      console.error('Verification error:', err);
      alert('Payment successful but verification failed. Please contact support.');
    }
  };

  const onClose = () => {
    setIsSubmitting(false);
    alert('Payment cancelled.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !token) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          servicePackage: formData.package,
          location: formData.location,
          address: formData.address,
          basePrice: BASE_PRICES[formData.package as keyof typeof BASE_PRICES],
          totalPrice: price,
          scheduledDate: formData.date
        }),
      });

      const booking = await res.json();
      if (!res.ok) throw new Error(booking.message);

      initializePayment({
        onSuccess: (ref) => onSuccess(ref, booking._id),
        onClose: onClose
      });

    } catch (err: any) {
      alert(err.message || 'Something went wrong');
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 p-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Book Your Cleaning</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">Select your preferences and we'll handle the rest.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Service Frequency</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(BASE_PRICES).map(([key, val]) => (
                    <button
                      key={key}
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => setFormData({ ...formData, package: key })}
                      className={`p-4 text-left border rounded-xl transition-all ${
                        formData.package === key 
                          ? 'border-[#D4AF37] bg-[#D4AF37]/5 ring-1 ring-[#D4AF37]' 
                          : 'border-gray-200 dark:border-slate-800 hover:border-[#D4AF37]/50'
                      }`}
                    >
                      <div className="font-semibold capitalize text-gray-900 dark:text-white">{key.replace('-', ' ')}</div>
                      <div className="text-sm text-gray-500">Starting from ₦{val.toLocaleString()}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Location</label>
                <select
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                >
                  <option value="">Select Location</option>
                  {PREMIUM_LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                  <option value="Garki">Garki</option>
                  <option value="Jabi">Jabi</option>
                  <option value="Lugbe">Lugbe</option>
                  <option value="Utako">Utako</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Address</label>
                <textarea
                  required
                  disabled={isSubmitting}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none"
                  placeholder="Street name, house number, apartment number"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Preferred Start Date</label>
                <input
                  type="date"
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-[#D4AF37] hover:bg-[#B8860B] text-white py-6 rounded-xl text-lg flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Proceed to Payment'
                )}
              </Button>
            </form>
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="bg-gray-900 dark:bg-black text-white rounded-2xl p-8 shadow-xl">
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <Info className="h-5 w-5 mr-2 text-[#D4AF37]" />
                Booking Summary
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-gray-400">
                  <span>Service Package</span>
                  <span className="text-white capitalize font-medium">{formData.package.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between items-center text-gray-400">
                  <span>Price</span>
                  <span className="text-white font-medium">₦{price.toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-800 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total Price</span>
                    <span className="text-3xl font-bold text-[#D4AF37]">₦{price.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-4 space-y-3">
                <div className="flex items-center text-sm text-gray-300">
                  <Check className="h-4 w-4 mr-2 text-[#D4AF37]" />
                  Professional cleaning team
                </div>
                <div className="flex items-center text-sm text-gray-300">
                  <Check className="h-4 w-4 mr-2 text-[#D4AF37]" />
                  Premium cleaning supplies included
                </div>
                <div className="flex items-center text-sm text-gray-300">
                  <Check className="h-4 w-4 mr-2 text-[#D4AF37]" />
                  Secure online payment
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
