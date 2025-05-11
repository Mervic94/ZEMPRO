
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const MentionsLegales = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-bold mb-8 text-zempro-darkGray">Mentions Légales</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-lg mb-6">
              Dernière mise à jour: {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">1. Informations légales</h2>
            <p>
              Le site web ZEMPRO est édité par:
            </p>
            <p className="mb-6">
              ZEMPRO SAS<br />
              Société par Actions Simplifiée au capital de 10 000 000 FCFA<br />
              Immatriculée au Registre du Commerce et du Crédit Mobilier de Cotonou sous le numéro RB/COT/21/A12345<br />
              Siège social: Rue 18 Avenue Amazone, Cotonou, Bénin<br />
              Numéro de TVA intracommunautaire: BJ14762018394<br />
              Téléphone: +229 01 681 226 50<br />
              Email: contact@zempro.com
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">2. Directeur de la publication</h2>
            <p className="mb-6">
              Le Directeur de la publication du site est M. Kofi Adama, en sa qualité de Président de ZEMPRO SAS.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">3. Hébergeur</h2>
            <p className="mb-6">
              Le site est hébergé par:<br />
              Amazon Web Services EMEA SARL<br />
              38 Avenue John F. Kennedy<br />
              L-1855 Luxembourg<br />
              https://aws.amazon.com/fr/
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">4. Propriété intellectuelle</h2>
            <p className="mb-6">
              L'ensemble des éléments constituant le site ZEMPRO (textes, graphismes, logiciels, photographies, images, vidéos, sons, plans, noms, logos, marques, créations et œuvres protégeables diverses, bases de données, etc.) ainsi que le site lui-même, relèvent des législations béninoises et internationales sur le droit d'auteur et la propriété intellectuelle.
            </p>
            <p className="mb-6">
              Ces éléments sont la propriété exclusive de ZEMPRO SAS. Toute reproduction, représentation, utilisation, adaptation, modification, incorporation, traduction, commercialisation, partielles ou intégrales, par quelque procédé et sur quelque support que ce soit (papier, numérique, etc.) sont interdites, sans l'autorisation écrite préalable de ZEMPRO SAS, sous réserve des exceptions prévues par la loi, sous peine de constituer un délit de contrefaçon de droit d'auteur et/ou de dessins et modèles et/ou de marque, puni de deux ans d'emprisonnement et de 30 000 000 FCFA d'amende.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">5. Protection des données personnelles</h2>
            <p className="mb-6">
              ZEMPRO SAS s'engage à protéger vos données personnelles. Pour plus d'informations sur la collecte et le traitement de vos données personnelles, veuillez consulter notre <a href="/confidentialite" className="text-zempro-green hover:underline">Politique de Confidentialité</a>.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">6. Cookies</h2>
            <p className="mb-6">
              Le site ZEMPRO utilise des cookies pour améliorer votre expérience utilisateur. Pour en savoir plus sur notre utilisation des cookies, veuillez consulter notre <a href="/cookies" className="text-zempro-green hover:underline">Politique en matière de Cookies</a>.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">7. Liens hypertextes</h2>
            <p className="mb-6">
              Le site ZEMPRO peut contenir des liens hypertextes vers d'autres sites internet. ZEMPRO n'exerce aucun contrôle sur ces sites et n'assume aucune responsabilité quant à leur contenu.
            </p>
            <p className="mb-6">
              La création de liens hypertextes vers le site ZEMPRO est soumise à l'accord préalable de ZEMPRO SAS. Pour toute demande, veuillez nous contacter à l'adresse: contact@zempro.com.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">8. Loi applicable et juridiction compétente</h2>
            <p className="mb-6">
              Les présentes mentions légales sont régies par la loi béninoise. En cas de litige, les tribunaux béninois seront seuls compétents.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">9. Modifications</h2>
            <p className="mb-6">
              ZEMPRO se réserve le droit de modifier les présentes mentions légales à tout moment. Les utilisateurs du site sont donc invités à les consulter de manière régulière.
            </p>
            
            <h2 className="text-xl font-semibold mt-8 mb-4">10. Contact</h2>
            <p className="mb-6">
              Pour toute question relative aux présentes mentions légales, vous pouvez nous contacter à l'adresse suivante:<br />
              ZEMPRO SAS<br />
              Rue 18 Avenue Amazone, Cotonou, Bénin<br />
              Email: contact@zempro.com<br />
              Téléphone: +229 01 681 226 50
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MentionsLegales;
