
import React from 'react';
import { Truck, Package, Navigation, Users, ShieldCheck, Clock, ShoppingCart, Utensils, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ServiceItem from './ServiceItem';

const serviceItems = [
  {
    icon: <Truck className="h-12 w-12 text-zempro-red" />,
    title: "Transport de marchandises",
    description: "Solutions efficaces pour le transport de vos marchandises, adaptées à vos besoins spécifiques.",
    link: "/services/transport-marchandises",
    altStyle: true
  },
  {
    icon: <Package className="h-12 w-12 text-zempro-red" />,
    title: "Livraison express",
    description: "Service de livraison rapide pour vos colis urgents, avec suivi en temps réel.",
    link: "/services/livraison-express"
  },
  {
    icon: <Navigation className="h-12 w-12 text-zempro-red" />,
    title: "Transport de personnes",
    description: "Service de transport sécurisé et confortable pour vos déplacements quotidiens.",
    link: "/services/transport-personnes",
    altStyle: true
  },
  {
    icon: <Users className="h-12 w-12 text-zempro-red" />,
    title: "Services corporatifs",
    description: "Solutions sur mesure pour les entreprises, avec gestion de flotte et rapports détaillés.",
    link: "/services/services-corporatifs"
  },
  {
    icon: <ShieldCheck className="h-12 w-12 text-zempro-red" />,
    title: "Sécurité garantie",
    description: "Tous nos services sont assurés et suivis pour garantir la sécurité de vos biens et personnes.",
    link: "/services",
    altStyle: true
  },
  {
    icon: <Clock className="h-12 w-12 text-zempro-red" />,
    title: "Disponibilité 24/7",
    description: "Nos services sont disponibles à tout moment, pour répondre à vos besoins urgents.",
    link: "/services"
  },
  {
    icon: <ShoppingCart className="h-12 w-12 text-zempro-red" />,
    title: "Livraison de l'épicerie",
    description: "Faites-vous livrer vos courses et produits d'épicerie directement à votre domicile.",
    link: "/services/livraison-epicerie",
    altStyle: true
  },
  {
    icon: <Utensils className="h-12 w-12 text-zempro-red" />,
    title: "Livraison de nourriture et de repas",
    description: "Commandez vos repas préférés de restaurants partenaires et recevez-les à domicile.",
    link: "/services/livraison-nourriture"
  },
  {
    icon: <Truck className="h-12 w-12 text-zempro-red" />,
    title: "Logistique et autres prestations d'e-commerce",
    description: "Solutions logistiques complètes pour votre activité d'e-commerce.",
    link: "/services/logistique-ecommerce",
    altStyle: true
  },
  {
    icon: <Wallet className="h-12 w-12 text-zempro-red" />,
    title: "Portefeuille et paiements sans espèces",
    description: "Effectuez vos paiements de manière sécurisée et sans contact via notre application.",
    link: "/services/paiements"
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
              link={service.link}
              altStyle={service.altStyle}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-zempro-green hover:bg-zempro-green/90">
            <Link to="/services">Voir tous nos services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
