'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-[#D4AF37]" />
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                Lizean
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">Home</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 transition-colors">About Us</Link>
            <Link href="/services" className="text-gray-600 hover:text-gray-900 transition-colors">Services</Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">Hi, {user.name}</span>
                {user.role === 'admin' && (
                  <Link href="/admin">
                    <Button variant="ghost" size="sm" className="text-[#D4AF37]">Admin</Button>
                  </Link>
                )}
                <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
                <Link href="/book">
                  <Button className="bg-[#D4AF37] hover:bg-[#B8860B] text-white">Book Now</Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/login" className="text-gray-600 hover:text-gray-900 transition-colors">Login</Link>
                <Link href="/book">
                  <Button className="bg-[#D4AF37] hover:bg-[#B8860B] text-white">Book Now</Button>
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 py-6 space-y-4">
          <Link href="/" className="block text-gray-600" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" className="block text-gray-600" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link href="/services" className="block text-gray-600" onClick={() => setIsOpen(false)}>Services</Link>
          <Link href="/contact" className="block text-gray-600" onClick={() => setIsOpen(false)}>Contact</Link>
          {user ? (
            <>
              <div className="text-sm text-gray-600 pb-2">Hi, {user.name}</div>
              <Button variant="outline" className="w-full" onClick={logout}>Logout</Button>
              <Link href="/book" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-[#D4AF37] text-white">Book Now</Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="block text-gray-600" onClick={() => setIsOpen(false)}>Login</Link>
              <Link href="/book" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-[#D4AF37] text-white">Book Now</Button>
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
