
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, ShoppingCart, Search, ListChecks, Snowflake, Clock, MapPin, Repeat } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import serviceImage from '@/assets/services/livraison-epicerie.jpg';

const LivraisonEpicerie = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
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

      <ServiceExtras
        serviceName="Livraison d'épicerie"
        highlights={['Livraison en 2h', 'Produits frais garantis', 'Marchés & supermarchés', 'Listes récurrentes']}
        tools={[
          { icon: Search, title: 'Catalogue intelligent', description: 'Recherchez par catégorie, marque ou marché partenaire.' },
          { icon: ListChecks, title: 'Liste de courses', description: 'Sauvegardez vos listes récurrentes (hebdo, mensuelle).' },
          { icon: Snowflake, title: 'Chaîne du froid', description: 'Sacs isothermes pour les produits frais et surgelés.' },
          { icon: Clock, title: 'Créneaux de livraison', description: 'Choisissez l\'heure de livraison qui vous convient.' },
          { icon: MapPin, title: 'Suivi du shopper', description: 'Voyez votre acheteur faire vos courses en temps réel.' },
          { icon: Repeat, title: 'Commande récurrente', description: 'Renouvelez automatiquement vos courses de la semaine.' },
        ]}
        steps={[
          { title: 'Choisissez le marché', description: 'Sélectionnez un partenaire proche de chez vous.' },
          { title: 'Composez votre liste', description: 'Ajoutez vos articles ou réutilisez une liste.' },
          { title: 'Validez le panier', description: 'Vérifiez les prix et payez en ligne.' },
          { title: 'Recevez chez vous', description: 'Livraison dans le créneau choisi.' },
        ]}
        faqs={[
          { question: 'Que se passe-t-il si un produit est indisponible ?', answer: 'Le shopper vous contacte pour proposer un remplacement ou un remboursement immédiat.' },
          { question: 'Quel est le montant minimum de commande ?', answer: '3 000 FCFA. Livraison gratuite au-delà de 25 000 FCFA.' },
          { question: 'Puis-je acheter des produits frais ?', answer: 'Oui, viande, poisson et surgelés sont livrés dans des sacs isothermes.' },
          { question: 'Comment payer ?', answer: 'Mobile Money, carte bancaire ou espèces à la livraison.' },
        ]}
      />
    </ServicePageTemplate>
  );
};

export default LivraisonEpicerie;
