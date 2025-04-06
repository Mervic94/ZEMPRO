
import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Marie Dupont",
    position: "Directrice Logistique, Entreprise XYZ",
    content: "ZEMPRO a transformé notre chaîne logistique. Nous avons réduit nos coûts de 30% tout en améliorant la satisfaction de nos clients.",
    rating: 5
  },
  {
    name: "Thomas Leclerc",
    position: "Entrepreneur",
    content: "Le service de livraison express de ZEMPRO est exceptionnel. Rapide, fiable et avec un excellent suivi en temps réel.",
    rating: 5
  },
  {
    name: "Sophie Martin",
    position: "Responsable e-commerce",
    content: "Depuis que nous utilisons ZEMPRO pour nos livraisons, nos clients sont ravis. L'application est intuitive et le service client très réactif.",
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Ce que disent nos clients</h2>
          <p className="section-subtitle">
            Découvrez les témoignages de ceux qui nous font confiance pour leurs besoins logistiques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <p className="text-gray-600 italic mb-6">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-zempro-darkGray">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
