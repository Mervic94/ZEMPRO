
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { ShoppingCart } from 'lucide-react';

const ShopPage = () => {
  const { data: shopItems, isLoading } = useQuery({
    queryKey: ['shopItems'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('shop_items')
        .select('*')
        .order('name', { ascending: true });
      
      if (error) {
        console.error('Error fetching shop items:', error);
        return [];
      }
      
      // Si la table n'existe pas encore, renvoyer des données fictives
      return data || [
        { id: 1, name: 'Colis Standard', description: 'Livraison de colis jusqu\'à 5kg', price: 2500, image_url: '/placeholder.svg' },
        { id: 2, name: 'Colis Volumineux', description: 'Livraison de colis de 5kg à 20kg', price: 5000, image_url: '/placeholder.svg' },
        { id: 3, name: 'Livraison Express', description: 'Livraison en moins de 2 heures', price: 3500, image_url: '/placeholder.svg' },
        { id: 4, name: 'Livraison Alimentaire', description: 'Livraison de repas et denrées alimentaires', price: 1500, image_url: '/placeholder.svg' },
        { id: 5, name: 'Transport de Documents', description: 'Livraison sécurisée de documents importants', price: 2000, image_url: '/placeholder.svg' },
        { id: 6, name: 'Déménagement', description: 'Service de déménagement avec transporteur', price: 15000, image_url: '/placeholder.svg' },
      ];
    },
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-zempro-blue py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Boutique de Livraisons</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Commandez une livraison adaptée à vos besoins
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row gap-8 mb-10">
              <div className="flex-1">
                <div className="relative">
                  <Input 
                    type="search" 
                    placeholder="Rechercher un service de livraison" 
                    className="pl-10"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" className="flex items-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Panier (0)</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading
                ? Array(6).fill(0).map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="h-40 w-full" />
                      <CardContent className="p-4">
                        <Skeleton className="h-4 w-3/4 mb-2" />
                        <Skeleton className="h-4 w-full mb-4" />
                        <Skeleton className="h-8 w-full" />
                      </CardContent>
                    </Card>
                  ))
                : shopItems?.map((item) => (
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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ShopPage;
