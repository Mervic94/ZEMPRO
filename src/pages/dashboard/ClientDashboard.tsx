
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { History, MapPin, CreditCard, Navigation, ShoppingCart } from 'lucide-react';

// Import refactored dashboard components
import DashboardOverview from '@/components/dashboard/client/DashboardOverview';
import ClientRides from '@/components/dashboard/client/ClientRides';
import ClientPayments from '@/components/dashboard/client/ClientPayments';
import ClientSearch from '@/components/dashboard/client/ClientSearch';
import ClientShop from '@/components/dashboard/client/ClientShop';

const ClientDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-zempro-blue py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Tableau de bord client</h1>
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
                  <History className="h-4 w-4" />
                  <span>Aperçu</span>
                </TabsTrigger>
                <TabsTrigger value="rides" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Mes trajets</span>
                </TabsTrigger>
                <TabsTrigger value="payments" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  <span>Paiements</span>
                </TabsTrigger>
                <TabsTrigger value="search" className="flex items-center gap-2">
                  <Navigation className="h-4 w-4" />
                  <span>Recherche</span>
                </TabsTrigger>
                <TabsTrigger value="shop" className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Boutique</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <DashboardOverview />
              </TabsContent>

              <TabsContent value="rides">
                <ClientRides />
              </TabsContent>

              <TabsContent value="payments">
                <ClientPayments />
              </TabsContent>

              <TabsContent value="search">
                <ClientSearch />
              </TabsContent>

              <TabsContent value="shop">
                <ClientShop />
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ClientDashboard;
