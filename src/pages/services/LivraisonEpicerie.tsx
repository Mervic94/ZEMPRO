
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, ShoppingCart, Search, ListChecks, Snowflake, Clock, MapPin, Repeat } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const LivraisonEpicerie = () => {
  return (
    <ServicePageTemplate 
      title="Livraison de l'Épicerie" 
      description="Faites-vous livrer vos courses à domicile"
    >
      <h2 className="text-3xl font-bold mb-4">Notre service de livraison d'épicerie</h2>
      <p className="text-lg mb-6">
        ZEMPRO vous offre un service de livraison d'épicerie pratique et rapide. Commandez vos produits
        alimentaires et d'épicerie auprès de nos commerces partenaires et recevez-les directement à votre domicile.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Large sélection de produits</h3>
            <p className="text-gray-600">Accédez à une grande variété de produits frais et d'épicerie de qualité.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Livraison le jour même</h3>
            <p className="text-gray-600">Recevez vos courses dans un délai de 2 heures après votre commande.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Paiement sécurisé</h3>
            <p className="text-gray-600">Payez en espèces ou par voie électronique via l'application ZEMPRO.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Nos marchés partenaires</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Supermarchés
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Grandes surfaces et supermarchés locaux pour tous vos besoins quotidiens.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Marchés traditionnels
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Produits frais et locaux issus des marchés traditionnels de votre région.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Boutiques spécialisées
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Produits de niche et spécialités pour les amateurs de bonne nourriture.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </ServicePageTemplate>
  );
};

export default LivraisonEpicerie;
