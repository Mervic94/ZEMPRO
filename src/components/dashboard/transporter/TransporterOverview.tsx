
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock } from 'lucide-react';
import { formatDate } from '@/utils/dashboardUtils';

const TransporterOverview = () => {
  // Fetcher pour l'historique des trajets
  const { data: rideHistory, isLoading: historyLoading } = useQuery({
    queryKey: ['driverRideHistory'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ride_history')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (error) throw error;
      return data || [];
    },
  });

  // Fetcher pour les trajets à venir
  const { data: scheduledRides, isLoading: scheduledLoading } = useQuery({
    queryKey: ['driverScheduledRides'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('scheduled_rides')
        .select('*')
        .order('scheduled_time', { ascending: true })
        .limit(10);
      
      if (error) throw error;
      return data || [];
    },
  });

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Trajets effectués</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {historyLoading ? <Skeleton className="h-8 w-16" /> : rideHistory?.length || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">+5 trajets cette semaine</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Revenus totaux</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {historyLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                `${rideHistory?.reduce((total, ride) => total + Number(ride.price), 0).toLocaleString('fr-FR')} FCFA`
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">+18% ce mois-ci</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Note moyenne</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {historyLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                rideHistory && rideHistory.length > 0 ? 
                  (rideHistory.reduce((total, ride) => total + (ride.rating || 0), 0) / rideHistory.filter(ride => ride.rating).length).toFixed(1) + '/5' 
                  : 'N/A'
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Basée sur {rideHistory?.filter(ride => ride.rating).length || 0} évaluations</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Trajets à venir</CardTitle>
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
                      <Badge variant={ride.status === 'pending' ? 'outline' : 'default'}>
                        {ride.status}
                      </Badge>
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

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Derniers trajets effectués</CardTitle>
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
                      <div className="flex items-center justify-end gap-1 mt-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm">{ride.rating || 'N/A'}</span>
                      </div>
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
      </div>
    </>
  );
};

export default TransporterOverview;
