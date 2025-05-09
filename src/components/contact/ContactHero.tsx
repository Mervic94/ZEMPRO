
import React from 'react';

const ContactHero = () => {
  return (
    <section className="bg-zempro-green text-white py-20">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">Contactez-nous</h1>
          <p className="text-xl opacity-90 animate-fade-in" style={{ animationDelay: '200ms' }}>
            Nous sommes là pour répondre à toutes vos questions et vous aider à optimiser votre logistique.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
