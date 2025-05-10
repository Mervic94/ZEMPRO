
import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import AppPromotion from '@/components/AppPromotion';
import Footer from '@/components/Footer';
import FareCalculator from '@/components/FareCalculator';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <FareCalculator />
          </div>
        </section>
        <Services />
        <Features />
        <Testimonials />
        <AppPromotion />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
