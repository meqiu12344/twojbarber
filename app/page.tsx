'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';
import Team from '@/components/Team';
import Courses from '@/components/Courses';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navigation />
      <Hero />
      <Services />
      <Pricing />
      <Team />
      <Courses />
      <CTA />
      <Footer />
    </main>
  );
}
