
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/components/ui/use-toast';
import { formatDate } from '@/utils/dashboardUtils';
import { useAuth } from '@/contexts/AuthContext';
import { Tables } from '@/integrations/supabase/types';

const fetchDriverProfile = async (userId: string | undefined): Promise<{ id: string } | null> => {
  if (!userId) return null;
  const { data, error } = await supabase.from('drivers').select('id').eq('user_id', userId).single();
  if (error) {
    console.error("Failed to fetch driver profile for rides", error);
    return null;
  };
  return data;
};

const TransporterRides = () => {
  const [statusFilter, setStatusFilter] = useState('all');
  const { user } = useAuth();

  const { data: driverProfile } = useQuery({
    queryKey: ['driverProfile', user?.id],
    queryFn: () => fetchDriverProfile(user?.id),
    enabled: !!user,
  });

  const { data: activeRide, isLoading: activeRideLoading } = useQuery({
    queryKey: ['driverActiveRide'],
    queryFn: async (): Promise<Tables<'active_rides'> | null> => {
        if (!driverProfile?.id) return null;
        const { data, error } = await supabase
            .from('active_rides')
            .select('*')
            .eq('driver_id', driverProfile.id)
            .in('status', ['driver_assigned', 'driver_arriving', 'in_progress'])
            .maybeSingle();
        if (error) throw error;
        return data;
    },
    enabled: !!driverProfile?.id,
    refetchInterval: 5000,
  });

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

  // Filtrer les trajets selon le statut
  const filteredRides = statusFilter === 'all' 
    ? scheduledRides 
    : scheduledRides?.filter(ride => ride.status === statusFilter);

  // Accepter une course
  const acceptRide = (rideId) => {
    toast({
      title: "Course acceptée",
      description: "Vous avez accepté la course. Contactez le client pour plus de détails.",
    });
  };

  return (
    <>
      {activeRideLoading && (
          <Card className="mb-8"><CardContent className="p-4"><Skeleton className="h-32 w-full" /></CardContent></Card>
      )}
      {activeRide && (
        <Card className="mb-8 border-2 border-zempro-green">
          <CardHeader>
            <CardTitle>Course en cours</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">De</p>
              <p className="font-medium">{activeRide.pickup_location}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">À</p>
              <p className="font-medium">{activeRide.dropoff_location}</p>
            </div>
             <div>
              <p className="text-sm text-muted-foreground">Client</p>
              <p className="font-medium">Client #{activeRide.user_id.substring(0, 8)}</p>
            </div>
            <div className="flex justify-between items-center">
               <Badge variant="default">{activeRide.status}</Badge>
               <Button>Démarrer la course</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle>Trajets à venir</CardTitle>
            <div className="flex gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrer par statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="pending">En attente</SelectItem>
                  <SelectItem value="confirmed">Confirmés</SelectItem>
                  <SelectItem value="completed">Terminés</SelectItem>
                  <SelectItem value="cancelled">Annulés</SelectItem>
                </SelectContent>
              </Select>
            </div>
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
                  <TableHead>Client</TableHead>
                  <TableHead>Rémunération</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRides && filteredRides.length > 0 ? (
                  filteredRides.map((ride) => (
                    <TableRow key={ride.id}>
                      <TableCell>{formatDate(ride.scheduled_time)}</TableCell>
                      <TableCell>
                        <div className="font-medium">{ride.pickup_location}</div>
                        <div className="text-muted-foreground">→ {ride.dropoff_location}</div>
                      </TableCell>
                      <TableCell>Client #{ride.user_id.substring(0, 8)}</TableCell>
                      <TableCell>{Number(ride.estimated_price).toLocaleString('fr-FR')} FCFA</TableCell>
                      <TableCell>
                        <Badge variant={ride.status === 'pending' ? 'outline' : 'default'}>
                          {ride.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {ride.status === 'pending' && (
                          <Button size="sm" className="mr-2">Accepter</Button>
                        )}
                        {ride.status === 'confirmed' && (
                          <Button size="sm" className="mr-2">Démarrer</Button>
                        )}
                        {ride.status === 'completed' && (
                          <Button size="sm" variant="outline" className="mr-2">Détails</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      Aucun trajet trouvé
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Historique des trajets</CardTitle>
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
                  <TableHead>Distance</TableHead>
                  <TableHead>Rémunération</TableHead>
                  <TableHead>Note</TableHead>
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
                      <TableCell>{ride.distance} km</TableCell>
                      <TableCell>{Number(ride.price).toLocaleString('fr-FR')} FCFA</TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <span className="text-yellow-500 mr-1">★</span>
                          <span>{ride.rating || 'N/A'}</span>
                        </div>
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
    </>
  );
};

export default TransporterRides;
