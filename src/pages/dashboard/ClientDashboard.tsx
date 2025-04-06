import React, { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Clock, Calendar, CreditCard, History, MessageCircle, Navigation, DollarSign, ShoppingCart } from 'lucide-react';
import { ClientRadarMap } from '@/components/maps/ClientRadarMap';
import { MessagingPanel } from '@/components/messaging/MessagingPanel';

const ClientDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSearchingDrivers, setIsSearchingDrivers] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('mtn_money');
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [messageText, setMessageText] = useState('');
  const [currentDriverChat, setCurrentDriverChat] = useState(null);
  const [isWalletDialogOpen, setIsWalletDialogOpen] = useState(false);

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

  // Fetcher pour les articles de la boutique
  const { data: shopItems, isLoading: shopLoading } = useQuery({
    queryKey: ['shopItems'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('shop_items')
        .select('*')
        .order('name', { ascending: true });
      
      if (error) {
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les articles de la boutique",
          variant: "destructive",
        });
        return [];
      }
      
      // Si la table n'existe pas encore, renvoyer des données fictives
      return data || [
        { id: 1, name: 'Colis Standard', description: 'Livraison de colis jusqu\'à 5kg', price: 2500, image_url: '/placeholder.svg' },
        { id: 2, name: 'Colis Volumineux', description: 'Livraison de colis de 5kg à 20kg', price: 5000, image_url: '/placeholder.svg' },
        { id: 3, name: 'Livraison Express', description: 'Livraison en moins de 2 heures', price: 3500, image_url: '/placeholder.svg' },
        { id: 4, name: 'Livraison Alimentaire', description: 'Livraison de repas et denrées alimentaires', price: 1500, image_url: '/placeholder.svg' }
      ];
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

  // Démarrer la recherche de transporteurs
  const startDriverSearch = () => {
    setIsSearchingDrivers(true);
    toast({
      title: "Recherche de transporteurs",
      description: "Nous recherchons les transporteurs disponibles dans votre zone...",
    });
  };

  // Arrêter la recherche de transporteurs
  const stopDriverSearch = () => {
    setIsSearchingDrivers(false);
    toast({
      title: "Recherche arrêtée",
      description: "La recherche de transporteurs a été arrêtée.",
    });
  };

  // Recharger le portefeuille
  const handleRechargeWallet = () => {
    const amount = parseFloat(rechargeAmount);
    if (!amount || amount <= 0) {
      toast({
        title: "Erreur",
        description: "Veuillez entrer un montant valide.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Rechargement en cours",
      description: `Redirection vers ${selectedPaymentMethod} pour un rechargement de ${amount} FCFA...`,
    });

    // Simuler un rechargement réussi après un délai
    setTimeout(() => {
      toast({
        title: "Rechargement réussi",
        description: `Votre portefeuille a été rechargé de ${amount} FCFA.`,
      });
      setIsWalletDialogOpen(false);
      setRechargeAmount('');
    }, 2000);
  };

  // Envoyer un message
  const sendMessage = () => {
    if (!messageText.trim() || !currentDriverChat) return;

    toast({
      title: "Message envoyé",
      description: "Votre message a été envoyé au transporteur.",
    });

    setMessageText('');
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
              <TabsList className="grid w-full grid-cols-5 max-w-3xl mx-auto mb-8">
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
                <TabsTrigger value="search" className="flex items-center gap-2">
                  <Navigation className="h-4 w-4" />
                  <span>Recherche</span>
                </TabsTrigger>
                <TabsTrigger value="shop" className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Boutique</span>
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
                <Card className="mb-8">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <CardTitle>Mon portefeuille</CardTitle>
                      <Dialog open={isWalletDialogOpen} onOpenChange={setIsWalletDialogOpen}>
                        <DialogTrigger asChild>
                          <Button>Recharger mon portefeuille</Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Recharger mon portefeuille</DialogTitle>
                            <DialogDescription>
                              Choisissez votre méthode de paiement et entrez le montant à recharger.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Méthode de paiement</label>
                              <Select value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choisir une méthode de paiement" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="mtn_money">MTN Mobile Money</SelectItem>
                                  <SelectItem value="moov_money">Moov Money</SelectItem>
                                  <SelectItem value="celtiis_cash">Celtiis Cash</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Montant (FCFA)</label>
                              <Input 
                                type="number" 
                                placeholder="Entrez le montant" 
                                value={rechargeAmount}
                                onChange={(e) => setRechargeAmount(e.target.value)}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" onClick={() => setIsWalletDialogOpen(false)}>Annuler</Button>
                            <Button onClick={handleRechargeWallet}>Procéder au paiement</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                    <CardDescription>
                      Solde actuel: <span className="font-bold">25 000 FCFA</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium flex items-center">
                              <img src="/placeholder.svg" alt="MTN Money" className="w-5 h-5 mr-2" />
                              MTN Mobile Money
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <Button variant="outline" className="w-full" onClick={() => {
                              setSelectedPaymentMethod('mtn_money');
                              setIsWalletDialogOpen(true);
                            }}>Recharger</Button>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium flex items-center">
                              <img src="/placeholder.svg" alt="Moov Money" className="w-5 h-5 mr-2" />
                              Moov Money
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <Button variant="outline" className="w-full" onClick={() => {
                              setSelectedPaymentMethod('moov_money');
                              setIsWalletDialogOpen(true);
                            }}>Recharger</Button>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium flex items-center">
                              <img src="/placeholder.svg" alt="Celtiis Cash" className="w-5 h-5 mr-2" />
                              Celtiis Cash
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <Button variant="outline" className="w-full" onClick={() => {
                              setSelectedPaymentMethod('celtiis_cash');
                              setIsWalletDialogOpen(true);
                            }}>Recharger</Button>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </CardContent>
                </Card>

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

              <TabsContent value="search">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <Card className="mb-8">
                      <CardHeader>
                        <CardTitle>Radar de recherche de transporteurs</CardTitle>
                        <CardDescription>Recherchez les transporteurs disponibles dans votre zone</CardDescription>
                      </CardHeader>
                      <CardContent className="h-[400px] relative">
                        <ClientRadarMap isActive={isSearchingDrivers} />
                        <div className="absolute bottom-4 right-4 flex gap-2">
                          {!isSearchingDrivers ? (
                            <Button onClick={startDriverSearch}>Démarrer la recherche</Button>
                          ) : (
                            <Button variant="destructive" onClick={stopDriverSearch}>Arrêter la recherche</Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <Card>
                      <CardHeader>
                        <CardTitle>Messagerie</CardTitle>
                        <CardDescription>Communiquez avec vos transporteurs</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <MessagingPanel 
                          currentChat={currentDriverChat}
                          onSelectChat={setCurrentDriverChat}
                          messageText={messageText}
                          onMessageChange={setMessageText}
                          onSendMessage={sendMessage}
                        />
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="shop">
                <Card className="mb-8">
                  <CardHeader>
                    <CardTitle>Boutique de livraisons</CardTitle>
                    <CardDescription>Commandez une livraison de marchandises</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {shopLoading ? (
                        Array(6).fill(0).map((_, i) => (
                          <Card key={i} className="overflow-hidden">
                            <Skeleton className="h-40 w-full" />
                            <CardContent className="p-4">
                              <Skeleton className="h-4 w-3/4 mb-2" />
                              <Skeleton className="h-4 w-full mb-4" />
                              <Skeleton className="h-8 w-full" />
                            </CardContent>
                          </Card>
                        ))
                      ) : shopItems?.map((item) => (
                        <Card key={item.id} className="overflow-hidden">
                          <div className="h-40 bg-gray-100 relative">
                            <img 
                              src={item.image_url || '/placeholder.svg'} 
                              alt={item.name} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                            <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                            <div className="flex items-center justify-between mb-4">
                              <span className="font-bold">{item.price.toLocaleString('fr-FR')} FCFA</span>
                            </div>
                            <Button className="w-full">Commander</Button>
                          </CardContent>
                        </Card>
                      ))}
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

export default ClientDashboard;
