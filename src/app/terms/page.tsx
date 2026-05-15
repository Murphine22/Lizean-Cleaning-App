import Navbar from '@/components/Navbar';

export default function TermsPage() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Terms and Conditions</h1>
        
        <div className="space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p>By accessing and using Lizean Cleaning Services, you agree to be bound by these Terms and Conditions. Our services are designed for premium residential and commercial spaces in Abuja.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Service Provision</h2>
            <p>Lizean provides professional cleaning services. While we take utmost care, clients are responsible for securing jewelry, cash, and high-value small items. We are fully insured for major damages caused by negligence.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Booking and Payments</h2>
            <p>All bookings must be paid in full via our secure Paystack integration before service commencement. A 50% premium location surcharge is automatically applied to Asokoro, Maitama, Wuse 2, and Guzampe residences.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Cancellation Policy</h2>
            <p>Cancellations must be made at least 24 hours in advance for a full refund. Same-day cancellations may incur a 20% service fee.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Liability</h2>
            <p>Lizean is not liable for pre-existing wear and tear or damages to surfaces not disclosed prior to cleaning. We use premium, eco-friendly supplies safe for most high-end materials.</p>
          </section>
        </div>
      </section>
    </main>
  );
}
