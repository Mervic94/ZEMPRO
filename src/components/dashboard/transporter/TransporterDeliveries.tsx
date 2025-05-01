
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/use-toast';
import { formatDate } from '@/utils/dashboardUtils';

const TransporterDeliveries = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch deliveries data
  useEffect(() => {
    const fetchDeliveries = async () => {
      try {
        const response = await fetch('https://lxfsftdjlosgvuzzttdr.supabase.co/rest/v1/deliveries?select=*', {
          headers: {
            'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4ZnNmdGRqbG9zZ3Z1enp0dGRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI3MjI3ODUsImV4cCI6MjA1ODI5ODc4NX0.tvLKEv5VrzzsdN0ycUnLqRbCLwl6AfZjJ2ZP01P-yWY'
          }
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch deliveries');
        }
        
        const data = await response.json();
        setDeliveries(data);
      } catch (error) {
        console.error('Error fetching deliveries:', error);
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les livraisons",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchDeliveries();
  }, []);

  const acceptDelivery = (deliveryId) => {
    toast({
      title: "Livraison acceptée",
      description: "Vous avez accepté la livraison. Contactez le client pour plus de détails.",
    });
  };

  const startDelivery = (deliveryId) => {
    toast({
      title: "Livraison démarrée",
      description: "La livraison a été démarrée. Bon trajet!",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Livraisons à effectuer</CardTitle>
        <CardDescription>Gérez vos livraisons de colis et marchandises</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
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
                <TableHead>Client</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Adresse de livraison</TableHead>
                <TableHead>Rémunération</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveries && deliveries.length > 0 ? (
                deliveries.map((delivery) => (
                  <TableRow key={delivery.id}>
                    <TableCell>{formatDate(delivery.created_at)}</TableCell>
                    <TableCell>{delivery.client_name}</TableCell>
                    <TableCell>{delivery.item_description}</TableCell>
                    <TableCell className="max-w-xs truncate" title={delivery.delivery_address}>
                      {delivery.delivery_address}
                    </TableCell>
                    <TableCell>{Number(delivery.price).toLocaleString('fr-FR')} FCFA</TableCell>
                    <TableCell>
                      <Badge variant={delivery.status === 'pending' ? 'outline' : 'default'}>
                        {delivery.status === 'pending' ? 'En attente' : 
                         delivery.status === 'confirmed' ? 'Confirmé' : 
                         delivery.status === 'completed' ? 'Terminé' : 'Annulé'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {delivery.status === 'pending' && (
                        <Button 
                          size="sm" 
                          className="mr-2" 
                          onClick={() => acceptDelivery(delivery.id)}
                        >
                          Accepter
                        </Button>
                      )}
                      {delivery.status === 'confirmed' && (
                        <Button 
                          size="sm" 
                          className="mr-2"
                          onClick={() => startDelivery(delivery.id)}
                        >
                          Démarrer
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    Aucune livraison disponible
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};

export default TransporterDeliveries;
