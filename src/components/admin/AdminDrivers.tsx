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
import { Eye, Search, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Database } from '@/integrations/supabase/types';

type DriverStatus = Database["public"]["Enums"]["driver_status"];

const AdminDrivers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewDriverId, setViewDriverId] = useState<string | null>(null);
  const { toast } = useToast();
  
  const { data: drivers, isLoading: driversLoading, refetch: refetchDrivers } = useQuery({
    queryKey: ['admin-drivers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('drivers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  const { data: driverDetails, isLoading: detailsLoading } = useQuery({
    queryKey: ['driver-details', viewDriverId],
    enabled: !!viewDriverId,
    queryFn: async () => {
      if (!viewDriverId) return null;

      // Récupérer les informations du chauffeur
      const { data: driver } = await supabase
        .from('drivers')
        .select('*')
        .eq('id', viewDriverId)
        .single();

      if (!driver?.user_id) return { driver, email: 'Non disponible', vehicle: null, rides: [] };

      // Récupérer l'utilisateur associé
      const { data: userProfile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', driver.user_id)
        .single();

      // Récupérer les informations du véhicule
      const { data: vehicle } = await supabase
        .from('vehicles')
        .select('*')
        .eq('driver_id', viewDriverId)
        .single();

      // Récupérer l'historique des trajets
      const { data: rides } = await supabase
        .from('ride_history')
        .select('*')
        .eq('driver_id', viewDriverId)
        .order('created_at', { ascending: false })
        .limit(5);

      return {
        driver,
        email: userProfile?.full_name || 'Non disponible',
        vehicle,
        rides: rides || []
      };
    },
  });

  const filteredDrivers = drivers?.filter(driver => 
    driver.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.status?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: DriverStatus | null) => {
    switch(status) {
      case 'available':
        return <Badge className="bg-green-500">Disponible</Badge>;
      case 'offline':
        return <Badge variant="outline">Hors ligne</Badge>;
      case 'busy':
        return <Badge className="bg-yellow-500">Occupé</Badge>;
      default:
        return <Badge variant="outline">Inconnu</Badge>;
    }
  };

  const updateDriverStatus = async (driverId: string, status: DriverStatus) => {
    try {
      await supabase
        .from('drivers')
        .update({ status })
        .eq('id', driverId);
      
      toast({
        title: "Statut mis à jour",
        description: `Le statut du chauffeur a été changé en ${status}`,
      });
      
      refetchDrivers();
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la mise à jour du statut",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Gestion des Transporteurs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Rechercher un transporteur..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Téléphone</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Note</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {driversLoading ? (
                  Array(5).fill(0).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                      <TableCell><Skeleton className="h-8 w-20" /></TableCell>
                    </TableRow>
                  ))
                ) : filteredDrivers && filteredDrivers.length > 0 ? (
                  filteredDrivers.map((driver) => (
                    <TableRow key={driver.id}>
                      <TableCell>{driver.full_name || "Non renseigné"}</TableCell>
                      <TableCell>{driver.phone || "Non renseigné"}</TableCell>
                      <TableCell>{getStatusBadge(driver.status || 'offline')}</TableCell>
                      <TableCell>{driver.rating?.toFixed(1) || "N/A"} / 5</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setViewDriverId(driver.id)}
                              >
                                <Eye className="h-4 w-4 mr-1" /> Détails
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl">
                              <DialogHeader>
                                <DialogTitle>Détails du transporteur</DialogTitle>
                              </DialogHeader>
                              {detailsLoading ? (
                                <div className="space-y-2 p-4">
                                  <Skeleton className="h-6 w-full" />
                                  <Skeleton className="h-6 w-full" />
                                  <Skeleton className="h-6 w-full" />
                                </div>
                              ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div>
                                    <h3 className="font-bold mb-2">Informations personnelles</h3>
                                    <p><span className="font-medium">Nom:</span> {driverDetails?.driver?.full_name || "Non renseigné"}</p>
                                    <p><span className="font-medium">Email:</span> {driverDetails?.email}</p>
                                    <p><span className="font-medium">Téléphone:</span> {driverDetails?.driver?.phone || "Non renseigné"}</p>
                                    <p><span className="font-medium">Statut:</span> {driverDetails?.driver?.status || "N/A"}</p>
                                    <p><span className="font-medium">Note moyenne:</span> {driverDetails?.driver?.rating?.toFixed(1) || "N/A"} / 5</p>
                                    
                                    <h3 className="font-bold mt-4 mb-2">Véhicule</h3>
                                    {driverDetails?.vehicle ? (
                                      <>
                                        <p><span className="font-medium">Modèle:</span> {driverDetails.vehicle.model}</p>
                                        <p><span className="font-medium">Année:</span> {driverDetails.vehicle.year}</p>
                                        <p><span className="font-medium">Immatriculation:</span> {driverDetails.vehicle.license_plate}</p>
                                        <p><span className="font-medium">Couleur:</span> {driverDetails.vehicle.color}</p>
                                      </>
                                    ) : (
                                      <p className="text-sm text-gray-500">Aucun véhicule enregistré</p>
                                    )}
                                  </div>
                                  <div>
                                    <h3 className="font-bold mb-2">Derniers trajets</h3>
                                    {driverDetails?.rides && driverDetails.rides.length > 0 ? (
                                      <ul className="space-y-2">
                                        {driverDetails.rides.map(ride => (
                                          <li key={ride.id} className="text-sm border-b pb-1">
                                            {ride.pickup_location} → {ride.dropoff_location} | {ride.price} FCFA
                                          </li>
                                        ))}
                                      </ul>
                                    ) : (
                                      <p className="text-sm text-gray-500">Aucun trajet enregistré</p>
                                    )}

                                    <div className="mt-6">
                                      <h3 className="font-bold mb-2">Actions</h3>
                                      <div className="flex space-x-2">
                                        <Button 
                                          variant="outline" 
                                          size="sm"
                                          onClick={() => updateDriverStatus(viewDriverId!, 'available')}
                                        >
                                          <CheckCircle className="h-4 w-4 mr-1" /> Activer
                                        </Button>
                                        <Button 
                                          variant="outline" 
                                          size="sm"
                                          onClick={() => updateDriverStatus(viewDriverId!, 'offline')}
                                        >
                                          <XCircle className="h-4 w-4 mr-1" /> Désactiver
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8">
                      {searchTerm 
                        ? "Aucun résultat trouvé pour votre recherche" 
                        : "Aucun transporteur enregistré"}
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

export default AdminDrivers;
