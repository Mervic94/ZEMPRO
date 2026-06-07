
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Clock, Bike, Bell, MapPin, ShieldCheck, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import serviceImage from '@/assets/services/livraison-express.jpg';

const LivraisonExpress = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
      title="Livraison Express" 
      description="Solutions rapides pour vos livraisons urgentes"
    >
      <h2 className="text-3xl font-bold mb-4">Notre service de livraison express</h2>
      <p className="text-lg mb-6">
        Lorsque le temps est compté, ZEMPRO est là pour vous. Notre service de livraison express garantit 
        une prise en charge rapide et une livraison dans les meilleurs délais pour tous vos colis et documents urgents.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Livraison ultra-rapide</h3>
            <p className="text-gray-600">Livraison garantie en 1 à 3 heures selon la distance et les conditions de circulation.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Disponibilité 24/7</h3>
            <p className="text-gray-600">Notre service fonctionne 24h/24 et 7j/7 pour répondre à vos urgences à tout moment.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Priorité absolue</h3>
            <p className="text-gray-600">Vos livraisons express sont traitées en priorité par notre équipe dédiée.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Nos délais de livraison express</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-5 w-5 text-zempro-gold" />
                <h4 className="font-semibold">Zone urbaine</h4>
              </div>
              <p className="text-3xl font-bold">1h maximum</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-5 w-5 text-zempro-gold" />
                <h4 className="font-semibold">Zone périurbaine</h4>
              </div>
              <p className="text-3xl font-bold">2h maximum</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <ServiceExtras
        serviceName="Livraison Express"
        highlights={['Livraison en 1h', 'Disponible 24/7', 'Coursiers vérifiés', 'Paiement Mobile Money']}
        tools={[
          { icon: Zap, title: 'Commande en 30 sec', description: 'Formulaire express avec adresses, contact et description du colis.' },
          { icon: MapPin, title: 'Tracking en direct', description: 'Suivez votre coursier sur la carte jusqu\'à la livraison.' },
          { icon: Bike, title: 'Flotte 2-roues', description: 'Motos et tricycles agiles pour traverser le trafic de Cotonou.' },
          { icon: Bell, title: 'Alertes instantanées', description: 'Notification dès qu\'un coursier accepte et à chaque étape.' },
          { icon: ShieldCheck, title: 'Photo de remise', description: 'Preuve photo automatique transmise au destinataire et à l\'expéditeur.' },
          { icon: Clock, title: 'Garantie de délai', description: 'Remboursement partiel si le délai promis n\'est pas tenu.' },
        ]}
        steps={[
          { title: 'Indiquez les adresses', description: 'Point d\'enlèvement et de livraison.' },
          { title: 'Coursier assigné', description: 'Un coursier accepte sous 2 minutes.' },
          { title: 'Enlèvement', description: 'Récupération du colis et photo de contrôle.' },
          { title: 'Livraison confirmée', description: 'Preuve photo et notification de remise.' },
        ]}
        faqs={[
          { question: 'Quels objets puis-je envoyer ?', answer: 'Documents, plis, repas, petits colis jusqu\'à 25 kg. Objets fragiles acceptés avec emballage adapté.' },
          { question: 'Combien coûte une course express ?', answer: 'À partir de 1 000 FCFA en zone urbaine. Le tarif est affiché avant validation.' },
          { question: 'Puis-je envoyer plusieurs colis ?', answer: 'Oui, créez plusieurs courses ou demandez un tour multi-arrêts via le formulaire.' },
          { question: 'Le service est-il disponible la nuit ?', answer: 'Oui, 24h/24, avec une majoration de nuit entre 22h et 6h.' },
        ]}
      />
    </ServicePageTemplate>
  );
};

export default LivraisonExpress;
