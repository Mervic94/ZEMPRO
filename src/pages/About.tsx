
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowRight, Calendar, Users, Globe, TrendingUp } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-zempro-blue text-white py-20">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">À propos de ZEMPRO</h1>
              <p className="text-xl opacity-90">
                Nous révolutionnons le secteur de la logistique et du transport en Afrique avec une plateforme technologique intégrée.
              </p>
            </div>
          </div>
        </section>
        
        {/* Our Story */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="section-title">Notre Histoire</h2>
                <p className="text-gray-600 mb-6">
                  ZEMPRO a été fondée en 2023 avec une vision claire : rendre la logistique et le transport plus accessibles, efficaces et transparents en Afrique.
                </p>
                <p className="text-gray-600 mb-6">
                  Face aux défis logistiques du continent, notre équipe de professionnels passionnés a développé une plateforme innovante qui connecte les entreprises et les particuliers avec des services de transport et de livraison fiables.
                </p>
                <p className="text-gray-600">
                  Aujourd'hui, ZEMPRO est présent dans plusieurs pays africains et continue son expansion pour devenir le leader de la logistique digitale sur le continent.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-zempro-gray p-6 rounded-xl">
                  <Calendar className="h-10 w-10 text-zempro-blue mb-4" />
                  <h3 className="text-xl font-bold mb-2">2023</h3>
                  <p className="text-gray-600">Année de fondation</p>
                </div>
                
                <div className="bg-zempro-gray p-6 rounded-xl">
                  <Users className="h-10 w-10 text-zempro-blue mb-4" />
                  <h3 className="text-xl font-bold mb-2">50+</h3>
                  <p className="text-gray-600">Employés passionnés</p>
                </div>
                
                <div className="bg-zempro-gray p-6 rounded-xl">
                  <Globe className="h-10 w-10 text-zempro-blue mb-4" />
                  <h3 className="text-xl font-bold mb-2">5</h3>
                  <p className="text-gray-600">Pays desservis</p>
                </div>
                
                <div className="bg-zempro-gray p-6 rounded-xl">
                  <TrendingUp className="h-10 w-10 text-zempro-blue mb-4" />
                  <h3 className="text-xl font-bold mb-2">10,000+</h3>
                  <p className="text-gray-600">Livraisons mensuelles</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Mission & Vision */}
        <section className="section-padding bg-zempro-gray">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-zempro-blue">Notre Mission</h3>
                <p className="text-gray-600 mb-6">
                  Transformer la logistique africaine en connectant les entreprises et les particuliers avec des services de transport et de livraison fiables, rapides et abordables.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <ArrowRight className="h-5 w-5 text-zempro-orange mr-3" />
                    <span>Faciliter l'accès aux services logistiques</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ArrowRight className="h-5 w-5 text-zempro-orange mr-3" />
                    <span>Améliorer l'efficacité des chaînes d'approvisionnement</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ArrowRight className="h-5 w-5 text-zempro-orange mr-3" />
                    <span>Créer des opportunités économiques locales</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-zempro-blue">Notre Vision</h3>
                <p className="text-gray-600 mb-6">
                  Devenir la plateforme logistique de référence en Afrique, en offrant une solution intégrée qui répond à tous les besoins de transport et de livraison.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <ArrowRight className="h-5 w-5 text-zempro-orange mr-3" />
                    <span>Étendre notre présence dans toute l'Afrique</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ArrowRight className="h-5 w-5 text-zempro-orange mr-3" />
                    <span>Innover constamment avec de nouvelles solutions</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <ArrowRight className="h-5 w-5 text-zempro-orange mr-3" />
                    <span>Contribuer au développement économique durable</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        {/* Team Section */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="section-title">Notre Équipe</h2>
              <p className="section-subtitle">
                Rencontrez les experts passionnés qui font de ZEMPRO une réalité.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Team Member 1 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="h-64 bg-gradient-to-r from-zempro-blue to-zempro-lightBlue"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">Jean Dupont</h3>
                  <p className="text-zempro-orange font-medium mb-4">PDG & Fondateur</p>
                  <p className="text-gray-600">
                    Expert en logistique avec plus de 15 ans d'expérience dans le secteur du transport en Afrique.
                  </p>
                </div>
              </div>
              
              {/* Team Member 2 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="h-64 bg-gradient-to-r from-zempro-blue to-zempro-lightBlue"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">Marie Kouassi</h3>
                  <p className="text-zempro-orange font-medium mb-4">Directrice Technique</p>
                  <p className="text-gray-600">
                    Ingénieure en informatique spécialisée dans le développement de plateformes technologiques innovantes.
                  </p>
                </div>
              </div>
              
              {/* Team Member 3 */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="h-64 bg-gradient-to-r from-zempro-blue to-zempro-lightBlue"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">Robert Mensah</h3>
                  <p className="text-zempro-orange font-medium mb-4">Directeur des Opérations</p>
                  <p className="text-gray-600">
                    Spécialiste en gestion de flotte et optimisation des processus logistiques à grande échelle.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
