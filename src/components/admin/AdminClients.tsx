
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/components/ui/use-toast';
import { Eye, Search } from 'lucide-react';

const AdminClients = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewClientId, setViewClientId] = useState<string | null>(null);
  const { toast } = useToast();

  const { data: clients, isLoading: clientsLoading } = useQuery({
    queryKey: ['admin-clients'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      return data || [];
    },
  });

  const { data: clientDetails, isLoading: detailsLoading } = useQuery({
    queryKey: ['client-details', viewClientId],
    enabled: !!viewClientId,
    queryFn: async () => {
      if (!viewClientId) return null;

      // Récupérer les informations du profil
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', viewClientId)
        .single();

      // Récupérer l'email de l'utilisateur depuis auth
      const { data: authData } = await supabase.auth.admin.getUserById(viewClientId);

      // Récupérer l'historique des trajets
      const { data: rides } = await supabase
        .from('ride_history')
        .select('*')
        .eq('user_id', viewClientId)
        .order('created_at', { ascending: false })
        .limit(5);

      // Récupérer l'historique des paiements
      const { data: payments } = await supabase
        .from('payments')
        .select('*')
        .eq('user_id', viewClientId)
        .order('created_at', { ascending: false })
        .limit(5);

      return {
        profile,
        email: authData?.user?.email || 'Non disponible',
        rides: rides || [],
        payments: payments || []
      };
    },
  });

  const filteredClients = clients?.filter(client => 
    client.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.phone?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Gestion des Clients</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Rechercher un client..." 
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
                  <TableHead>Date d'inscription</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clientsLoading ? (
                  Array(5).fill(0).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                      <TableCell><Skeleton className="h-8 w-20" /></TableCell>
                    </TableRow>
                  ))
                ) : filteredClients && filteredClients.length > 0 ? (
                  filteredClients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell>{client.full_name || "Non renseigné"}</TableCell>
                      <TableCell>{client.phone || "Non renseigné"}</TableCell>
                      <TableCell>
                        {client.created_at ? new Date(client.created_at).toLocaleDateString('fr-FR') : "N/A"}
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setViewClientId(client.id)}
                            >
                              <Eye className="h-4 w-4 mr-1" /> Détails
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl">
                            <DialogHeader>
                              <DialogTitle>Détails du client</DialogTitle>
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
                                  <p><span className="font-medium">Nom:</span> {clientDetails?.profile?.full_name || "Non renseigné"}</p>
                                  <p><span className="font-medium">Email:</span> {clientDetails?.email}</p>
                                  <p><span className="font-medium">Téléphone:</span> {clientDetails?.profile?.phone || "Non renseigné"}</p>
                                  <p><span className="font-medium">Date d'inscription:</span> {
                                    clientDetails?.profile?.created_at ? 
                                    new Date(clientDetails.profile.created_at).toLocaleDateString('fr-FR') : 
                                    "N/A"
                                  }</p>
                                </div>
                                <div>
                                  <h3 className="font-bold mb-2">Derniers trajets</h3>
                                  {clientDetails?.rides && clientDetails.rides.length > 0 ? (
                                    <ul className="space-y-2">
                                      {clientDetails.rides.map(ride => (
                                        <li key={ride.id} className="text-sm border-b pb-1">
                                          {ride.pickup_location} → {ride.dropoff_location} | {ride.price} FCFA
                                        </li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p className="text-sm text-gray-500">Aucun trajet enregistré</p>
                                  )}

                                  <h3 className="font-bold mt-4 mb-2">Derniers paiements</h3>
                                  {clientDetails?.payments && clientDetails.payments.length > 0 ? (
                                    <ul className="space-y-2">
                                      {clientDetails.payments.map(payment => (
                                        <li key={payment.id} className="text-sm border-b pb-1">
                                          {payment.amount} FCFA | {new Date(payment.created_at).toLocaleDateString('fr-FR')}
                                        </li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p className="text-sm text-gray-500">Aucun paiement enregistré</p>
                                  )}
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8">
                      {searchTerm 
                        ? "Aucun résultat trouvé pour votre recherche" 
                        : "Aucun client enregistré"}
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

export default AdminClients;
