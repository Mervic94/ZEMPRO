
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactHero from '@/components/contact/ContactHero';
import ContactInfo from '@/components/contact/ContactInfo';
import ContactForm from '@/components/contact/ContactForm';
import MapSection from '@/components/contact/MapSection';

const Contact = () => {
  const address = 'Rue 18 Avenue Amazone, Cotonou, Bénin';
  const phone = '+229 01 681 226 50';
  const email = 'contact@zempro.com';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <ContactHero />
        
        <section className="section-padding bg-white py-16">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <ContactInfo address={address} phone={phone} email={email} />
              <ContactForm />
            </div>
          </div>
        </section>
        
        <MapSection address={address} />
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;
