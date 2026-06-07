
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Wallet, Smartphone, QrCode, Send, Receipt, Lock, History } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import serviceImage from '@/assets/services/paiements.jpg';

const Paiements = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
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

      <ServiceExtras
        serviceName="Portefeuille Zempro"
        highlights={['MTN, Moov & Orange Money', 'Carte bancaire (FedaPay)', 'Transferts instantanés', 'Sécurité 2FA']}
        tools={[
          { icon: Wallet, title: 'Solde Zempro', description: 'Rechargez et conservez du crédit pour vos courses et livraisons.' },
          { icon: Smartphone, title: 'Mobile Money', description: 'Recharge et paiement via MTN, Moov et Orange Money.' },
          { icon: QrCode, title: 'Paiement QR', description: 'Scannez pour régler chez les commerçants partenaires.' },
          { icon: Send, title: 'Transferts P2P', description: 'Envoyez de l\'argent à un autre utilisateur Zempro en un clic.' },
          { icon: Receipt, title: 'Factures', description: 'Payez vos factures (électricité, eau, télécom) depuis l\'app.' },
          { icon: History, title: 'Historique détaillé', description: 'Recherchez et exportez vos transactions au format CSV/PDF.' },
          { icon: Lock, title: 'Sécurité avancée', description: 'Code PIN, biométrie, 2FA et chiffrement de bout en bout.' },
        ]}
        steps={[
          { title: 'Créez votre wallet', description: 'Activez le portefeuille depuis votre compte Zempro.' },
          { title: 'Rechargez', description: 'Mobile Money, carte ou virement.' },
          { title: 'Payez ou transférez', description: 'Course, livraison, commerçant ou ami.' },
          { title: 'Suivez vos dépenses', description: 'Statistiques et catégorisation automatiques.' },
        ]}
        faqs={[
          { question: 'Le service est-il agréé ?', answer: 'Oui, Zempro opère avec des partenaires de paiement agréés par la BCEAO.' },
          { question: 'Quels sont les frais ?', answer: 'Rechargement et paiement gratuits. Transferts P2P à 1 % plafonnés à 500 FCFA.' },
          { question: 'Comment retirer mon solde ?', answer: 'Vers Mobile Money ou compte bancaire en 24h ouvrées.' },
          { question: 'Que faire si je perds mon téléphone ?', answer: 'Bloquez immédiatement votre wallet depuis le site ou en appelant le +229 0168122650.' },
        ]}
        ctaLabel="Activer mon portefeuille"
        ctaTo="/auth"
      />
    </ServicePageTemplate>
  );
};

export default Paiements;
