
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const ConditionsUtilisation = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-bold mb-8 text-zempro-darkGray">Conditions Générales d'Utilisation</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg mb-6">
              Dernière mise à jour: {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">1. Introduction</h2>
            <p>
              Bienvenue sur la plateforme ZEMPRO. Les présentes conditions générales d'utilisation régissent votre utilisation de notre site web, de notre application mobile et de nos services. En accédant à notre plateforme ou en utilisant nos services, vous acceptez d'être lié par ces conditions. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">2. Définitions</h2>
            <p>
              <strong>"ZEMPRO"</strong>, <strong>"nous"</strong>, <strong>"notre"</strong> ou <strong>"nos"</strong> désigne la société ZEMPRO, entreprise de transport et logistique opérant en Afrique.
            </p>
            <p>
              <strong>"Plateforme"</strong> désigne le site web de ZEMPRO, l'application mobile et tous les services associés.
            </p>
            <p>
              <strong>"Services"</strong> désigne l'ensemble des services proposés par ZEMPRO, y compris mais sans s'y limiter, le transport de marchandises, la livraison express, le transport de personnes, les services corporatifs, l'entreposage et la logistique internationale.
            </p>
            <p>
              <strong>"Utilisateur"</strong>, <strong>"vous"</strong> ou <strong>"votre"</strong> désigne toute personne qui accède à notre plateforme ou utilise nos services.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">3. Inscription et compte utilisateur</h2>
            <p>
              Pour accéder à certaines fonctionnalités de notre plateforme, vous devrez créer un compte utilisateur. Vous êtes responsable de maintenir la confidentialité de vos informations de connexion et de toutes les activités effectuées sous votre compte.
            </p>
            <p>
              Vous vous engagez à fournir des informations exactes, actuelles et complètes lors de l'inscription et à les maintenir à jour. ZEMPRO se réserve le droit de suspendre ou de résilier votre compte si les informations fournies sont inexactes, trompeuses ou incomplètes.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">4. Utilisation des services</h2>
            <p>
              Nos services sont destinés à être utilisés conformément aux lois et réglementations en vigueur. Vous vous engagez à ne pas utiliser nos services à des fins illégales ou non autorisées.
            </p>
            <p>
              ZEMPRO se réserve le droit de refuser de fournir ses services à tout utilisateur, pour quelque raison que ce soit, à sa seule discrétion.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">5. Tarifs et paiements</h2>
            <p>
              Les tarifs de nos services sont indiqués sur notre plateforme. ZEMPRO se réserve le droit de modifier ses tarifs à tout moment, sans préavis.
            </p>
            <p>
              Le paiement des services doit être effectué conformément aux modalités indiquées sur notre plateforme. ZEMPRO utilise des systèmes de paiement sécurisés pour protéger vos informations financières.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">6. Responsabilités</h2>
            <p>
              ZEMPRO s'engage à fournir ses services avec diligence et professionnalisme. Toutefois, nous ne pouvons garantir que nos services seront ininterrompus, ponctuels, sûrs ou exempts d'erreurs.
            </p>
            <p>
              Vous acceptez d'indemniser et de dégager ZEMPRO de toute responsabilité en cas de réclamations, dommages, pertes, responsabilités, coûts et dépenses résultant de votre utilisation de nos services ou de la violation des présentes conditions.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">7. Propriété intellectuelle</h2>
            <p>
              Tout le contenu disponible sur notre plateforme, y compris mais sans s'y limiter, les textes, graphiques, logos, icônes, images, clips audio, téléchargements numériques et compilations de données, est la propriété de ZEMPRO ou de ses fournisseurs de contenu et est protégé par les lois sur la propriété intellectuelle.
            </p>
            <p>
              Vous n'êtes pas autorisé à utiliser, reproduire, distribuer, modifier ou créer des œuvres dérivées de tout contenu de notre plateforme sans notre consentement écrit préalable.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">8. Protection des données personnelles</h2>
            <p>
              ZEMPRO s'engage à protéger vos données personnelles conformément à sa politique de confidentialité. En utilisant nos services, vous consentez à la collecte, au traitement et à l'utilisation de vos données personnelles tel que décrit dans notre politique de confidentialité.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">9. Modification des conditions</h2>
            <p>
              ZEMPRO se réserve le droit de modifier les présentes conditions à tout moment. Les modifications entreront en vigueur dès leur publication sur notre plateforme. Il vous incombe de consulter régulièrement les conditions pour vous tenir informé des mises à jour.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">10. Résiliation</h2>
            <p>
              ZEMPRO se réserve le droit de résilier votre accès à tout ou partie de nos services, sans préavis, pour quelque raison que ce soit, y compris, sans limitation, si nous croyons que vous avez violé les présentes conditions.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">11. Droit applicable et juridiction compétente</h2>
            <p>
              Les présentes conditions sont régies par les lois du Bénin. Tout litige relatif à l'interprétation ou à l'exécution des présentes conditions sera soumis à la compétence exclusive des tribunaux de Cotonou, Bénin.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">12. Contact</h2>
            <p>
              Pour toute question concernant les présentes conditions, veuillez nous contacter à l'adresse suivante: contact@zempro.com ou par téléphone au +229 01 681 226 50.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ConditionsUtilisation;
