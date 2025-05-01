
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

const Services = () => {
  const [activeTab, setActiveTab] = useState('overview');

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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
