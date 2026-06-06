
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Wallet, Smartphone, QrCode, Send, Receipt, Lock, History } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Paiements = () => {
  return (
    <ServicePageTemplate 
      title="Portefeuille et Paiements Sans Espèces" 
      description="Solutions de paiement sécurisées et pratiques"
    >
      <h2 className="text-3xl font-bold mb-4">Notre service de paiement électronique</h2>
      <p className="text-lg mb-6">
        ZEMPRO vous propose un service de portefeuille électronique sécurisé pour effectuer 
        tous vos paiements sans espèces. Gérez votre argent, payez vos factures et vos achats, 
        envoyez et recevez de l'argent, le tout depuis votre application ZEMPRO.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Portefeuille électronique</h3>
            <p className="text-gray-600">Créez votre portefeuille ZEMPRO et gérez votre argent de façon sécurisée.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Paiements QR code</h3>
            <p className="text-gray-600">Effectuez vos paiements rapidement via QR code chez les commerçants partenaires.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Transferts d'argent</h3>
            <p className="text-gray-600">Envoyez de l'argent instantanément à vos proches, où qu'ils soient.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Paiement des factures</h3>
            <p className="text-gray-600">Réglez vos factures d'électricité, d'eau, de téléphone et autres services directement depuis l'application.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Avantages de notre solution de paiement</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Sécurité maximale
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Transactions sécurisées avec authentification à deux facteurs et cryptage de bout en bout.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Frais réduits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Profitez de frais de transaction inférieurs à ceux des services bancaires traditionnels.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Suivi des dépenses
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Suivez facilement toutes vos transactions et gérez votre budget grâce à des rapports détaillés.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </ServicePageTemplate>
  );
};

export default Paiements;
