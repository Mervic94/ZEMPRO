
import React from 'react';
import { Truck, Package, Navigation, Users, ShieldCheck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ServiceItem from './ServiceItem';

const serviceItems = [
  {
    icon: <Truck className="h-12 w-12 text-zempro-red" />,
    title: "Transport de marchandises",
    description: "Solutions efficaces pour le transport de vos marchandises, adaptées à vos besoins spécifiques."
  },
  {
    icon: <Package className="h-12 w-12 text-zempro-red" />,
    title: "Livraison express",
    description: "Service de livraison rapide pour vos colis urgents, avec suivi en temps réel."
  },
  {
    icon: <Navigation className="h-12 w-12 text-zempro-red" />,
    title: "Transport de personnes",
    description: "Service de transport sécurisé et confortable pour vos déplacements quotidiens."
  },
  {
    icon: <Users className="h-12 w-12 text-zempro-red" />,
    title: "Services corporatifs",
    description: "Solutions sur mesure pour les entreprises, avec gestion de flotte et rapports détaillés."
  },
  {
    icon: <ShieldCheck className="h-12 w-12 text-zempro-red" />,
    title: "Sécurité garantie",
    description: "Tous nos services sont assurés et suivis pour garantir la sécurité de vos biens et personnes."
  },
  {
    icon: <Clock className="h-12 w-12 text-zempro-red" />,
    title: "Disponibilité 24/7",
    description: "Nos services sont disponibles à tout moment, pour répondre à vos besoins urgents."
  }
];

const Services = () => {
  return (
    <section className="section-padding bg-white" id="services">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Nos Services</h2>
          <p className="section-subtitle">
            ZEMPRO propose une gamme complète de services logistiques et de transport pour répondre à tous vos besoins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceItems.map((service, index) => (
            <ServiceItem
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-zempro-blue hover:bg-zempro-blue/90">
            <Link to="/services">Voir tous nos services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
