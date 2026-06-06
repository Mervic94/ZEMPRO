
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, MapPin, Calculator, ShieldCheck, FileText, Bell, Truck } from 'lucide-react';

const TransportMarchandises = () => {
  return (
    <ServicePageTemplate 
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
    </ServicePageTemplate>
  );
};

export default TransportMarchandises;
