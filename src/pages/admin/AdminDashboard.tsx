
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { formatDate } from '@/utils/dashboardUtils';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Users, Truck, Clock, Database, Settings, Package, CreditCard, ShoppingBag } from 'lucide-react';
import AdminOrders from '@/components/admin/AdminOrders';
import { Skeleton } from '@/components/ui/skeleton';
import AdminClients from '@/components/admin/AdminClients';
import AdminDrivers from '@/components/admin/AdminDrivers';
import AdminRides from '@/components/admin/AdminRides';
import AdminSettings from '@/components/admin/AdminSettings';
import AdminDeliveries from '@/components/admin/AdminDeliveries';
import AdminPayments from '@/components/admin/AdminPayments';
import CRMDashboard from '@/components/admin/crm/CRMDashboard';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Récupérer les statistiques pour le tableau de bord
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      // Récupérer le nombre de clients (profiles)
      const { count: clientsCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true });

      // Récupérer le nombre de transporteurs
      const { count: driversCount } = await supabase
        .from('drivers')
        .select('*', { count: 'exact', head: true });

      // Récupérer le nombre de trajets
      const { count: ridesCount } = await supabase
        .from('ride_history')
        .select('*', { count: 'exact', head: true });

      // Récupérer le total des paiements
      const { data: payments } = await supabase
        .from('payments')
        .select('amount');

      const totalPayments = payments?.reduce((sum, payment) => sum + Number(payment.amount), 0) || 0;

      return {
        clientsCount,
        driversCount,
        ridesCount,
        totalPayments
      };
    },
  });

  // Récupérer les derniers trajets
  const { data: latestRides, isLoading: ridesLoading } = useQuery({
    queryKey: ['admin-latest-rides'],
    queryFn: async () => {
      const { data } = await supabase
        .from('ride_history')
        .select(`
          *,
          drivers(*)
        `)
        .order('created_at', { ascending: false })
        .limit(5);
        
      return data || [];
    },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-gradient-to-r from-zempro-blue to-blue-700 py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Administration ZEMPRO</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Gérez l'ensemble de la plateforme et suivez les activités
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container-custom">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-9 max-w-6xl mx-auto mb-8">
                <TabsTrigger value="overview" className="flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  <span className="hidden md:inline">Vue d'ensemble</span>
                </TabsTrigger>
                <TabsTrigger value="clients" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span className="hidden md:inline">Clients</span>
                </TabsTrigger>
                <TabsTrigger value="drivers" className="flex items-center gap-2">
                  <Truck className="h-4 w-4" />
                  <span className="hidden md:inline">Transporteurs</span>
                </TabsTrigger>
                <TabsTrigger value="rides" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span className="hidden md:inline">Trajets</span>
                </TabsTrigger>
                <TabsTrigger value="deliveries" className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  <span className="hidden md:inline">Livraisons</span>
                </TabsTrigger>
                <TabsTrigger value="payments" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  <span className="hidden md:inline">Paiements</span>
                </TabsTrigger>
                <TabsTrigger value="orders" className="flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  <span className="hidden md:inline">Commandes</span>
                </TabsTrigger>
                <TabsTrigger value="crm" className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span className="hidden md:inline">CRM</span>
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" />
                  <span className="hidden md:inline">Paramètres</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {statsLoading ? <Skeleton className="h-8 w-16" /> : stats?.clientsCount || 0}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Utilisateurs enregistrés</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Total Transporteurs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {statsLoading ? <Skeleton className="h-8 w-16" /> : stats?.driversCount || 0}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Chauffeurs actifs</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Total Trajets</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {statsLoading ? <Skeleton className="h-8 w-16" /> : stats?.ridesCount || 0}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Tous les trajets effectués</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Total Revenus</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {statsLoading ? (
                          <Skeleton className="h-8 w-24" />
                        ) : (
                          `${Number(stats?.totalPayments || 0).toLocaleString('fr-FR')} FCFA`
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Tous paiements confondus</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold">Derniers Trajets</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {ridesLoading ? (
                        <div className="space-y-2">
                          <Skeleton className="h-12 w-full" />
                          <Skeleton className="h-12 w-full" />
                          <Skeleton className="h-12 w-full" />
                        </div>
                      ) : latestRides && latestRides.length > 0 ? (
                        <div className="space-y-4">
                          {latestRides.map((ride) => (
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
                      <CardTitle className="text-lg font-semibold">Statistiques de la Plateforme</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px] flex items-center justify-center">
                        <p className="text-muted-foreground">Les statistiques détaillées seront bientôt disponibles</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="clients">
                <AdminClients />
              </TabsContent>

              <TabsContent value="drivers">
                <AdminDrivers />
              </TabsContent>

              <TabsContent value="rides">
                <AdminRides />
              </TabsContent>

              <TabsContent value="deliveries">
                <AdminDeliveries />
              </TabsContent>

              <TabsContent value="payments">
                <AdminPayments />
              </TabsContent>

              <TabsContent value="orders">
                <AdminOrders />
              </TabsContent>

              <TabsContent value="crm">
                <CRMDashboard />
              </TabsContent>

              <TabsContent value="settings">
                <AdminSettings />
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
