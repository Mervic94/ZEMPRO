
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDate } from '@/utils/dashboardUtils';

const ClientRides = () => {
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

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle>Historique des trajets</CardTitle>
            <Button>Réserver un nouveau trajet</Button>
          </div>
        </CardHeader>
        <CardContent>
          {historyLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Trajet</TableHead>
                  <TableHead>Chauffeur</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rideHistory && rideHistory.length > 0 ? (
                  rideHistory.map((ride) => (
                    <TableRow key={ride.id}>
                      <TableCell>{formatDate(ride.created_at)}</TableCell>
                      <TableCell>
                        <div className="font-medium">{ride.pickup_location}</div>
                        <div className="text-muted-foreground">→ {ride.dropoff_location}</div>
                      </TableCell>
                      <TableCell>{ride.drivers?.full_name || "N/A"}</TableCell>
                      <TableCell>{Number(ride.price).toLocaleString('fr-FR')} FCFA</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 text-xs">
                          {ride.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      Aucun trajet effectué
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card className="mt-8">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle>Trajets programmés</CardTitle>
            <Button>Programmer un trajet</Button>
          </div>
        </CardHeader>
        <CardContent>
          {scheduledLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date prévue</TableHead>
                  <TableHead>Trajet</TableHead>
                  <TableHead>Chauffeur</TableHead>
                  <TableHead>Prix estimé</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scheduledRides && scheduledRides.length > 0 ? (
                  scheduledRides.map((ride) => (
                    <TableRow key={ride.id}>
                      <TableCell>{formatDate(ride.scheduled_time)}</TableCell>
                      <TableCell>
                        <div className="font-medium">{ride.pickup_location}</div>
                        <div className="text-muted-foreground">→ {ride.dropoff_location}</div>
                      </TableCell>
                      <TableCell>{ride.drivers?.full_name || "Non assigné"}</TableCell>
                      <TableCell>{Number(ride.estimated_price).toLocaleString('fr-FR')} FCFA</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 text-xs">
                          {ride.status}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">Annuler</Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      Aucun trajet programmé
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
};

export default ClientRides;
