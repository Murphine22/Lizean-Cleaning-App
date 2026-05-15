'use client';

import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check, Sparkles } from 'lucide-react';
import { BASE_PRICES } from '@/utils/pricing';

export default function ServicesPage() {
  const services = [
    {
      id: 'once-weekly',
      name: 'Standard Excellence',
      frequency: 'Once per week',
      price: BASE_PRICES['once-weekly'],
      features: ['Basic dusting', 'Floor vacuuming & mopping', 'Kitchen surface cleaning', 'Bathroom sanitization']
    },
    {
      id: 'twice-weekly',
      name: 'The Essential',
      frequency: 'Twice per week',
      price: BASE_PRICES['twice-weekly'],
      features: ['All Standard features', 'Linen changing', 'Laundry assistance', 'Deep appliance cleaning']
    },
    {
      id: 'bi-weekly',
      name: 'The Bi-Weekly Clean',
      frequency: 'Every two weeks',
      price: BASE_PRICES['bi-weekly'],
      features: ['Comprehensive deep clean', 'Window cleaning (interior)', 'Upholstery vacuuming', 'Cabinet organization']
    },
    {
      id: 'monthly',
      name: 'The Signature',
      frequency: 'Once per month',
      price: BASE_PRICES['monthly'],
      features: ['Ultimate deep clean', 'Carpet steam cleaning', 'Wall washing', 'HVAC vent cleaning']
    }
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gray-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Premium Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose a frequency that fits your lifestyle. Each package is delivered with our signature attention to detail.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="p-8 rounded-3xl border border-gray-100 bg-white hover:border-[#D4AF37] transition-all group">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#D4AF37] transition-colors">{service.name}</h3>
                    <p className="text-[#D4AF37] font-medium">{service.frequency}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 uppercase tracking-wider">Starts from</p>
                    <p className="text-3xl font-bold text-gray-900">₦{service.price.toLocaleString()}</p>
                  </div>
                </div>

                <ul className="space-y-4 mb-10">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-600">
                      <Check className="h-5 w-5 text-[#D4AF37] mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/book">
                  <Button className="w-full bg-[#D4AF37] hover:bg-[#B8860B] text-white py-6 rounded-xl">
                    Select This Package
                  </Button>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-20 p-12 bg-gray-900 rounded-3xl text-center text-white relative overflow-hidden">
             <div className="relative z-10">
                <Sparkles className="h-12 w-12 text-[#D4AF37] mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-4">Need a Custom Plan?</h2>
                <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                  For large estates or specific commercial needs, we offer bespoke cleaning solutions tailored to your unique requirements.
                </p>
                <Link href="/contact">
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                    Contact Us for a Consultation
                  </Button>
                </Link>
             </div>
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37] opacity-5 -mr-32 -mt-32 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>
    </main>
  );
}
