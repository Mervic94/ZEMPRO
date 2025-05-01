
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/components/ui/use-toast';

const ClientShop = () => {
  const [shopItems, setShopItems] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchShopItems = async () => {
      try {
        const response = await fetch('https://lxfsftdjlosgvuzzttdr.supabase.co/rest/v1/shop_items?select=*', {
          headers: {
            'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4ZnNmdGRqbG9zZ3Z1enp0dGRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI3MjI3ODUsImV4cCI6MjA1ODI5ODc4NX0.tvLKEv5VrzzsdN0ycUnLqRbCLwl6AfZjJ2ZP01P-yWY'
          }
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch shop items');
        }
        
        const data = await response.json();
        setShopItems(data);
      } catch (error) {
        console.error('Error fetching shop items:', error);
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les articles de la boutique",
          variant: "destructive",
        });
        setShopItems([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchShopItems();
  }, []);

  const handleOrder = (item) => {
    toast({
      title: "Commande en cours",
      description: `Votre commande de ${item.name} a été enregistrée.`,
    });
  };

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Boutique de livraisons</CardTitle>
        <CardDescription>Commandez une livraison de marchandises</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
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
                  <span className="font-bold">{item.price?.toLocaleString('fr-FR')} FCFA</span>
                </div>
                <Button className="w-full" onClick={() => handleOrder(item)}>Commander</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ClientShop;
