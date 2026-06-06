
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Utensils, Search, Star, ChefHat, MapPin, Receipt, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const LivraisonNourriture = () => {
  return (
    <ServicePageTemplate 
      title="Livraison de Nourriture et de Repas" 
      description="Commandez vos repas préférés et faites-vous livrer à domicile"
    >
      <h2 className="text-3xl font-bold mb-4">Notre service de livraison de repas</h2>
      <p className="text-lg mb-6">
        ZEMPRO vous permet de commander vos repas préférés auprès de restaurants partenaires 
        et de vous les faire livrer rapidement à votre domicile ou sur votre lieu de travail. 
        Profitez d'une variété de cuisines et de plats délicieux sans vous déplacer.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Restaurants variés</h3>
            <p className="text-gray-600">Choisissez parmi une grande sélection de restaurants locaux et internationaux.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Livraison rapide</h3>
            <p className="text-gray-600">Recevez votre repas en 45 minutes maximum après la préparation.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Commande groupée</h3>
            <p className="text-gray-600">Commandez pour toute la famille ou vos collègues avec notre option de commande groupée.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Suivi en temps réel</h3>
            <p className="text-gray-600">Suivez l'état de votre commande et la position de votre livreur en temps réel.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Types de cuisine disponibles</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="h-5 w-5" />
                Cuisine locale
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Découvrez les saveurs authentiques de la cuisine locale et traditionnelle.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="h-5 w-5" />
                Cuisine internationale
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Explorez des saveurs du monde entier avec nos restaurants partenaires internationaux.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="h-5 w-5" />
                Fast-food
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Commandez vos burgers, pizzas et autres fast-foods préférés pour une livraison rapide.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </ServicePageTemplate>
  );
};

export default LivraisonNourriture;
