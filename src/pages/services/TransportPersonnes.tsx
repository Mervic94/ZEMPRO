
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Users, MapPin, CalendarClock, Star, Shield, CreditCard, Car, Calculator } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import serviceImage from '@/assets/services/transport-personnes.jpg';

const TransportPersonnes = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
      title="Transport de Personnes" 
      description="Confort et sécurité pour tous vos déplacements"
    >
      <h2 className="text-3xl font-bold mb-4">Notre service de transport de personnes</h2>
      <p className="text-lg mb-6">
        ZEMPRO vous propose un service de transport de personnes de qualité, alliant confort, 
        sécurité et ponctualité. Que ce soit pour vos déplacements quotidiens, professionnels 
        ou occasionnels, faites confiance à notre équipe de chauffeurs expérimentés.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Confort optimal</h3>
            <p className="text-gray-600">Véhicules climatisés et parfaitement entretenus pour votre confort.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Chauffeurs professionnels</h3>
            <p className="text-gray-600">Des chauffeurs formés, ponctuels et courtois pour une expérience de qualité.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Options spéciales</h3>
            <p className="text-gray-600">Véhicules adaptés aux personnes à mobilité réduite et services sur mesure.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Nos options de transport</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Transport individuel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Véhicules confortables pour 1 à 4 personnes, idéal pour vos déplacements quotidiens ou professionnels.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Transport de groupe
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Minibus pouvant accueillir jusqu'à 15 personnes, parfait pour les sorties d'entreprise ou les événements.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <ServiceExtras
        serviceName="Transport de Personnes"
        highlights={['Chauffeurs vérifiés', 'Véhicules climatisés', 'Tarif fixe à l\'avance', 'Course ou réservation']}
        tools={[
          { icon: MapPin, title: 'Réservation géolocalisée', description: 'Indiquez votre position et votre destination en quelques secondes.' },
          { icon: Calculator, title: 'Estimation du prix', description: 'Tarif transparent affiché avant la commande.' },
          { icon: CalendarClock, title: 'Réservation à l\'avance', description: 'Programmez une course pour plus tard ou des trajets récurrents.' },
          { icon: Star, title: 'Notation chauffeurs', description: 'Évaluez votre course et consultez les avis avant de réserver.' },
          { icon: Shield, title: 'Bouton SOS', description: 'Partage de trajet et alerte d\'urgence accessible pendant la course.' },
          { icon: CreditCard, title: 'Paiement flexible', description: 'Mobile Money, carte ou espèces — au choix du passager.' },
        ]}
        steps={[
          { title: 'Réservez', description: 'Saisissez départ et destination, choisissez le véhicule.' },
          { title: 'Chauffeur en route', description: 'Vous voyez le véhicule arriver en temps réel.' },
          { title: 'Profitez du trajet', description: 'Confort, climatisation et itinéraire optimisé.' },
          { title: 'Payez & notez', description: 'Règlement sécurisé et évaluation du chauffeur.' },
        ]}
        faqs={[
          { question: 'Comment commander une course ?', answer: 'Depuis l\'application ou le site, indiquez votre position et destination, puis confirmez le véhicule proposé.' },
          { question: 'Puis-je réserver pour quelqu\'un d\'autre ?', answer: 'Oui, ajoutez le numéro du passager au moment de la commande.' },
          { question: 'Y a-t-il un service VIP ?', answer: 'Oui, des berlines premium avec chauffeur sont disponibles via l\'offre Services Corporatifs.' },
          { question: 'Que faire en cas de problème ?', answer: 'Utilisez le bouton SOS dans l\'application ou contactez le support au +229 0168122650.' },
        ]}
      />
    </ServicePageTemplate>
  );
};

export default TransportPersonnes;
