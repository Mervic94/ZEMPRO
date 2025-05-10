
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Eye, Search, Calendar } from 'lucide-react';
import { formatDate } from '@/utils/dashboardUtils';

const AdminRides = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewRideId, setViewRideId] = useState<string | null>(null);
  
  const { data: rides, isLoading: ridesLoading } = useQuery({
    queryKey: ['admin-rides'],
    queryFn: async () => {
      const { data: ridesHistory, error: historyError } = await supabase
        .from('ride_history')
        .select(`
          *,
          profiles!ride_history_user_id_fkey(full_name, phone),
          drivers(full_name, phone)
        `)
        .order('created_at', { ascending: false });

      if (historyError) throw historyError;

      const { data: scheduledRides, error: scheduledError } = await supabase
        .from('scheduled_rides')
        .select(`
          *,
          profiles!scheduled_rides_user_id_fkey(full_name, phone),
          drivers(full_name, phone)
        `)
        .order('scheduled_time', { ascending: true });

      if (scheduledError) throw scheduledError;

      // Combiner les deux types de trajets
      const allRides = [
        ...(ridesHistory || []).map(ride => ({
          ...ride,
          type: 'history'
        })),
        ...(scheduledRides || []).map(ride => ({
          ...ride,
          type: 'scheduled'
        }))
      ];

      // Trier par date (created_at ou scheduled_time)
      return allRides.sort((a, b) => {
        const dateA = a.type === 'scheduled' ? new Date(a.scheduled_time) : new Date(a.created_at);
        const dateB = b.type === 'scheduled' ? new Date(b.scheduled_time) : new Date(b.created_at);
        return dateB.getTime() - dateA.getTime();
      });
    },
  });

  const { data: rideDetails, isLoading: detailsLoading } = useQuery({
    queryKey: ['ride-details', viewRideId],
    enabled: !!viewRideId,
    queryFn: async () => {
      if (!viewRideId || !rides) return null;
      
      const ride = rides.find(r => r.id === viewRideId);
      if (!ride) return null;
      
      if (ride.type === 'history') {
        // Récupérer les détails du paiement
        const { data: payment } = await supabase
          .from('payments')
          .select('*')
          .eq('ride_id', viewRideId)
          .single();
          
        return { ...ride, payment };
      }
      
      return ride;
    },
  });

  const filteredRides = rides?.filter(ride => {
    const searchLower = searchTerm.toLowerCase();
    const pickupMatch = ride.pickup_location?.toLowerCase().includes(searchLower);
    const dropoffMatch = ride.dropoff_location?.toLowerCase().includes(searchLower);
    const statusMatch = ride.status?.toLowerCase().includes(searchLower);
    const clientMatch = ride.profiles?.full_name?.toLowerCase().includes(searchLower);
    const driverMatch = ride.drivers?.full_name?.toLowerCase().includes(searchLower);
    
    return pickupMatch || dropoffMatch || statusMatch || clientMatch || driverMatch;
  });

  const getStatusBadge = (status: string, type: string) => {
    if (type === 'scheduled') {
      switch(status) {
        case 'pending':
          return <Badge className="bg-yellow-500">En attente</Badge>;
        case 'confirmed':
          return <Badge className="bg-blue-500">Confirmé</Badge>;
        case 'canceled':
          return <Badge className="bg-red-500">Annulé</Badge>;
        default:
          return <Badge variant="outline">{status}</Badge>;
      }
    } else {
      switch(status) {
        case 'completed':
          return <Badge className="bg-green-500">Terminé</Badge>;
        case 'canceled':
          return <Badge className="bg-red-500">Annulé</Badge>;
        default:
          return <Badge variant="outline">{status}</Badge>;
      }
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Gestion des Trajets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Rechercher un trajet..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Itinéraire</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Transporteur</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ridesLoading ? (
                  Array(5).fill(0).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                      <TableCell><Skeleton className="h-8 w-20" /></TableCell>
                    </TableRow>
                  ))
                ) : filteredRides && filteredRides.length > 0 ? (
                  filteredRides.map((ride) => (
                    <TableRow key={ride.id}>
                      <TableCell>{ride.pickup_location} → {ride.dropoff_location}</TableCell>
                      <TableCell>{ride.profiles?.full_name || "Non renseigné"}</TableCell>
                      <TableCell>{ride.drivers?.full_name || "Non assigné"}</TableCell>
                      <TableCell>
                        {ride.type === 'scheduled' 
                          ? <div className="flex items-center text-sm">
                              <Calendar className="h-3 w-3 mr-1 text-blue-500" />
                              {formatDate(ride.scheduled_time)}
                            </div>
                          : formatDate(ride.created_at)
                        }
                      </TableCell>
                      <TableCell>
                        {ride.type === 'scheduled' 
                          ? `${Number(ride.estimated_price).toLocaleString('fr-FR')} FCFA` 
                          : `${Number(ride.price).toLocaleString('fr-FR')} FCFA`
                        }
                      </TableCell>
                      <TableCell>{getStatusBadge(ride.status, ride.type)}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setViewRideId(ride.id)}
                            >
                              <Eye className="h-4 w-4 mr-1" /> Détails
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl">
                            <DialogHeader>
                              <DialogTitle>Détails du trajet</DialogTitle>
                            </DialogHeader>
                            {detailsLoading ? (
                              <div className="space-y-2 p-4">
                                <Skeleton className="h-6 w-full" />
                                <Skeleton className="h-6 w-full" />
                                <Skeleton className="h-6 w-full" />
                              </div>
                            ) : rideDetails ? (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                  <h3 className="font-bold mb-2">Informations du trajet</h3>
                                  <p><span className="font-medium">Type:</span> {rideDetails.type === 'scheduled' ? 'Programmé' : 'Historique'}</p>
                                  <p><span className="font-medium">Départ:</span> {rideDetails.pickup_location}</p>
                                  <p><span className="font-medium">Arrivée:</span> {rideDetails.dropoff_location}</p>
                                  {rideDetails.type === 'scheduled' ? (
                                    <p><span className="font-medium">Date prévue:</span> {formatDate(rideDetails.scheduled_time)}</p>
                                  ) : (
                                    <>
                                      <p><span className="font-medium">Date de début:</span> {rideDetails.start_time ? formatDate(rideDetails.start_time) : 'N/A'}</p>
                                      <p><span className="font-medium">Date de fin:</span> {rideDetails.end_time ? formatDate(rideDetails.end_time) : 'N/A'}</p>
                                    </>
                                  )}
                                  <p><span className="font-medium">Statut:</span> {rideDetails.status}</p>
                                  {rideDetails.type === 'history' && (
                                    <p><span className="font-medium">Distance:</span> {rideDetails.distance} km</p>
                                  )}
                                  <p><span className="font-medium">Prix:</span> {rideDetails.type === 'scheduled' 
                                    ? `${Number(rideDetails.estimated_price).toLocaleString('fr-FR')} FCFA (estimé)` 
                                    : `${Number(rideDetails.price).toLocaleString('fr-FR')} FCFA`
                                  }</p>
                                  {rideDetails.type === 'history' && rideDetails.rating !== null && (
                                    <p><span className="font-medium">Note:</span> {rideDetails.rating}/5</p>
                                  )}
                                </div>
                                <div>
                                  <h3 className="font-bold mb-2">Client</h3>
                                  <p><span className="font-medium">Nom:</span> {rideDetails.profiles?.full_name || 'Non renseigné'}</p>
                                  <p><span className="font-medium">Téléphone:</span> {rideDetails.profiles?.phone || 'Non renseigné'}</p>
                                  
                                  <h3 className="font-bold mt-4 mb-2">Transporteur</h3>
                                  {rideDetails.drivers ? (
                                    <>
                                      <p><span className="font-medium">Nom:</span> {rideDetails.drivers.full_name || 'Non renseigné'}</p>
                                      <p><span className="font-medium">Téléphone:</span> {rideDetails.drivers.phone || 'Non renseigné'}</p>
                                    </>
                                  ) : (
                                    <p className="text-sm text-gray-500">Aucun transporteur assigné</p>
                                  )}
                                  
                                  {rideDetails.type === 'history' && rideDetails.payment && (
                                    <>
                                      <h3 className="font-bold mt-4 mb-2">Paiement</h3>
                                      <p><span className="font-medium">Montant:</span> {Number(rideDetails.payment.amount).toLocaleString('fr-FR')} FCFA</p>
                                      <p><span className="font-medium">Méthode:</span> {rideDetails.payment.payment_method || 'Non spécifié'}</p>
                                      <p><span className="font-medium">Statut:</span> {rideDetails.payment.status}</p>
                                      <p><span className="font-medium">Date:</span> {formatDate(rideDetails.payment.created_at)}</p>
                                    </>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <div className="text-center py-4 text-red-500">
                                Impossible de charger les détails du trajet.
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8">
                      {searchTerm 
                        ? "Aucun résultat trouvé pour votre recherche" 
                        : "Aucun trajet enregistré"}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminRides;
