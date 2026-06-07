
import React from 'react';
import ServiceItem from './ServiceItem';
import imgMarchandises from '@/assets/services/transport-marchandises.jpg';
import imgExpress from '@/assets/services/livraison-express.jpg';
import imgPersonnes from '@/assets/services/transport-personnes.jpg';
import imgCorpo from '@/assets/services/services-corporatifs.jpg';
import imgEntrepot from '@/assets/services/entreposage.jpg';
import imgNourriture from '@/assets/services/livraison-nourriture.jpg';

const Services = () => {
  const services = [
    {
      title: 'Transport de Marchandises',
      description: 'Solutions complètes pour le transport de vos marchandises avec sécurité et ponctualité.',
      link: '/services/transport-marchandises',
      imageUrl: imgMarchandises
    },
    {
      title: 'Livraison Express',
      description: 'Service ultra-rapide pour vos livraisons urgentes dans toute la ville.',
      link: '/services/livraison-express',
      imageUrl: imgExpress
    },
    {
      title: 'Transport de Personnes',
      description: 'Navettes confortables et sécurisées pour tous vos déplacements personnels ou professionnels.',
      link: '/services/transport-personnes',
      imageUrl: imgPersonnes
    },
    {
      title: 'Services Corporatifs',
      description: 'Solutions personnalisées pour répondre aux besoins logistiques de votre entreprise.',
      link: '/services/services-corporatifs',
      imageUrl: imgCorpo
    },
    {
      title: 'Entreposage',
      description: 'Espaces sécurisés pour le stockage temporaire ou à long terme de vos biens.',
      link: '/services/entreposage',
      imageUrl: imgEntrepot
    },
    {
      title: 'Livraison Alimentaire',
      description: 'Livraison de repas de restaurants et produits alimentaires dans les meilleures conditions.',
      link: '/services/livraison-nourriture',
      imageUrl: imgNourriture
    }
  ];


  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Des solutions logistiques adaptées à tous vos besoins, de la livraison express au transport de marchandises volumineuses.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceItem
              key={index}
              title={service.title}
              description={service.description}
              link={service.link}
              imageUrl={service.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
