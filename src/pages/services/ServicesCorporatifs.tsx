
import React from 'react';
import ServicePageTemplate from '@/components/ServicePageTemplate';
import ServiceExtras from '@/components/services/ServiceExtras';
import { CheckCircle, Building2, FileText, BarChart3, UserCheck, Briefcase, Calendar, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import serviceImage from '@/assets/services/services-corporatifs.jpg';

const ServicesCorporatifs = () => {
  return (
    <ServicePageTemplate 
      imageSrc={serviceImage}
      title="Services Corporatifs" 
      description="Solutions professionnelles pour les entreprises"
    >
      <h2 className="text-3xl font-bold mb-4">Nos services corporatifs</h2>
      <p className="text-lg mb-6">
        ZEMPRO propose des solutions de transport personnalisées pour répondre aux besoins spécifiques des entreprises. 
        Optimisez votre logistique professionnelle avec nos services dédiés aux entreprises de toutes tailles.
      </p>
      
      <div className="space-y-3 my-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Contrats entreprise</h3>
            <p className="text-gray-600">Tarifs préférentiels et conditions adaptées pour les entreprises avec contrat.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Navettes d'entreprise</h3>
            <p className="text-gray-600">Service de navette régulier pour vos employés entre différents sites ou depuis les transports publics.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Transport VIP</h3>
            <p className="text-gray-600">Service premium pour vos clients, partenaires et dirigeants.</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-zempro-green flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold">Logistique d'événements</h3>
            <p className="text-gray-600">Organisation de la logistique transport pour vos événements d'entreprise.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 mb-6">
        <h3 className="text-xl font-bold mb-4">Avantages pour les entreprises</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Facturation simplifiée
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Facturation mensuelle consolidée et outils de reporting détaillés pour faciliter votre comptabilité.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Coordinateur dédié
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Un interlocuteur unique pour gérer l'ensemble de vos besoins et répondre à toutes vos demandes.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <ServiceExtras
        serviceName="Services Corporatifs"
        highlights={['Contrats sur-mesure', 'Facturation mensuelle', 'Compte multi-utilisateurs', 'Reporting détaillé']}
        tools={[
          { icon: Briefcase, title: 'Compte entreprise', description: 'Gestion centralisée de plusieurs collaborateurs et centres de coût.' },
          { icon: UserCheck, title: 'Gestion des accès', description: 'Rôles et permissions pour vos employés et managers.' },
          { icon: Calendar, title: 'Navettes planifiées', description: 'Programmation récurrente des trajets domicile-travail.' },
          { icon: FileText, title: 'Bons de commande', description: 'Émission et validation interne avant chaque course.' },
          { icon: BarChart3, title: 'Tableaux de bord', description: 'Suivi des dépenses, des trajets et des KPIs en temps réel.' },
          { icon: Wallet, title: 'Facturation consolidée', description: 'Une seule facture mensuelle avec détail par service.' },
        ]}
        steps={[
          { title: 'Demande de contrat', description: 'Présentez vos besoins via le formulaire entreprise.' },
          { title: 'Devis personnalisé', description: 'Tarifs négociés selon le volume mensuel.' },
          { title: 'Mise en place', description: 'Création du compte et formation des utilisateurs.' },
          { title: 'Utilisation & suivi', description: 'Commandes illimitées avec reporting mensuel.' },
        ]}
        faqs={[
          { question: 'À partir de quel volume puis-je signer un contrat ?', answer: 'Dès 20 courses ou livraisons par mois, vous bénéficiez de tarifs entreprise.' },
          { question: 'Comment sont gérés les paiements ?', answer: 'Facturation mensuelle par virement, Mobile Money ou prélèvement, selon vos préférences.' },
          { question: 'Puis-je limiter les dépenses par employé ?', answer: 'Oui, définissez des plafonds individuels et des règles d\'approbation.' },
          { question: 'Y a-t-il un interlocuteur dédié ?', answer: 'Oui, chaque compte entreprise dispose d\'un account manager.' },
        ]}
        ctaLabel="Demander un devis entreprise"
        ctaTo="/contact"
      />
    </ServicePageTemplate>
  );
};

export default ServicesCorporatifs;
