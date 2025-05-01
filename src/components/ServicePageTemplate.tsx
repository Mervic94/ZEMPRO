
import React, { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface ServicePageTemplateProps {
  title: string;
  description: string;
  children: ReactNode;
  imageSrc?: string;
}

const ServicePageTemplate = ({ title, description, children, imageSrc }: ServicePageTemplateProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-zempro-green py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              {description}
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                {imageSrc ? (
                  <img 
                    src={imageSrc} 
                    alt={title} 
                    className="rounded-lg shadow-lg object-cover w-full h-[400px]"
                  />
                ) : (
                  <div className="bg-gray-200 rounded-lg h-[400px] flex items-center justify-center">
                    <span className="text-gray-500">Image du service</span>
                  </div>
                )}
              </div>
              <div>
                {children}
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button asChild size="lg">
                    <Link to="/tarifs" className="hover:text-white transition-colors">Consulter nos tarifs</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="hover:text-zempro-red">
                    <Link to="/contact">Nous contacter</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicePageTemplate;
