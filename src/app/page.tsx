import { Check, Sparkles, Shield, Clock, MapPin, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white transition-colors duration-300">
      <Navbar />
      
      {/* Hero Section with Image Background and Overlay */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Cleaning Service" 
            fill 
            className="object-cover"
            priority
          />
          {/* Enhanced Overlay for Emotional Trigger & Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent transition-colors duration-500" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#D4AF37]/20 backdrop-blur-md text-[#D4AF37] mb-8 animate-in fade-in slide-in-from-left duration-700">
              <Sparkles className="h-4 w-4 mr-2" />
              <span className="text-sm font-semibold tracking-wide uppercase">Premium Cleaning, Elevated Living</span>
            </div>
            
            <h1 className="text-5xl lg:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tight animate-in fade-in slide-in-from-left duration-1000 delay-100">
              Your Sanctuary <br />
              <span className="text-[#D4AF37] italic">Redefined.</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-200 mb-12 max-w-xl leading-relaxed animate-in fade-in slide-in-from-left duration-1000 delay-200">
              Meticulous attention to every detail in Asokoro, Maitama, and Abuja's most exclusive residences. 
              Because you deserve a home that breathes luxury.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 animate-in fade-in slide-in-from-left duration-1000 delay-300">
              <Link href="/book">
                <Button size="lg" className="bg-[#D4AF37] hover:bg-[#B8860B] text-white px-10 py-8 text-xl rounded-full shadow-2xl shadow-[#D4AF37]/20 transition-all hover:scale-105 active:scale-95 group">
                  Book Your Experience
                  <Sparkles className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="px-10 py-8 text-xl rounded-full border-white/30 text-white backdrop-blur-sm hover:bg-white/10 transition-all">
                  Our Method
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Indicator for Pattern Interruption */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
          <div className="w-px h-12 bg-white/30" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-white mt-4">Discover More</span>
        </div>
      </section>

      {/* Trust Indicators with Pattern Interruption */}
      <section className="py-20 bg-slate-50 border-y border-gray-100 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { icon: Shield, label: "Fully Insured", sub: "Peace of Mind" },
              { icon: Star, label: "Elite Rated", sub: "5-Star Standard" },
              { icon: Clock, label: "Punctual Care", sub: "On Your Terms" },
              { icon: MapPin, label: "Abuja's Finest", sub: "Local Expertise" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center group cursor-default">
                <div className="p-4 rounded-2xl bg-white shadow-sm border border-gray-100 mb-4 transition-transform group-hover:-translate-y-2">
                  <item.icon className="h-8 w-8 text-[#D4AF37]" />
                </div>
                <span className="text-lg font-bold text-gray-900">{item.label}</span>
                <span className="text-xs text-[#D4AF37] uppercase tracking-widest font-medium mt-1">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Showcase Section with Sub-modalities */}
      <section className="py-32 bg-white transition-colors duration-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Crafting <span className="text-[#D4AF37]">Pristine</span> <br />Environments.
              </h2>
              <p className="text-xl text-gray-600">
                Experience the sensory shift from chaos to clarity. We don't just clean; we restore the harmony of your home.
              </p>
            </div>
            <Link href="/services">
              <Button variant="link" className="text-[#D4AF37] text-lg font-bold group p-0">
                View Full Portfolio <Sparkles className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
             <div className="group relative overflow-hidden rounded-[2.5rem] aspect-[4/5] bg-slate-100">
                <Image 
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800" 
                  alt="Living Room Surface Restoration" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-10">
                   <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     <p className="text-[#D4AF37] text-xs font-black uppercase tracking-[0.3em] mb-3">Lounge & Living</p>
                     <p className="text-white font-bold text-2xl">Surface Restoration</p>
                   </div>
                </div>
             </div>
             <div className="group relative overflow-hidden rounded-[2.5rem] aspect-[4/5] bg-slate-100 translate-y-12">
                <Image 
                  src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800" 
                  alt="Professional Equipment" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-10">
                   <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     <p className="text-[#D4AF37] text-xs font-black uppercase tracking-[0.3em] mb-3">Health & Safety</p>
                     <p className="text-white font-bold text-2xl">Medical-Grade Hygiene</p>
                   </div>
                </div>
             </div>
             <div className="group relative overflow-hidden rounded-[2.5rem] aspect-[4/5] bg-slate-100">
                <Image 
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" 
                  alt="Bedroom Cleaning" 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex items-end p-10">
                   <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     <p className="text-[#D4AF37] text-xs font-black uppercase tracking-[0.3em] mb-3">Sleeping Quarters</p>
                     <p className="text-white font-bold text-2xl">Linen Perfection</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Experience Section with Emotional Trigger */}
      <section className="py-40 bg-slate-900 transition-colors duration-500 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#D4AF37]/5 blur-[100px] -mr-64 -z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                <Image 
                  src="https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=800"
                  alt="Detailed Cleaning"
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              {/* Emotional Modal Point */}
              <div className="absolute -bottom-10 -right-10 bg-[#D4AF37] p-10 rounded-[2.5rem] text-white shadow-2xl hidden lg:block animate-pulse">
                <p className="text-5xl font-black mb-1">99%</p>
                <p className="text-sm font-bold uppercase tracking-widest opacity-80">Satisfaction Rate</p>
              </div>
            </div>
            
            <div className="space-y-12">
              <div>
                <h2 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                  Because Your Time is <span className="text-[#D4AF37]">Vast.</span>
                </h2>
                <p className="text-xl text-gray-400 leading-relaxed">
                  Stop managing chores. Start living your legacy. Our dedicated concierge team handles the details while you focus on what truly matters.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: Sparkles, title: "Bespoke Cleaning Plans", desc: "Every home is unique. We create custom sensory checklists." },
                  { icon: Shield, title: "Post-Clean Inspection", desc: "Our supervisors conduct a rigorous 50-point walkthrough." },
                  { icon: Clock, title: "Seamless Scheduling", desc: "Manage your lifestyle via our portal or direct concierge." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="mt-1 bg-[#D4AF37]/10 p-4 rounded-[1.5rem] h-fit transition-colors group-hover:bg-[#D4AF37]">
                      <item.icon className="h-6 w-6 text-[#D4AF37] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-2">{item.title}</h4>
                      <p className="text-gray-400 text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link href="/book" className="block pt-8">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200 px-12 py-8 text-xl rounded-full">
                  Experience the Difference
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button with Animation */}
      <a 
        href="https://chat.whatsapp.com/CpkXFIJ6HRWDvzfCx8oqnp?mode=gi_t" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 animate-bounce hover:animate-none"
      >
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.48s3.48 5.228 3.48 8.404c0 6.556-5.332 11.888-11.888 11.888-2.013 0-3.987-.512-5.736-1.483l-6.247 1.708zm6.462-4.146c1.581.938 3.13 1.405 4.605 1.405 5.51 0 10-4.49 10-10 0-5.51-4.49-10-10-10-5.51 0-10 4.49-10 10 0 1.997.587 3.86 1.693 5.388l-.941 3.441 3.585-.981-.24.147z" />
        </svg>
      </a>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-32 mt-auto border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-16 text-left mb-20">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-8">
                <Sparkles className="h-10 w-10 text-[#D4AF37]" />
                <span className="text-3xl font-black tracking-tight">Lizean</span>
              </div>
              <p className="text-gray-400 text-xl max-w-md leading-relaxed mb-8">
                Abuja's leading luxury cleaning service. We elevate your living standards through sensory perfection.
              </p>
              <div className="flex space-x-6">
                {/* Social icons would go here */}
              </div>
            </div>
            <div>
              <h5 className="font-bold text-lg mb-8 uppercase tracking-widest text-[#D4AF37]">Explore</h5>
              <ul className="space-y-4 text-gray-400 text-lg">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Concierge</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-lg mb-8 uppercase tracking-widest text-[#D4AF37]">Contact</h5>
              <ul className="space-y-4 text-gray-400 text-lg">
                <li>support@koinder.com.ng</li>
                <li>+234 9018198173</li>
                <li>Garki, Abuja</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Lizean Cleaning Services. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm text-gray-500">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
