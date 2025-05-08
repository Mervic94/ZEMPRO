import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServicesTabs from '@/components/ServicesTabs';
import ServicePricing from '@/components/ServicePricing';
import ServiceStations from '@/components/ServiceStations';
import ServiceDetails from '@/components/ServiceDetails';
import AppPreviewCarousel from '@/components/AppPreviewCarousel';
import { Button } from '@/components/ui/button';

const Services = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const appSlides = [
    {
      title: "Services ZEMPRO",
      description: "Tous nos services dans votre poche",
      imageSrc: "https://images.unsplash.com/photo-1516131206008-dd041a9764fd?q=80&w=360&auto=format&fit=crop"
    },
    {
      title: "Réservation facile",
      description: "Commandez en quelques clics",
      imageSrc: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=360&auto=format&fit=crop"
    },
    {
      title: "Suivi en temps réel",
      description: "Suivez votre commande",
      imageSrc: "https://images.unsplash.com/photo-1526400473556-aac12354f3db?q=80&w=360&auto=format&fit=crop"
    }
  ];

  // Fetch pricing zones from Supabase
  const { data: pricingZones, isLoading: pricingLoading } = useQuery({
    queryKey: ['pricingZones'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('pricing_zones')
        .select('*');
      
      if (error) {
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les données de tarification",
          variant: "destructive",
        });
        throw error;
      }
      
      return data || [];
    },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-zempro-green py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Nos Services</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Des solutions de transport et de logistique adaptées à tous vos besoins professionnels et personnels.
            </p>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container-custom">
            <ServicesTabs activeTab={activeTab} setActiveTab={setActiveTab} />
            
            <div className="mt-8">
              {activeTab === 'overview' && <ServiceDetails />}
              {activeTab === 'pricing' && <ServicePricing pricingZones={pricingZones || []} isLoading={pricingLoading} />}
              {activeTab === 'stations' && <ServiceStations />}
            </div>

            <div className="mt-20 py-12 bg-gray-50 rounded-lg">
              <div className="container-custom">
                <h2 className="text-2xl font-bold text-center mb-10">Téléchargez notre application mobile</h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Tous nos services dans votre poche</h3>
                    <p className="text-gray-600 mb-6">
                      Tél��chargez l'application ZEMPRO pour accéder à tous nos services à tout moment. Réservez un transport, suivez votre livraison, consultez vos factures et bien plus encore.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button className="bg-black text-white hover:bg-gray-800">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/1200px-Download_on_the_App_Store_Badge.svg.png" alt="App Store" className="h-8" />
                      </Button>
                      <Button className="bg-black text-white hover:bg-gray-800">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/1200px-Google_Play_Store_badge_EN.svg.png" alt="Google Play" className="h-8" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="w-64 h-[500px] bg-black rounded-[40px] border-[8px] border-gray-800 shadow-xl relative z-10 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-zempro-green to-zempro-darkGray opacity-30"></div>
                        <div className="absolute inset-0 flex flex-col items-center justify-start pt-8">
                          <div className="w-16 h-1 rounded-full bg-gray-700 mb-4"></div>
                          <AppPreviewCarousel slides={appSlides} />
                        </div>
                      </div>
                      <div className="absolute top-10 -right-6 transform rotate-12 w-64 h-[500px] bg-zempro-gold/20 rounded-[40px] border-[8px] border-zempro-gold/10"></div>
                      <div className="absolute top-20 -left-6 transform -rotate-12 w-64 h-[500px] bg-zempro-green/20 rounded-[40px] border-[8px] border-zempro-green/10"></div>
                    </div>
                  </div>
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

export default Services;
