
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Globe, Plane, Ship, FileText, ShieldCheck, Search, Languages } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import serviceImage from '@/assets/services/logistique-internationale.jpg';

const LogistiqueInternationale = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
      title="Logistique Internationale" 
      description="Solutions globales pour vos besoins internationaux"
    >
      <h2 className="text-3xl font-bold mb-4">Notre service de logistique internationale</h2>
      <p className="text-lg mb-6">
        ZEMPRO vous accompagne dans vos opérations logistiques internationales avec des 
        solutions sur mesure. Notre expertise dans le transport international et les 
        procédures douanières vous garantit une gestion efficace de vos flux transfrontaliers.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Transport multimodal</h3>
            <p className="text-gray-600">Solutions combinant transport terrestre, maritime et aérien pour une efficacité optimale.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Gestion douanière</h3>
            <p className="text-gray-600">Prise en charge complète des formalités douanières et des procédures d'importation/exportation.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Réseau international</h3>
            <p className="text-gray-600">Partenaires fiables dans plus de 50 pays pour une couverture globale de vos besoins.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Suivi international</h3>
            <p className="text-gray-600">Plateforme de suivi en temps réel de vos expéditions internationales.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Nos services spécialisés</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Fret maritime
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Services de groupage et conteneurs complets (FCL) pour optimiser vos coûts selon vos volumes.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Fret aérien
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Solutions rapides pour vos envois urgents et marchandises à haute valeur ajoutée.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <ServiceExtras
        serviceName="Logistique Internationale"
        highlights={['50+ pays couverts', 'Dédouanement clé en main', 'Multimodal', 'Cargo assuré']}
        tools={[
          { icon: Ship, title: 'Fret maritime', description: 'Groupage (LCL) ou conteneurs complets (FCL) au meilleur prix.' },
          { icon: Plane, title: 'Fret aérien', description: 'Solution express pour les envois urgents et à forte valeur.' },
          { icon: FileText, title: 'Documentation', description: 'Préparation des documents : facture commerciale, B/L, AWB, certificat d\'origine.' },
          { icon: ShieldCheck, title: 'Dédouanement', description: 'Déclaration douanière, calcul des taxes et liaison avec les autorités.' },
          { icon: Search, title: 'Track & Trace', description: 'Visibilité bout-en-bout sur chaque expédition internationale.' },
          { icon: Languages, title: 'Support multilingue', description: 'Équipe FR/EN pour vos correspondants à l\'étranger.' },
        ]}
        steps={[
          { title: 'Devis international', description: 'Origine, destination, Incoterm, volume.' },
          { title: 'Réservation', description: 'Validation du mode de transport et planning.' },
          { title: 'Pré-acheminement & embarquement', description: 'Collecte et formalités à l\'export.' },
          { title: 'Dédouanement & livraison', description: 'Mise en libre pratique et distribution finale.' },
        ]}
        faqs={[
          { question: 'Quels Incoterms supportez-vous ?', answer: 'Tous les Incoterms 2020 (EXW, FOB, CIF, DAP, DDP, etc.).' },
          { question: 'Combien de temps pour un envoi vers l\'Europe ?', answer: 'Maritime : 25-35 jours. Aérien : 3-7 jours.' },
          { question: 'Mes marchandises sont-elles assurées ?', answer: 'Oui, assurance ad valorem disponible sur demande.' },
          { question: 'Gérez-vous les marchandises dangereuses ?', answer: 'Oui, sous réserve de classification IMDG/IATA et documentation conforme.' },
        ]}
        ctaLabel="Obtenir un devis international"
        ctaTo="/contact"
      />
    </ServicePageTemplate>
  );
};

export default LogistiqueInternationale;
