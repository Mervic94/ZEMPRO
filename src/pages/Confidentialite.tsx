
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Confidentialite = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-bold mb-8 text-zempro-darkGray">Politique de Confidentialité</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg mb-6">
              Dernière mise à jour: {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <p className="mb-6">
              Chez ZEMPRO, nous accordons une grande importance à la protection de votre vie privée. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos données personnelles lorsque vous utilisez notre plateforme et nos services.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">1. Collecte des données personnelles</h2>
            <p>
              Nous collectons les données personnelles que vous nous fournissez directement, telles que:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>Nom et prénom</li>
              <li>Adresse e-mail</li>
              <li>Numéro de téléphone</li>
              <li>Adresse postale</li>
              <li>Informations de localisation</li>
              <li>Informations de paiement</li>
              <li>Historique des transactions et des services utilisés</li>
            </ul>
            <p>
              Nous collectons également automatiquement certaines informations lorsque vous utilisez notre plateforme, telles que:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>Adresse IP</li>
              <li>Type d'appareil et de navigateur</li>
              <li>Données de localisation (si vous avez activé cette fonctionnalité)</li>
              <li>Informations sur votre utilisation de notre plateforme</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">2. Utilisation des données personnelles</h2>
            <p>
              Nous utilisons vos données personnelles pour:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>Fournir, maintenir et améliorer nos services</li>
              <li>Traiter et gérer vos commandes et transactions</li>
              <li>Vous permettre de suivre vos livraisons en temps réel</li>
              <li>Communiquer avec vous concernant nos services, promotions et mises à jour</li>
              <li>Personnaliser votre expérience sur notre plateforme</li>
              <li>Analyser l'utilisation de notre plateforme pour améliorer nos services</li>
              <li>Détecter, prévenir et résoudre les problèmes techniques ou de sécurité</li>
              <li>Répondre à vos demandes de service client</li>
              <li>Respecter nos obligations légales</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">3. Partage des données personnelles</h2>
            <p>
              Nous pouvons partager vos données personnelles avec:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>Nos partenaires de transport et de livraison pour fournir nos services</li>
              <li>Nos prestataires de services qui nous aident à exploiter notre plateforme et à fournir nos services</li>
              <li>Les autorités légales lorsque nous sommes tenus de le faire par la loi</li>
            </ul>
            <p>
              Nous ne vendons pas vos données personnelles à des tiers. Nous ne partageons vos données qu'avec des partenaires de confiance qui s'engagent à respecter la confidentialité de vos informations.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">4. Conservation des données</h2>
            <p>
              Nous conservons vos données personnelles aussi longtemps que nécessaire pour fournir nos services et respecter nos obligations légales. Une fois que nous n'avons plus besoin de vos données, nous les supprimons ou les anonymisons.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">5. Sécurité des données</h2>
            <p>
              ZEMPRO met en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles contre la perte, l'accès non autorisé, la divulgation, l'altération ou la destruction.
            </p>
            <p>
              Nous utilisons des protocoles de cryptage pour protéger vos informations de paiement et autres données sensibles. Cependant, aucune méthode de transmission ou de stockage électronique n'est totalement sécurisée, et nous ne pouvons garantir la sécurité absolue de vos données.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">6. Vos droits</h2>
            <p>
              Vous disposez des droits suivants concernant vos données personnelles:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>Droit d'accès: vous pouvez demander une copie des données personnelles que nous détenons à votre sujet</li>
              <li>Droit de rectification: vous pouvez demander la correction de données inexactes ou incomplètes</li>
              <li>Droit à l'effacement: vous pouvez demander la suppression de vos données personnelles dans certaines circonstances</li>
              <li>Droit à la limitation du traitement: vous pouvez demander la limitation du traitement de vos données</li>
              <li>Droit à la portabilité des données: vous pouvez demander le transfert de vos données à un tiers</li>
              <li>Droit d'opposition: vous pouvez vous opposer au traitement de vos données pour certaines finalités</li>
            </ul>
            <p>
              Pour exercer ces droits, veuillez nous contacter à l'adresse indiquée à la fin de cette politique.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">7. Cookies et technologies similaires</h2>
            <p>
              Nous utilisons des cookies et des technologies similaires pour améliorer votre expérience sur notre plateforme, analyser l'utilisation de nos services et personnaliser nos offres.
            </p>
            <p>
              Vous pouvez contrôler l'utilisation des cookies via les paramètres de votre navigateur. Toutefois, la désactivation de certains cookies peut limiter votre capacité à utiliser certaines fonctionnalités de notre plateforme.
            </p>
            <p>
              Pour plus d'informations sur notre utilisation des cookies, veuillez consulter notre politique en matière de cookies.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">8. Modifications de la politique de confidentialité</h2>
            <p>
              Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. La version la plus récente sera toujours disponible sur notre plateforme, avec la date de dernière mise à jour.
            </p>
            <p>
              Nous vous encourageons à consulter régulièrement cette politique pour vous tenir informé de la manière dont nous protégeons vos données.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">9. Contact</h2>
            <p>
              Si vous avez des questions ou des préoccupations concernant cette politique de confidentialité ou le traitement de vos données personnelles, veuillez nous contacter à:
            </p>
            <p>
              ZEMPRO<br />
              Rue 18 Avenue Amazone, Cotonou, Bénin<br />
              E-mail: contact@zempro.com<br />
              Téléphone: +229 01 681 226 50
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Confidentialite;
