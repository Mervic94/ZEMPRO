
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Cookies = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-bold mb-8 text-zempro-darkGray">Politique en matière de Cookies</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg mb-6">
              Dernière mise à jour: {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <p className="mb-6">
              Cette politique en matière de cookies explique ce que sont les cookies, comment ZEMPRO les utilise et comment les gérer.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">1. Qu'est-ce qu'un cookie?</h2>
            <p>
              Un cookie est un petit fichier texte qu'un site web place sur votre ordinateur ou appareil mobile lorsque vous le visitez. Les cookies sont largement utilisés pour faire fonctionner les sites web ou les rendre plus efficaces, ainsi que pour fournir des informations aux propriétaires du site.
            </p>
            <p>
              Les cookies nous permettent de reconnaître votre appareil et de stocker des informations sur vos préférences ou actions passées sur notre site.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">2. Comment ZEMPRO utilise les cookies</h2>
            <p>
              Nous utilisons différents types de cookies pour diverses raisons:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li><strong>Cookies essentiels:</strong> Ces cookies sont nécessaires au fonctionnement de notre site web et ne peuvent pas être désactivés dans nos systèmes. Ils ne sont généralement définis qu'en réponse à des actions que vous effectuez et qui correspondent à une demande de services, comme la définition de vos préférences de confidentialité, la connexion ou le remplissage de formulaires.</li>
              <li><strong>Cookies de performance:</strong> Ces cookies nous permettent de compter les visites et les sources de trafic afin de mesurer et d'améliorer les performances de notre site. Ils nous aident à savoir quelles pages sont les plus et les moins populaires et à voir comment les visiteurs se déplacent sur le site.</li>
              <li><strong>Cookies de fonctionnalité:</strong> Ces cookies permettent au site de fournir une fonctionnalité et une personnalisation améliorées. Ils peuvent être définis par nous ou par des fournisseurs tiers dont nous avons ajouté les services à nos pages.</li>
              <li><strong>Cookies de ciblage:</strong> Ces cookies peuvent être définis sur notre site par nos partenaires publicitaires. Ils peuvent être utilisés par ces entreprises pour établir un profil de vos intérêts et vous montrer des publicités pertinentes sur d'autres sites.</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">3. Cookies tiers</h2>
            <p>
              En plus de nos propres cookies, nous pouvons également utiliser différents cookies tiers pour rapporter les statistiques d'utilisation du site, diffuser des publicités, etc.
            </p>
            <p>
              Ces cookies peuvent inclure:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>Google Analytics pour suivre l'utilisation du site et comprendre comment les utilisateurs interagissent avec notre plateforme</li>
              <li>Cookies de médias sociaux (Facebook, Twitter, LinkedIn, etc.) qui vous permettent de partager du contenu sur les médias sociaux</li>
              <li>Cookies publicitaires qui nous aident à mesurer l'efficacité de nos campagnes publicitaires</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">4. Gestion des cookies</h2>
            <p>
              Vous pouvez contrôler et gérer les cookies de plusieurs façons. Veuillez noter que la suppression ou le blocage des cookies peut avoir un impact sur votre expérience utilisateur et certaines parties de notre site peuvent ne plus être entièrement accessibles.
            </p>
            <p>
              <strong>Paramètres du navigateur:</strong> La plupart des navigateurs vous permettent de contrôler les cookies via leurs paramètres. Ces paramètres se trouvent généralement dans le menu "options" ou "préférences" de votre navigateur.
            </p>
            <p>
              <strong>Outils de gestion des cookies:</strong> Vous pouvez également utiliser notre bannière de consentement aux cookies pour gérer vos préférences en matière de cookies sur notre site.
            </p>
            <p>
              <strong>Désactivation des cookies tiers:</strong> Vous pouvez généralement refuser l'utilisation de cookies tiers en visitant les pages de désactivation fournies par les fournisseurs de services tiers.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">5. Types de données collectées</h2>
            <p>
              Les informations collectées via les cookies peuvent inclure:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>Votre adresse IP</li>
              <li>Le type de navigateur et d'appareil que vous utilisez</li>
              <li>La date et l'heure de votre visite</li>
              <li>Les pages que vous consultez</li>
              <li>Le temps passé sur chaque page</li>
              <li>Les liens sur lesquels vous cliquez</li>
              <li>Vos préférences utilisateur</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">6. Combien de temps les cookies restent-ils sur mon appareil?</h2>
            <p>
              La durée pendant laquelle un cookie reste sur votre ordinateur ou appareil mobile dépend de sa nature:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li><strong>Cookies de session:</strong> Ces cookies ne sont stockés que temporairement pendant une session de navigation et sont supprimés de votre appareil lorsque vous fermez votre navigateur.</li>
              <li><strong>Cookies persistants:</strong> Ces cookies restent sur votre appareil jusqu'à leur expiration ou jusqu'à ce que vous les supprimiez. Ils nous aident à vous reconnaître lorsque vous revenez sur notre site et à mémoriser vos préférences pour améliorer votre expérience.</li>
            </ul>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">7. Modifications de notre politique en matière de cookies</h2>
            <p>
              Nous pouvons mettre à jour notre politique en matière de cookies de temps à autre. Toute modification sera publiée sur cette page avec une date de mise à jour révisée.
            </p>
            <p>
              Nous vous encourageons à consulter régulièrement cette page pour vous tenir informé de toute modification.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">8. Contact</h2>
            <p>
              Si vous avez des questions ou des préoccupations concernant notre utilisation des cookies, veuillez nous contacter à:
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

export default Cookies;
