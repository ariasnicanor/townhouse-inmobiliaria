'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Metrics from '@/components/Metrics';
import Desarrollos from '@/components/Desarrollos';
import Testimonios from '@/components/Testimonios';
import Contacto from '@/components/Contacto';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <Navbar />
      <Hero />
      <Metrics />
      <Desarrollos />
      <Testimonios />
      <Contacto />
      <Footer />
    </main>
  );
}
