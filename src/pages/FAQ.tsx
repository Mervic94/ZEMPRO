
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQ = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-zempro-green py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Foire Aux Questions</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Tout ce que vous devez savoir sur nos services de transport et de livraison.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-8">Questions générales</h2>
              <Accordion type="single" collapsible className="mb-12">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="hover:text-zempro-red">Comment réserver un transport ?</AccordionTrigger>
                  <AccordionContent>
                    Vous pouvez réserver un transport via notre application mobile, sur notre site web ou en nous contactant par téléphone. Indiquez simplement votre lieu de prise en charge, votre destination et l'heure souhaitée.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="hover:text-zempro-red">Quelles sont les méthodes de paiement acceptées ?</AccordionTrigger>
                  <AccordionContent>
                    Nous acceptons les paiements par carte bancaire, mobile money (Orange Money, MTN Mobile Money), et en espèces directement au chauffeur.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="hover:text-zempro-red">Comment annuler une réservation ?</AccordionTrigger>
                  <AccordionContent>
                    Vous pouvez annuler votre réservation via l'application ou le site web jusqu'à 5 minutes avant l'heure prévue sans frais. Des frais d'annulation peuvent s'appliquer après ce délai.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <h2 className="text-2xl font-bold mb-8">Transport de marchandises</h2>
              <Accordion type="single" collapsible className="mb-12">
                <AccordionItem value="item-4">
                  <AccordionTrigger className="hover:text-zempro-red">Quels types de marchandises pouvez-vous transporter ?</AccordionTrigger>
                  <AccordionContent>
                    Nous transportons la plupart des marchandises non dangereuses: colis, équipements, produits alimentaires, meubles, etc. Pour les articles de grande taille ou spéciaux, veuillez nous contacter à l'avance.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger className="hover:text-zempro-red">Y a-t-il une limite de poids ou de taille ?</AccordionTrigger>
                  <AccordionContent>
                    La limite dépend du véhicule disponible. Nos véhicules standards peuvent transporter jusqu'à 500 kg et des dimensions maximales de 2m x 1,5m x 1,5m. Pour des charges plus importantes, nous proposons des véhicules spécialisés.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <h2 className="text-2xl font-bold mb-8">Livraison express</h2>
              <Accordion type="single" collapsible className="mb-12">
                <AccordionItem value="item-6">
                  <AccordionTrigger className="hover:text-zempro-red">Quel est le délai de livraison express ?</AccordionTrigger>
                  <AccordionContent>
                    Notre service de livraison express garantit une livraison dans un délai de 1 à 3 heures après la confirmation de la commande, selon la distance et les conditions de circulation.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-7">
                  <AccordionTrigger className="hover:text-zempro-red">Comment suivre ma livraison ?</AccordionTrigger>
                  <AccordionContent>
                    Vous pouvez suivre votre livraison en temps réel via notre application mobile ou notre site web. Vous recevrez également des notifications par SMS aux étapes clés du processus de livraison.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <h2 className="text-2xl font-bold mb-8">Transport de personnes</h2>
              <Accordion type="single" collapsible>
                <AccordionItem value="item-8">
                  <AccordionTrigger className="hover:text-zempro-red">Combien de personnes peuvent être transportées ?</AccordionTrigger>
                  <AccordionContent>
                    Nos véhicules standards peuvent accueillir jusqu'à 4 passagers. Pour des groupes plus importants, nous proposons des minibus pouvant accueillir jusqu'à 15 personnes.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-9">
                  <AccordionTrigger className="hover:text-zempro-red">Les animaux sont-ils autorisés ?</AccordionTrigger>
                  <AccordionContent>
                    Les petits animaux domestiques sont autorisés s'ils sont transportés dans une cage ou un sac de transport approprié. Veuillez nous informer à l'avance pour que nous puissions vous affecter un chauffeur qui accepte les animaux.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-10">
                  <AccordionTrigger className="hover:text-zempro-red">Proposez-vous des services pour les personnes à mobilité réduite ?</AccordionTrigger>
                  <AccordionContent>
                    Oui, nous disposons de véhicules adaptés aux personnes à mobilité réduite. Veuillez spécifier vos besoins lors de la réservation pour que nous puissions vous fournir un véhicule approprié.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
