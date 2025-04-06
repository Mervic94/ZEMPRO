
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';

const Tarifs = () => {
  // Fetch pricing zones from Supabase
  const { data: pricingZones, isLoading: pricingLoading } = useQuery({
    queryKey: ['pricingZones'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('pricing_zones')
        .select('*');
      
      if (error) throw error;
      return data || [];
    },
  });

  // Fetch peak hours from Supabase
  const { data: peakHours, isLoading: peakHoursLoading } = useQuery({
    queryKey: ['peakHours'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('peak_hours')
        .select('*');
      
      if (error) throw error;
      return data || [];
    },
  });

  // Format day of week
  const formatDayOfWeek = (day: number) => {
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    return days[day];
  };

  // Format time
  const formatTime = (time: string) => {
    return time.substring(0, 5);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="bg-zempro-blue py-16">
          <div className="container-custom text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Nos Tarifs</h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Des solutions de transport adaptées à vos besoins avec une tarification transparente.
            </p>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Tarification par zone</h2>
              
              {pricingLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Zone</TableHead>
                      <TableHead>Prix de base</TableHead>
                      <TableHead>Prix par km</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pricingZones?.map((zone) => (
                      <TableRow key={zone.id}>
                        <TableCell className="font-medium">{zone.name}</TableCell>
                        <TableCell>{zone.base_price} FCFA</TableCell>
                        <TableCell>{zone.price_per_km} FCFA/km</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}

              <div className="mt-16">
                <h2 className="text-3xl font-bold text-center mb-12">Heures de pointe</h2>
                
                {peakHoursLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                  </div>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2">
                    {peakHours?.map((peak) => (
                      <Card key={peak.id}>
                        <CardHeader>
                          <CardTitle>{formatDayOfWeek(peak.day_of_week)}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-lg">
                            {formatTime(peak.start_time)} - {formatTime(peak.end_time)}
                          </p>
                          <p className="text-sm text-gray-500 mt-2">
                            Multiplicateur: x{peak.multiplier}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-16">
                <h2 className="text-3xl font-bold text-center mb-12">Informations supplémentaires</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <Card>
                    <CardHeader>
                      <CardTitle>Frais d'attente</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>500 FCFA par 5 minutes d'attente</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Annulation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>Gratuit avant 5 minutes</p>
                      <p>1000 FCFA après 5 minutes</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Réservation anticipée</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>1500 FCFA supplémentaires</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Tarifs;
