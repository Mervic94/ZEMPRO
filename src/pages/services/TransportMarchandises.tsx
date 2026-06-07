
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, MapPin, Calculator, ShieldCheck, FileText, Bell, Truck } from 'lucide-react';
import serviceImage from '@/assets/services/transport-marchandises.jpg';

const TransportMarchandises = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
      title="Transport de Marchandises" 
      description="Solutions fiables et sécurisées pour le transport de vos marchandises"
    >
      <h2 className="text-3xl font-bold mb-4">Notre service de transport de marchandises</h2>
      <p className="text-lg mb-6">
        ZEMPRO vous propose un service de transport de marchandises adapté à tous vos besoins professionnels. 
        Que vous soyez une petite entreprise ou une grande société, nous acheminons vos marchandises
        en toute sécurité et dans les délais convenus.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Transport sur mesure</h3>
            <p className="text-gray-600">Véhicules adaptés à tout type de marchandises, du petit colis aux charges lourdes.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Suivi en temps réel</h3>
            <p className="text-gray-600">Suivez vos marchandises à chaque étape du transport grâce à notre système GPS.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Assurance complète</h3>
            <p className="text-gray-600">Toutes vos marchandises sont assurées pendant le transport pour une tranquillité d'esprit totale.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Service express</h3>
            <p className="text-gray-600">Options de livraison express disponibles pour vos besoins urgents.</p>
          </div>
        </div>
      </div>

      <ServiceExtras
        serviceName="Transport de Marchandises"
        highlights={[
          'Devis instantané en ligne',
          'Couverture nationale (Bénin)',
          'Assurance jusqu\'à 1 000 000 FCFA',
          'Support 7j/7',
        ]}
        tools={[
          { icon: Calculator, title: 'Calculateur de tarifs', description: 'Estimez le coût selon le poids, le volume et la distance avant de commander.' },
          { icon: MapPin, title: 'Suivi GPS temps réel', description: 'Localisez votre marchandise à chaque étape via votre tableau de bord.' },
          { icon: Truck, title: 'Choix du véhicule', description: 'Du tricycle au camion 10 tonnes, sélectionnez le véhicule adapté.' },
          { icon: ShieldCheck, title: 'Assurance intégrée', description: 'Couverture automatique de la valeur déclarée pendant le transport.' },
          { icon: FileText, title: 'Bordereaux & preuves', description: 'Bon de livraison numérique et preuve de remise signée par le destinataire.' },
          { icon: Bell, title: 'Notifications', description: 'Alertes push et SMS au départ, en transit et à la livraison.' },
        ]}
        steps={[
          { title: 'Décrivez la marchandise', description: 'Type, poids, volume et adresses de collecte/livraison.' },
          { title: 'Recevez un devis', description: 'Tarif transparent calculé automatiquement.' },
          { title: 'Payez en ligne', description: 'Mobile Money (MTN, Moov, Orange) ou espèces à la livraison.' },
          { title: 'Suivez & recevez', description: 'Suivi GPS jusqu\'à la confirmation de remise.' },
        ]}
        faqs={[
          { question: 'Quels types de marchandises transportez-vous ?', answer: 'Colis, palettes, mobilier, matériaux de construction, équipements professionnels. Les produits dangereux nécessitent un devis spécifique.' },
          { question: 'Comment est calculé le tarif ?', answer: 'En fonction du poids, du volume, de la distance et du type de véhicule. Un calculateur en ligne fournit une estimation immédiate.' },
          { question: 'Mes marchandises sont-elles assurées ?', answer: 'Oui, chaque expédition est couverte. Vous pouvez augmenter la valeur déclarée à la commande.' },
          { question: 'Puis-je planifier un enlèvement récurrent ?', answer: 'Oui, contactez-nous pour mettre en place un contrat entreprise avec collectes programmées.' },
        ]}
      />
    </ServicePageTemplate>
  );
};

export default TransportMarchandises;
