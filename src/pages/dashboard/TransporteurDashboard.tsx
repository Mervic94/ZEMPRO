
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Clock, Calendar, CreditCard, Truck, User } from 'lucide-react';

const TransporteurDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [statusFilter, setStatusFilter] = useState('all');

  // Fetcher pour l'historique des trajets
  const { data: rideHistory, isLoading: historyLoading } = useQuery({
    queryKey: ['driverRideHistory'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ride_history')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (error) {
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger l'historique des trajets",
          variant: "destructive",
        });
        throw error;
      }
      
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
      
      if (error) {
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les trajets programmés",
          variant: "destructive",
        });
        throw error;
      }
      
      return data || [];
    },
  });

  // Fetcher pour le véhicule
  const { data: vehicle, isLoading: vehicleLoading } = useQuery({
    queryKey: ['driverVehicle'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .limit(1);
      
      if (error) {
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les informations du véhicule",
          variant: "destructive",
        });
        throw error;
      }
      
      return data && data.length > 0 ? data[0] : null;
    },
  });

  // Format date
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  // Filtrer les trajets selon le statut
  const filteredRides = statusFilter === 'all' 
    ? scheduledRides 
    : scheduledRides?.filter(ride => ride.status === statusFilter);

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
              <TabsList className="grid w-full grid-cols-3 max-w-xl mx-auto mb-8">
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
              </TabsList>

              <TabsContent value="overview">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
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
              </TabsContent>

              <TabsContent value="rides">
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
              </TabsContent>

              <TabsContent value="vehicle">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card>
                    <CardHeader>
                      <CardTitle>Informations du véhicule</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {vehicleLoading ? (
                        <div className="space-y-4">
                          <Skeleton className="h-6 w-full" />
                          <Skeleton className="h-6 w-full" />
                          <Skeleton className="h-6 w-full" />
                          <Skeleton className="h-6 w-full" />
                        </div>
                      ) : vehicle ? (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Modèle</p>
                              <p className="font-medium">{vehicle.model}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Année</p>
                              <p className="font-medium">{vehicle.year}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Immatriculation</p>
                              <p className="font-medium">{vehicle.license_plate}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">Couleur</p>
                              <p className="font-medium">{vehicle.color}</p>
                            </div>
                          </div>
                          <div className="pt-4">
                            <Button className="w-full">Mettre à jour les informations</Button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-muted-foreground mb-4">Aucun véhicule enregistré</p>
                          <Button>Ajouter un véhicule</Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Statut</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Statut actuel</p>
                          <Select defaultValue="offline">
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Choisir un statut" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="available">Disponible</SelectItem>
                              <SelectItem value="busy">Occupé</SelectItem>
                              <SelectItem value="offline">Hors ligne</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Station actuelle</p>
                          <Select defaultValue="station1">
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Choisir une station" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="station1">Station Centrale</SelectItem>
                              <SelectItem value="station2">Station Nord</SelectItem>
                              <SelectItem value="station3">Station Sud</SelectItem>
                              <SelectItem value="station4">Station Est</SelectItem>
                              <SelectItem value="station5">Station Ouest</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <Button className="w-full">Mettre à jour le statut</Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="mt-8">
                  <CardHeader>
                    <CardTitle>Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border p-4 rounded-md">
                        <div className="flex items-center gap-3">
                          <User className="h-6 w-6 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Permis de conduire</p>
                            <p className="text-sm text-muted-foreground">Valide jusqu'au 12/05/2025</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50">À jour</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between border p-4 rounded-md">
                        <div className="flex items-center gap-3">
                          <Truck className="h-6 w-6 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Certificat d'immatriculation</p>
                            <p className="text-sm text-muted-foreground">Valide jusqu'au 30/07/2026</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50">À jour</Badge>
                      </div>
                      
                      <div className="flex items-center justify-between border p-4 rounded-md">
                        <div className="flex items-center gap-3">
                          <CreditCard className="h-6 w-6 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Assurance</p>
                            <p className="text-sm text-muted-foreground">Valide jusqu'au 15/03/2025</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50">À jour</Badge>
                      </div>
                      
                      <div className="pt-4">
                        <Button variant="outline" className="w-full">Télécharger un nouveau document</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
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
