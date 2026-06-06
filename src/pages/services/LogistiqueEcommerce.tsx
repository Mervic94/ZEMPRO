
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Truck, Plug, Package, BarChart3, RotateCcw, Boxes, Webhook } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const LogistiqueEcommerce = () => {
  return (
    <ServicePageTemplate 
      title="Logistique et Prestations d'E-commerce" 
      description="Solutions logistiques complètes pour votre activité d'e-commerce"
    >
      <h2 className="text-3xl font-bold mb-4">Nos services logistiques pour l'e-commerce</h2>
      <p className="text-lg mb-6">
        ZEMPRO propose des solutions logistiques complètes et sur mesure pour accompagner votre activité 
        d'e-commerce. De l'entreposage à la livraison au client final, nous gérons toute la chaîne logistique 
        pour vous permettre de vous concentrer sur votre cœur de métier.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Gestion des stocks</h3>
            <p className="text-gray-600">Solutions d'entreposage adaptées aux besoins de votre e-commerce, avec suivi en temps réel.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Préparation des commandes</h3>
            <p className="text-gray-600">Service efficace de picking, packing et étiquetage pour préparer vos commandes.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Livraison au dernier kilomètre</h3>
            <p className="text-gray-600">Service de livraison rapide et fiable pour acheminer vos produits jusqu'au client final.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Gestion des retours</h3>
            <p className="text-gray-600">Processus simple et efficace pour gérer les retours et les échanges de produits.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Nos offres pour l'e-commerce</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Offre Startup
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">Solution idéale pour les petites entreprises et les startups en phase de lancement.</p>
              <ul className="list-disc ml-5 space-y-1">
                <li>Jusqu'à 100 commandes par mois</li>
                <li>Stockage jusqu'à 5m²</li>
                <li>Interface de gestion simplifiée</li>
                <li>Support client par email</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Offre Business
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">Solution complète pour les entreprises en croissance avec des volumes importants.</p>
              <ul className="list-disc ml-5 space-y-1">
                <li>Commandes illimitées</li>
                <li>Stockage personnalisé</li>
                <li>API d'intégration</li>
                <li>Support client prioritaire 24/7</li>
                <li>Rapports analytiques avancés</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </ServicePageTemplate>
  );
};

export default LogistiqueEcommerce;
