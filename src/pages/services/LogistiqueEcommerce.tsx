
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Truck, Plug, Package, BarChart3, RotateCcw, Boxes, Webhook } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import serviceImage from '@/assets/services/logistique-ecommerce.jpg';

const LogistiqueEcommerce = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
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

      <ServiceExtras
        serviceName="Logistique E-commerce"
        highlights={['Intégration Shopify/Woo', 'Picking & packing', 'Livraison J+1', 'Gestion des retours']}
        tools={[
          { icon: Plug, title: 'Connecteurs e-commerce', description: 'Synchronisation avec Shopify, WooCommerce, Wix et plateformes locales.' },
          { icon: Boxes, title: 'Gestion d\'inventaire', description: 'Stock multi-entrepôts avec alertes de réapprovisionnement.' },
          { icon: Package, title: 'Préparation de commandes', description: 'Picking, packing et étiquetage selon vos standards.' },
          { icon: Truck, title: 'Réseau de livraison', description: 'Livraison dernier kilomètre dans tout le Bénin.' },
          { icon: RotateCcw, title: 'Retours simplifiés', description: 'Portail client pour initier et suivre un retour.' },
          { icon: BarChart3, title: 'Analytics & SLA', description: 'KPIs : taux de livraison à temps, retours, satisfaction.' },
          { icon: Webhook, title: 'API & Webhooks', description: 'Notifications automatiques de statut vers votre système.' },
        ]}
        steps={[
          { title: 'Onboarding', description: 'Audit et intégration de votre boutique.' },
          { title: 'Réception des stocks', description: 'Nous stockons et référençons vos produits.' },
          { title: 'Commandes automatisées', description: 'Chaque commande est préparée et expédiée.' },
          { title: 'Suivi & reporting', description: 'Tableau de bord et facturation mensuelle.' },
        ]}
        faqs={[
          { question: 'Combien de temps prend l\'intégration ?', answer: 'Entre 3 et 7 jours selon la plateforme et le nombre de SKU.' },
          { question: 'Quel est le délai de préparation des commandes ?', answer: 'Les commandes reçues avant 14h sont expédiées le jour même.' },
          { question: 'Puis-je utiliser mes propres emballages ?', answer: 'Oui, nous acceptons vos cartons et stickers de marque.' },
          { question: 'Comment fonctionne la facturation ?', answer: 'Facturation mensuelle : stockage au m³ + frais par commande préparée et expédiée.' },
        ]}
        ctaLabel="Demander une démo"
        ctaTo="/contact"
      />
    </ServicePageTemplate>
  );
};

export default LogistiqueEcommerce;
