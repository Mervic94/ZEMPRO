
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
import { Eye, Search, Package } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { formatDate } from '@/utils/dashboardUtils';

const AdminDeliveries = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewDeliveryId, setViewDeliveryId] = useState<string | null>(null);
  const { toast } = useToast();
  
  const { data: deliveries, isLoading: deliveriesLoading } = useQuery({
    queryKey: ['admin-deliveries'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('deliveries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  const filteredDeliveries = deliveries?.filter(delivery => {
    const searchLower = searchTerm.toLowerCase();
    return (
      delivery.client_name?.toLowerCase().includes(searchLower) ||
      delivery.pickup_address?.toLowerCase().includes(searchLower) ||
      delivery.delivery_address?.toLowerCase().includes(searchLower) ||
      delivery.status?.toLowerCase().includes(searchLower) ||
      delivery.item_description?.toLowerCase().includes(searchLower)
    );
  });

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending':
        return <Badge className="bg-yellow-500">En attente</Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-500">En cours</Badge>;
      case 'delivered':
        return <Badge className="bg-green-500">Livré</Badge>;
      case 'canceled':
        return <Badge className="bg-red-500">Annulé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const updateDeliveryStatus = async (deliveryId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('deliveries')
        .update({ status })
        .eq('id', deliveryId);
        
      if (error) throw error;
      
      toast({
        title: "Statut mis à jour",
        description: `Le statut de la livraison a été changé en ${status}`,
      });
      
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
          <CardTitle className="text-xl">Gestion des Livraisons</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Rechercher une livraison..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Adresses</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Prix</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deliveriesLoading ? (
                  Array(5).fill(0).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-8 w-20" /></TableCell>
                    </TableRow>
                  ))
                ) : filteredDeliveries && filteredDeliveries.length > 0 ? (
                  filteredDeliveries.map((delivery) => (
                    <TableRow key={delivery.id}>
                      <TableCell>{delivery.client_name}</TableCell>
                      <TableCell>
                        <div className="text-xs">
                          <p><span className="font-medium">De:</span> {delivery.pickup_address}</p>
                          <p><span className="font-medium">À:</span> {delivery.delivery_address}</p>
                        </div>
                      </TableCell>
                      <TableCell>{delivery.item_description?.substring(0, 20) || "N/A"}{delivery.item_description?.length > 20 ? '...' : ''}</TableCell>
                      <TableCell>{Number(delivery.price).toLocaleString('fr-FR')} FCFA</TableCell>
                      <TableCell>{getStatusBadge(delivery.status)}</TableCell>
                      <TableCell>{formatDate(delivery.created_at)}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setViewDeliveryId(delivery.id)}
                            >
                              <Eye className="h-4 w-4 mr-1" /> Détails
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <Package className="h-5 w-5" /> 
                                Détails de la livraison
                              </DialogTitle>
                            </DialogHeader>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h3 className="font-bold mb-2">Informations client</h3>
                                <p><span className="font-medium">Nom du client:</span> {delivery.client_name}</p>
                                <p><span className="font-medium">Date de création:</span> {formatDate(delivery.created_at)}</p>
                                
                                <h3 className="font-bold mt-4 mb-2">Adresses</h3>
                                <p><span className="font-medium">Adresse de collecte:</span> {delivery.pickup_address}</p>
                                <p><span className="font-medium">Adresse de livraison:</span> {delivery.delivery_address}</p>
                              </div>
                              
                              <div>
                                <h3 className="font-bold mb-2">Détails de la livraison</h3>
                                <p><span className="font-medium">Description:</span> {delivery.item_description || "Non renseigné"}</p>
                                <p><span className="font-medium">Prix:</span> {Number(delivery.price).toLocaleString('fr-FR')} FCFA</p>
                                <p><span className="font-medium">Statut actuel:</span> {getStatusBadge(delivery.status)}</p>
                                
                                <h3 className="font-bold mt-4 mb-2">Actions</h3>
                                <div className="flex flex-wrap gap-2">
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => updateDeliveryStatus(delivery.id, 'pending')}
                                  >
                                    Marquer comme en attente
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => updateDeliveryStatus(delivery.id, 'in_progress')}
                                  >
                                    Marquer comme en cours
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100" 
                                    onClick={() => updateDeliveryStatus(delivery.id, 'delivered')}
                                  >
                                    Marquer comme livré
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100" 
                                    onClick={() => updateDeliveryStatus(delivery.id, 'canceled')}
                                  >
                                    Annuler la livraison
                                  </Button>
                                </div>
                              </div>
                            </div>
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
                        : "Aucune livraison enregistrée"}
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

export default AdminDeliveries;
