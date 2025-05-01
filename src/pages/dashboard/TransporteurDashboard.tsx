
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, MapPin, Truck, ShoppingCart, Navigation } from 'lucide-react';

// Import refactored dashboard components
import TransporterOverview from '@/components/dashboard/transporter/TransporterOverview';
import TransporterRides from '@/components/dashboard/transporter/TransporterRides';
import TransporterVehicle from '@/components/dashboard/transporter/TransporterVehicle';
import TransporterDeliveries from '@/components/dashboard/transporter/TransporterDeliveries';
import TransporterRadar from '@/components/dashboard/transporter/TransporterRadar';

const TransporteurDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-zempro-blue py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Tableau de bord transporteur</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Gérez vos trajets et suivez votre activité
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container-custom">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 max-w-3xl mx-auto mb-8">
                <TabsTrigger value="overview" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Aperçu</span>
                </TabsTrigger>
                <TabsTrigger value="rides" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Mes trajets</span>
                </TabsTrigger>
                <TabsTrigger value="vehicle" className="flex items-center gap-2">
                  <Truck className="h-4 w-4" />
                  <span>Mon véhicule</span>
                </TabsTrigger>
                <TabsTrigger value="deliveries" className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Livraisons</span>
                </TabsTrigger>
                <TabsTrigger value="radar" className="flex items-center gap-2">
                  <Navigation className="h-4 w-4" />
                  <span>Radar</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <TransporterOverview />
              </TabsContent>

              <TabsContent value="rides">
                <TransporterRides />
              </TabsContent>

              <TabsContent value="vehicle">
                <TransporterVehicle />
              </TabsContent>

              <TabsContent value="deliveries">
                <TransporterDeliveries />
              </TabsContent>

              <TabsContent value="radar">
                <TransporterRadar />
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TransporteurDashboard;
