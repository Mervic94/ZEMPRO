
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Warehouse, Boxes, Camera, Thermometer, ClipboardList, ShieldCheck, Forklift } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import serviceImage from '@/assets/services/entreposage.jpg';

const Entreposage = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
      title="Entreposage" 
      description="Solutions de stockage sécurisées et flexibles"
    >
      <h2 className="text-3xl font-bold mb-4">Nos services d'entreposage</h2>
      <p className="text-lg mb-6">
        ZEMPRO vous propose des solutions d'entreposage adaptées à tous vos besoins. 
        Que ce soit pour du stockage temporaire ou à long terme, nos entrepôts sécurisés 
        et bien gérés vous garantissent une conservation optimale de vos marchandises.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Espaces adaptés</h3>
            <p className="text-gray-600">Différentes tailles d'unités de stockage pour répondre à vos besoins spécifiques.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Sécurité maximale</h3>
            <p className="text-gray-600">Systèmes de surveillance 24/7, accès contrôlé et sécurité renforcée pour vos biens.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Conditions contrôlées</h3>
            <p className="text-gray-600">Options de stockage à température et humidité contrôlées pour marchandises sensibles.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Gestion des stocks</h3>
            <p className="text-gray-600">Services de gestion d'inventaire et plateforme en ligne pour suivre vos marchandises.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Nos types d'entreposage</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Warehouse className="h-5 w-5" />
                Stockage court terme
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Solution flexible pour vos besoins temporaires, avec des contrats à partir de 1 jour.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Warehouse className="h-5 w-5" />
                Stockage longue durée
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Tarifs préférentiels pour l'entreposage à long terme avec des contrats personnalisés.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <ServiceExtras
        serviceName="Entreposage"
        highlights={['Surveillance 24/7', 'Court & long terme', 'Zones climatisées', 'WMS en ligne']}
        tools={[
          { icon: Boxes, title: 'WMS en ligne', description: 'Logiciel de gestion de stock accessible depuis n\'importe où.' },
          { icon: ClipboardList, title: 'Inventaires cycliques', description: 'Comptages réguliers et rapports d\'écart automatisés.' },
          { icon: Thermometer, title: 'Température contrôlée', description: 'Zones froides (2-8°C) et tempérées pour produits sensibles.' },
          { icon: Camera, title: 'Vidéosurveillance', description: 'Caméras HD et accès biométrique 24h/24.' },
          { icon: Forklift, title: 'Manutention dédiée', description: 'Chariots élévateurs et équipes formées à la sécurité.' },
          { icon: ShieldCheck, title: 'Assurance incluse', description: 'Couverture incendie, vol et dégâts des eaux.' },
        ]}
        steps={[
          { title: 'Devis & visite', description: 'Évaluation de vos volumes et besoins spécifiques.' },
          { title: 'Contrat & emménagement', description: 'Réception et référencement des marchandises.' },
          { title: 'Gestion quotidienne', description: 'Entrées/sorties pilotées via le WMS.' },
          { title: 'Reporting mensuel', description: 'Rapport de stock, mouvements et coûts.' },
        ]}
        faqs={[
          { question: 'Quel est le contrat minimum ?', answer: '1 jour pour le court terme, 3 mois pour les tarifs préférentiels long terme.' },
          { question: 'Puis-je visiter l\'entrepôt ?', answer: 'Oui, sur rendez-vous, vous pouvez visiter vos stocks à tout moment.' },
          { question: 'Comment sont calculés les tarifs ?', answer: 'Au m³ ou à la palette, avec frais de manutention par mouvement.' },
          { question: 'Stockez-vous les produits alimentaires ?', answer: 'Oui, dans nos zones agréées avec respect de la chaîne du froid.' },
        ]}
        ctaLabel="Réserver une visite"
        ctaTo="/contact"
      />
    </ServicePageTemplate>
  );
};

export default Entreposage;
