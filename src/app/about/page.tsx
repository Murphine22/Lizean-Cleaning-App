'use client';

import Navbar from '@/components/Navbar';
import { Sparkles, Shield, Star, Users } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="pt-32 pb-20 bg-gray-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Story</h1>
            <p className="text-xl text-gray-600">
              Lizean was founded with a single mission: to redefine cleanliness through the lens of luxury and meticulous care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Premium Cleaning, Elevated Living</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                In the heart of Abuja, where excellence is expected, Lizean stands as the premier choice for homeowners who refuse to compromise. We don't just clean; we restore, preserve, and elevate your living space.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our team is comprised of highly trained professionals who understand the nuances of luxury materials—from Italian marble to delicate silk upholstery.
              </p>
            </div>
            <div className="bg-[#D4AF37]/5 rounded-2xl p-12 aspect-video flex items-center justify-center relative overflow-hidden group">
               <Image 
                 src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800"
                 alt="Professional Cleaning"
                 fill
                 className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
               />
               <Sparkles className="h-16 w-16 text-[#D4AF37] relative z-10" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: Shield,
                title: "Unwavering Trust",
                description: "Every member of our team undergoes rigorous background checks and continuous training."
              },
              {
                icon: Star,
                title: "Excellence Guaranteed",
                description: "We don't leave until every surface sparkles and meets our 50-point quality checklist."
              },
              {
                icon: Users,
                title: "Personalized Care",
                description: "We tailor our services to your specific home, preferences, and lifestyle needs."
              }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all">
                <item.icon className="h-10 w-10 text-[#D4AF37] mb-6" />
                <h3 className="text-xl font-bold mb-4 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
