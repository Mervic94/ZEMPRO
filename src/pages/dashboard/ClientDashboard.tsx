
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
import { MapPin, Clock, Calendar, CreditCard, History } from 'lucide-react';

const ClientDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Fetcher pour l'historique des trajets
  const { data: rideHistory, isLoading: historyLoading } = useQuery({
    queryKey: ['rideHistory'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('ride_history')
        .select('*, drivers(*)')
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

  // Fetcher pour les paiements
  const { data: payments, isLoading: paymentsLoading } = useQuery({
    queryKey: ['payments'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (error) {
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les paiements",
          variant: "destructive",
        });
        throw error;
      }
      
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
              <TabsList className="grid w-full grid-cols-3 max-w-xl mx-auto mb-8">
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
              </TabsList>

              <TabsContent value="overview">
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
              </TabsContent>

              <TabsContent value="rides">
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
              </TabsContent>

              <TabsContent value="payments">
                <Card>
                  <CardHeader>
                    <CardTitle>Historique des paiements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {paymentsLoading ? (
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
                            <TableHead>Montant</TableHead>
                            <TableHead>Méthode</TableHead>
                            <TableHead>Statut</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {payments && payments.length > 0 ? (
                            payments.map((payment) => (
                              <TableRow key={payment.id}>
                                <TableCell>{formatDate(payment.created_at)}</TableCell>
                                <TableCell className="font-medium">
                                  {Number(payment.amount).toLocaleString('fr-FR')} FCFA
                                </TableCell>
                                <TableCell>{payment.payment_method || "N/A"}</TableCell>
                                <TableCell>
                                  <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 text-xs">
                                    {payment.status}
                                  </span>
                                </TableCell>
                              </TableRow>
                            ))
                          ) : (
                            <TableRow>
                              <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                                Aucun paiement effectué
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                    )}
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

export default ClientDashboard;
