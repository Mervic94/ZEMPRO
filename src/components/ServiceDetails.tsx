
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, Package, Navigation, Users, ShieldCheck, Clock, ShoppingCart, Utensils, Wallet, Box } from 'lucide-react';

interface ServiceItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const services: ServiceItemProps[] = [
  {
    icon: <Truck className="h-10 w-10 text-zempro-blue" />,
    title: "Transport de marchandises",
    description: "Solutions efficaces pour le transport de vos marchandises, adaptées à vos besoins spécifiques.",
    features: [
      "Livraison sur demande ou planifiée",
      "Suivi en temps réel de vos colis",
      "Transport adapté à tous types de marchandises",
      "Assurance complète pour vos biens"
    ]
  },
  {
    icon: <Package className="h-10 w-10 text-zempro-blue" />,
    title: "Livraison express",
    description: "Service de livraison rapide pour vos colis urgents, avec suivi en temps réel.",
    features: [
      "Livraison en moins de 2 heures",
      "Disponible 24/7",
      "Notifications en temps réel",
      "Option de paiement à la livraison"
    ]
  },
  {
    icon: <Navigation className="h-10 w-10 text-zempro-blue" />,
    title: "Transport de personnes",
    description: "Service de transport sécurisé et confortable pour vos déplacements quotidiens.",
    features: [
      "Chauffeurs certifiés et formés",
      "Véhicules modernes et confortables",
      "Ponctualité garantie",
      "Réservation à l'avance disponible"
    ]
  },
  {
    icon: <Users className="h-10 w-10 text-zempro-blue" />,
    title: "Services corporatifs",
    description: "Solutions sur mesure pour les entreprises, avec gestion de flotte et rapports détaillés.",
    features: [
      "Gestion de compte entreprise",
      "Facturation mensuelle",
      "Rapports d'activité détaillés",
      "Service client dédié aux entreprises"
    ]
  },
  {
    icon: <ShoppingCart className="h-10 w-10 text-zempro-blue" />,
    title: "Livraison de l'épicerie",
    description: "Faites-vous livrer vos courses et produits d'épicerie directement à votre domicile.",
    features: [
      "Partenariats avec les principaux supermarchés",
      "Livraison le jour même",
      "Sélection minutieuse des produits frais",
      "Conservation de la chaîne du froid"
    ]
  },
  {
    icon: <Utensils className="h-10 w-10 text-zempro-blue" />,
    title: "Livraison de nourriture",
    description: "Commandez vos repas préférés de restaurants partenaires et recevez-les à domicile.",
    features: [
      "Large sélection de restaurants partenaires",
      "Livraison chaude et rapide",
      "Commandes personnalisées possibles",
      "Suivi de commande en temps réel"
    ]
  },
  {
    icon: <Box className="h-10 w-10 text-zempro-blue" />,
    title: "Logistique et e-commerce",
    description: "Solutions logistiques complètes pour votre activité d'e-commerce.",
    features: [
      "Stockage et gestion d'inventaire",
      "Préparation et emballage de commandes",
      "Livraison du dernier kilomètre",
      "Intégration avec votre plateforme de vente en ligne"
    ]
  },
  {
    icon: <Wallet className="h-10 w-10 text-zempro-blue" />,
    title: "Portefeuille numérique",
    description: "Effectuez vos paiements de manière sécurisée et sans contact via notre application.",
    features: [
      "Transactions rapides et sécurisées",
      "Historique complet des paiements",
      "Recharges et transferts d'argent",
      "Compatible avec les commerçants partenaires"
    ]
  }
];

const ServiceDetails = () => {
  return (
    <div className="space-y-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-zempro-darkGray mb-4">Des services adaptés à vos besoins</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          ZEMPRO propose une gamme complète de services logistiques et de transport pour répondre 
          à tous vos besoins, que vous soyez un particulier ou une entreprise.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <Card key={index} className="border-t-4 border-t-zempro-blue">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-2 rounded-full bg-zempro-gray">{service.icon}</div>
              <div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription className="mt-1">{service.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-zempro-blue flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-zempro-gray p-6 rounded-lg mt-10">
        <div className="flex items-center gap-4 mb-4">
          <Clock className="h-12 w-12 text-zempro-blue" />
          <h3 className="text-2xl font-bold text-zempro-darkGray">Disponibilité 24/7</h3>
        </div>
        <p className="text-gray-700">
          Nos services sont disponibles 24 heures sur 24, 7 jours sur 7. Que ce soit pour une urgence 
          de livraison ou un transport programmé, notre équipe est toujours prête à vous assister.
        </p>
      </div>
    </div>
  );
};

export default ServiceDetails;
