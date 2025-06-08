
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DashboardOverview from '@/components/dashboard/client/DashboardOverview';
import ClientRides from '@/components/dashboard/client/ClientRides';
import ClientPayments from '@/components/dashboard/client/ClientPayments';
import ClientShop from '@/components/dashboard/client/ClientShop';
import RideBookingForm from '@/components/ride/RideBookingForm';
import RideTracking from '@/components/ride/RideTracking';
import NotificationSystem from '@/components/notifications/NotificationSystem';
import { useRealtimeUpdates } from '@/hooks/useRealtimeUpdates';

const ClientDashboard = () => {
  // Activer les mises à jour en temps réel
  useRealtimeUpdates();

  return (
    <div className="min-h-screen bg-gray-50">
      <NotificationSystem />
      <div className="container-custom py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tableau de bord Client
          </h1>
          <p className="text-gray-600">
            Gérez vos courses, paiements et commandes
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Aperçu</TabsTrigger>
            <TabsTrigger value="book-ride">Réserver</TabsTrigger>
            <TabsTrigger value="tracking">Suivi</TabsTrigger>
            <TabsTrigger value="rides">Mes courses</TabsTrigger>
            <TabsTrigger value="payments">Paiements</TabsTrigger>
            <TabsTrigger value="shop">Boutique</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <DashboardOverview />
          </TabsContent>

          <TabsContent value="book-ride">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RideBookingForm />
              <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Carte de réservation</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tracking">
            <RideTracking />
          </TabsContent>

          <TabsContent value="rides">
            <ClientRides />
          </TabsContent>

          <TabsContent value="payments">
            <ClientPayments />
          </TabsContent>

          <TabsContent value="shop">
            <ClientShop />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ClientDashboard;
