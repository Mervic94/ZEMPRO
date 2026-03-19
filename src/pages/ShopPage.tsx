
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Package, Clock, FileText, Coffee, Home, Search, ArrowRight } from 'lucide-react';

const itemImages: Record<string, string> = {
  "Colis Standard": "/images/colis-standard.jpg",
  "Colis Volumineux": "/images/colis-volumineux.jpg",
  "Livraison Express": "/images/livraison-express.jpg",
  "Livraison Alimentaire": "/images/livraison-alimentaire.jpg",
  "Transport de Documents": "/images/transport-documents.jpg",
  "Déménagement": "/images/demenagement.jpg"
};

const itemIcons: Record<string, React.ReactNode> = {
  "Colis Standard": <Package className="h-6 w-6 text-primary" />,
  "Colis Volumineux": <Package className="h-6 w-6 text-accent-foreground" />,
  "Livraison Express": <Clock className="h-6 w-6 text-destructive" />,
  "Livraison Alimentaire": <Coffee className="h-6 w-6 text-primary" />,
  "Transport de Documents": <FileText className="h-6 w-6 text-primary" />,
  "Déménagement": <Home className="h-6 w-6 text-accent-foreground" />
};

interface ShopItem {
  id: string | number;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
}

const ShopPage = () => {
  const [shopItems, setShopItems] = useState<ShopItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchShopItems = async () => {
      try {
        const response = await fetch('https://lxfsftdjlosgvuzzttdr.supabase.co/rest/v1/shop_items?select=*', {
          headers: {
            'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4ZnNmdGRqbG9zZ3Z1enp0dGRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI3MjI3ODUsImV4cCI6MjA1ODI5ODc4NX0.tvLKEv5VrzzsdN0ycUnLqRbCLwl6AfZjJ2ZP01P-yWY'
          }
        });
        if (!response.ok) throw new Error('Failed to fetch shop items');
        const data = await response.json();
        setShopItems(data);
      } catch {
        setShopItems([
          { id: 1, name: 'Colis Standard', description: 'Livraison de colis jusqu\'à 5kg', price: 2500 },
          { id: 2, name: 'Colis Volumineux', description: 'Livraison de colis de 5kg à 20kg', price: 5000 },
          { id: 3, name: 'Livraison Express', description: 'Livraison en moins de 2 heures', price: 3500 },
          { id: 4, name: 'Livraison Alimentaire', description: 'Livraison de repas et denrées alimentaires', price: 1500 },
          { id: 5, name: 'Transport de Documents', description: 'Livraison sécurisée de documents importants', price: 2000 },
          { id: 6, name: 'Déménagement', description: 'Service de déménagement avec transporteur', price: 15000 },
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchShopItems();
  }, []);

  const filteredItems = searchQuery.trim() === ""
    ? shopItems
    : shopItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero */}
        <section className="bg-primary py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.8),transparent_70%)]" />
          <div className="container-custom text-center relative z-10 animate-fade-in">
            <Badge variant="secondary" className="mb-4 text-sm px-4 py-1">Services de livraison</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Boutique de Livraisons
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto">
              Commandez une livraison adaptée à vos besoins en quelques clics
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container-custom">
            {/* Search bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-10 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Rechercher un service de livraison..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading
                ? Array(6).fill(0).map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="h-48 w-full" />
                      <CardContent className="p-5">
                        <Skeleton className="h-5 w-3/4 mb-3" />
                        <Skeleton className="h-4 w-full mb-4" />
                        <Skeleton className="h-10 w-full" />
                      </CardContent>
                    </Card>
                  ))
                : filteredItems.map((item, index) => (
                    <Card
                      key={item.id}
                      className="overflow-hidden group hover-scale animate-fade-in border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                      style={{ animationDelay: `${0.1 + index * 0.08}s` }}
                    >
                      <div className="h-48 bg-muted relative overflow-hidden">
                        <img
                          src={itemImages[item.name] || '/placeholder.svg'}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute top-4 left-4 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center shadow-sm">
                          {itemIcons[item.name] || <Package className="h-6 w-6 text-primary" />}
                        </div>
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-semibold text-lg mb-1 text-foreground">{item.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-bold text-primary text-lg">
                            {item.price?.toLocaleString('fr-FR')} FCFA
                          </span>
                        </div>
                        <Link to={`/order/${item.id}`}>
                          <Button className="w-full group/btn transition-all duration-200">
                            Commander
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
            </div>

            {filteredItems.length === 0 && !isLoading && (
              <div className="text-center py-12 text-muted-foreground animate-fade-in">
                <Package className="h-12 w-12 mx-auto mb-4 opacity-40" />
                <p className="text-lg">Aucun service trouvé pour "{searchQuery}"</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ShopPage;
