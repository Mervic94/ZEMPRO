
import React from 'react';
import { CheckCircle } from 'lucide-react';

const Features = () => {
  const featuresList = [
    "Suivi en temps réel de vos livraisons",
    "Paiement sécurisé via l'application",
    "Chauffeurs et livreurs vérifiés et formés",
    "Service client disponible 24/7",
    "Tarifs transparents et compétitifs",
    "Assurance sur toutes les expéditions"
  ];

  return (
    <section className="bg-zempro-gray section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">Pourquoi choisir ZEMPRO?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Notre plateforme innovante combine technologie de pointe et service client exceptionnel pour révolutionner votre expérience logistique.
            </p>
            
            <ul className="space-y-4">
              {featuresList.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-zempro-orange mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg relative">
            <div className="absolute -top-10 -left-10 bg-zempro-blue text-white p-4 rounded-xl shadow-lg">
              <span className="text-5xl font-bold">+50%</span>
              <p className="text-sm">d'efficacité logistique</p>
            </div>
            
            <div className="h-full rounded-lg bg-gradient-to-br from-blue-50 to-gray-50 p-8">
              <h3 className="text-2xl font-bold mb-4 text-zempro-blue">Notre impact</h3>
              <p className="mb-6 text-gray-600">
                Nos clients constatent une amélioration significative de leur efficacité logistique grâce à notre plateforme innovante.
              </p>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Réduction des coûts</span>
                    <span className="text-sm font-medium text-gray-700">45%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-zempro-orange h-2 rounded-full" style={{ width: "45%" }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Amélioration des délais</span>
                    <span className="text-sm font-medium text-gray-700">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-zempro-blue h-2 rounded-full" style={{ width: "65%" }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Satisfaction client</span>
                    <span className="text-sm font-medium text-gray-700">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-zempro-lightBlue h-2 rounded-full" style={{ width: "92%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
