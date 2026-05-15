import Navbar from '@/components/Navbar';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Privacy Policy</h1>
        
        <div className="space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Data Collection</h2>
            <p>We collect personal information necessary for service delivery, including name, email, phone number, and residential address in Abuja. Payment data is processed securely through Paystack and never stored on our servers.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Use of Information</h2>
            <p>Your data is used solely to coordinate cleaning appointments, process payments, and provide customer support. We do not sell your personal information to third parties.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Data Security</h2>
            <p>We implement industry-standard encryption and security protocols to protect your account information and booking history.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Your Rights</h2>
            <p>You have the right to access, update, or request the deletion of your personal data at any time by contacting our support concierge.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Updates</h2>
            <p>We may update this policy periodically to reflect changes in our services or regulatory requirements in Nigeria. Continued use of our service implies acceptance of these changes.</p>
          </section>
        </div>
      </section>
    </main>
  );
}
