'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-black/95 backdrop-blur-lg z-50 border-b border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-white sm:inline">Bryle z Brodą</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex justify-center items-center gap-8">
            <Link href="#uslugi" className="text-gray-300 hover:text-amber-600 transition">
              Usługi
            </Link>
            <Link href="#cennik" className="text-gray-300 hover:text-amber-600 transition">
              Cennik
            </Link>
            <Link href="#zespol" className="text-gray-300 hover:text-amber-600 transition">
              Zespół
            </Link>
            <Link href="#kursy" className="text-gray-300 hover:text-amber-600 transition">
              Kursy
            </Link>
            <Link href="#rezerwacja" className="bg-amber-600 text-black px-6 py-2 rounded-full font-bold hover:bg-amber-500 transition">
              Rezerwuj
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="#uslugi" className="block text-gray-300 hover:text-amber-600 py-2">
              Usługi
            </Link>
            <Link href="#cennik" className="block text-gray-300 hover:text-amber-600 py-2">
              Cennik
            </Link>
            <Link href="#zespol" className="block text-gray-300 hover:text-amber-600 py-2">
              Zespół
            </Link>
            <Link href="#kursy" className="block text-gray-300 hover:text-amber-600 py-2">
              Kursy
            </Link>
            <Link href="#rezerwacja" className="block bg-amber-600 text-black px-6 py-2 rounded-full font-bold hover:bg-amber-500 transition text-center">
              Rezerwuj
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
