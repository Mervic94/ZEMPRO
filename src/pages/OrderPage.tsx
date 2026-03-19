
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import OrderForm from '@/components/OrderForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const itemImages: Record<string, string> = {
  "Colis Standard": "/images/colis-standard.jpg",
  "Colis Volumineux": "/images/colis-volumineux.jpg",
  "Livraison Express": "/images/livraison-express.jpg",
  "Livraison Alimentaire": "/images/livraison-alimentaire.jpg",
  "Transport de Documents": "/images/transport-documents.jpg",
  "Déménagement": "/images/demenagement.jpg"
};

interface ServiceData {
  id: string;
  name: string;
  description: string;
  price: number;
}

const OrderPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [service, setService] = useState<ServiceData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`https://lxfsftdjlosgvuzzttdr.supabase.co/rest/v1/shop_items?id=eq.${id}`, {
          headers: {
            'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx4ZnNmdGRqbG9zZ3Z1enp0dGRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI3MjI3ODUsImV4cCI6MjA1ODI5ODc4NX0.tvLKEv5VrzzsdN0ycUnLqRbCLwl6AfZjJ2ZP01P-yWY'
          }
        });
        if (!response.ok) throw new Error('Failed to fetch service');
        const data = await response.json();
        if (data.length > 0) {
          setService(data[0]);
        } else {
          const dummyData: ServiceData[] = [
            { id: "1", name: 'Colis Standard', description: 'Livraison de colis jusqu\'à 5kg', price: 2500 },
            { id: "2", name: 'Colis Volumineux', description: 'Livraison de colis de 5kg à 20kg', price: 5000 },
            { id: "3", name: 'Livraison Express', description: 'Livraison en moins de 2 heures', price: 3500 },
            { id: "4", name: 'Livraison Alimentaire', description: 'Livraison de repas et denrées alimentaires', price: 1500 },
            { id: "5", name: 'Transport de Documents', description: 'Livraison sécurisée de documents importants', price: 2000 },
            { id: "6", name: 'Déménagement', description: 'Service de déménagement avec transporteur', price: 15000 },
          ];
          const foundService = dummyData.find(item => item.id === id);
          if (foundService) {
            setService(foundService);
          } else {
            throw new Error('Service not found');
          }
        }
      } catch {
        setError('Service non trouvé. Veuillez réessayer.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchService();
  }, [id]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container-custom py-16 flex flex-col items-center justify-center animate-fade-in">
          <h2 className="text-2xl font-bold text-destructive mb-4">Erreur</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Button onClick={() => navigate('/boutique')} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Retour à la boutique
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-primary py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(var(--primary)/0.8),transparent_70%)]" />
          <div className="container-custom text-center relative z-10 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
              {isLoading ? 'Chargement...' : `Commande: ${service?.name}`}
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Remplissez le formulaire pour finaliser votre commande
            </p>
          </div>
        </section>

        <section className="py-10">
          <div className="container-custom max-w-3xl">
            <div className="mb-6">
              <Button variant="outline" className="flex items-center gap-2" onClick={() => navigate('/boutique')}>
                <ArrowLeft className="h-4 w-4" /> Retour à la boutique
              </Button>
            </div>

            {isLoading ? (
              <div className="text-center py-16 animate-fade-in">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-muted-foreground">Chargement...</p>
              </div>
            ) : service ? (
              <OrderForm
                serviceName={service.name}
                servicePrice={service.price}
                serviceDescription={service.description}
                serviceImage={itemImages[service.name] || '/placeholder.svg'}
              />
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground">Service non trouvé.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OrderPage;
