
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import TransporterOverview from '@/components/dashboard/transporter/TransporterOverview';
import AvailableRides from '@/components/dashboard/transporter/AvailableRides';
import TransporterRides from '@/components/dashboard/transporter/TransporterRides';
import TransporterDeliveries from '@/components/dashboard/transporter/TransporterDeliveries';
import TransporterVehicle from '@/components/dashboard/transporter/TransporterVehicle';
import NotificationSystem from '@/components/notifications/NotificationSystem';
import { useRealtimeUpdates } from '@/hooks/useRealtimeUpdates';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useDriverStatus } from '@/hooks/useDriverStatus';
import { Loader2 } from 'lucide-react';

const TransporterDashboard = () => {
  useRealtimeUpdates();
  const { isOnline, toggleStatus, isLoading } = useDriverStatus();

  return (
    <div className="min-h-screen bg-gray-50">
      <NotificationSystem />
      <div className="container-custom py-8">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Tableau de bord Transporteur
            </h1>
            <p className="text-gray-600">
              Gérez vos courses et votre disponibilité.
            </p>
          </div>
          <div className="flex items-center space-x-2 p-4 border rounded-lg bg-white shadow-sm">
            <Label htmlFor="online-status" className="text-lg font-medium flex-shrink-0">
              Mon statut
            </Label>
            {isLoading ? (
                <Loader2 className="h-6 w-6 animate-spin text-zempro-green" />
            ) : (
                <Switch
                    id="online-status"
                    checked={isOnline}
                    onCheckedChange={toggleStatus}
                    disabled={isLoading}
                />
            )}
            <span className={`font-semibold ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
              {isOnline ? 'En ligne' : 'Hors ligne'}
            </span>
          </div>
        </div>

        <Tabs defaultValue="available-rides" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5">
            <TabsTrigger value="available-rides">Disponibles</TabsTrigger>
            <TabsTrigger value="overview">Aperçu</TabsTrigger>
            <TabsTrigger value="my-rides">Mes courses</TabsTrigger>
            <TabsTrigger value="deliveries">Livraisons</TabsTrigger>
            <TabsTrigger value="vehicle">Véhicule</TabsTrigger>
          </TabsList>

          <TabsContent value="available-rides">
            {isOnline ? (
              <AvailableRides />
            ) : (
              <div className="text-center py-16 bg-white rounded-lg border">
                <h3 className="text-xl font-semibold">Vous êtes hors ligne</h3>
                <p className="text-gray-500 mt-2">
                  Passez en ligne pour voir les courses disponibles.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="overview">
            <TransporterOverview />
          </TabsContent>
          
          <TabsContent value="my-rides">
            <TransporterRides />
          </TabsContent>
          
          <TabsContent value="deliveries">
            <TransporterDeliveries />
          </TabsContent>
          
          <TabsContent value="vehicle">
            <TransporterVehicle />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TransporterDashboard;
