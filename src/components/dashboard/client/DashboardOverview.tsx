
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate } from '@/utils/dashboardUtils';
import { Calendar, History } from 'lucide-react';

const DashboardOverview = () => {
  // Fetcher pour l'historique des trajets
  const { data: rideHistory, isLoading: historyLoading } = useQuery({
    queryKey: ['rideHistory'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ride_history')
        .select('*, drivers(*)')
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (error) throw error;
      return data || [];
    },
  });

  // Fetcher pour les paiements
  const { data: payments, isLoading: paymentsLoading } = useQuery({
    queryKey: ['payments'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (error) throw error;
      return data || [];
    },
  });

  // Fetcher pour les trajets programmés
  const { data: scheduledRides, isLoading: scheduledLoading } = useQuery({
    queryKey: ['scheduledRides'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('scheduled_rides')
        .select('*, drivers(*)')
        .order('scheduled_time', { ascending: true })
        .limit(10);
      
      if (error) throw error;
      return data || [];
    },
  });

  // Use raw fetch data for dummy shop_items since they're not yet in the TypeScript types
  const { data: shopItemsData } = useQuery({
    queryKey: ['shopItems'],
    queryFn: async () => {
      // Using a fetch request instead of supabase client until types are updated
      const response = await fetch(`https://lxfsftdjlosgvuzzttdr.supabase.co/rest/v1/shop_items?select=*`, {
        headers: {
          'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4ZnNmdGRqbG9zZ3Z1enp0dGRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI3MjI3ODUsImV4cCI6MjA1ODI5ODc4NX0.tvLKEv5VrzzsdN0ycUnLqRbCLwl6AfZjJ2ZP01P-yWY'
        }
      });
      const data = await response.json();
      return data || [];
    },
  });

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total des trajets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {historyLoading ? <Skeleton className="h-8 w-16" /> : rideHistory?.length || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">+2 trajets cette semaine</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Prochain trajet</CardTitle>
          </CardHeader>
          <CardContent>
            {scheduledLoading ? (
              <Skeleton className="h-8 w-full" />
            ) : scheduledRides && scheduledRides.length > 0 ? (
              <div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-semibold">{formatDate(scheduledRides[0].scheduled_time)}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1 truncate">
                  {scheduledRides[0].pickup_location} → {scheduledRides[0].dropoff_location}
                </p>
              </div>
            ) : (
              <div className="text-muted-foreground">Aucun trajet programmé</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Dépenses totales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {paymentsLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                `${payments?.reduce((total, payment) => total + Number(payment.amount), 0).toLocaleString('fr-FR')} FCFA`
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Depuis votre inscription</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Derniers trajets</CardTitle>
          </CardHeader>
          <CardContent>
            {historyLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : rideHistory && rideHistory.length > 0 ? (
              <div className="space-y-4">
                {rideHistory.slice(0, 5).map((ride) => (
                  <div key={ride.id} className="flex justify-between items-start border-b pb-3">
                    <div>
                      <p className="font-medium">{ride.pickup_location} → {ride.dropoff_location}</p>
                      <p className="text-sm text-muted-foreground">{formatDate(ride.created_at)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{Number(ride.price).toLocaleString('fr-FR')} FCFA</p>
                      <p className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 inline-block">{ride.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Aucun trajet effectué
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Trajets programmés</CardTitle>
          </CardHeader>
          <CardContent>
            {scheduledLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : scheduledRides && scheduledRides.length > 0 ? (
              <div className="space-y-4">
                {scheduledRides.slice(0, 5).map((ride) => (
                  <div key={ride.id} className="flex justify-between items-start border-b pb-3">
                    <div>
                      <p className="font-medium">{ride.pickup_location} → {ride.dropoff_location}</p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        <span>{formatDate(ride.scheduled_time)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{Number(ride.estimated_price).toLocaleString('fr-FR')} FCFA</p>
                      <p className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-800 inline-block">{ride.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                Aucun trajet programmé
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default DashboardOverview;
