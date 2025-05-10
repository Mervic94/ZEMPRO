
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Skeleton } from '@/components/ui/skeleton';

const AdminSettings = () => {
  const { data: pricingZones, isLoading: zonesLoading } = useQuery({
    queryKey: ['admin-pricing-zones'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('pricing_zones')
        .select('*')
        .order('name', { ascending: true });
      
      if (error) throw error;
      return data || [];
    },
  });

  const { data: peakHours, isLoading: peakHoursLoading } = useQuery({
    queryKey: ['admin-peak-hours'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('peak_hours')
        .select('*')
        .order('day_of_week', { ascending: true });
      
      if (error) throw error;
      return data || [];
    },
  });

  // Fonction pour convertir l'index du jour en nom
  const getDayName = (dayIndex: number) => {
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    return days[dayIndex] || 'Inconnu';
  };

  // Fonction pour formater l'heure
  const formatTime = (timeStr: string) => {
    if (!timeStr) return 'N/A';
    // Le format est "HH:MM:SS", on ne garde que HH:MM
    return timeStr.substring(0, 5);
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="pricing">
        <TabsList className="mb-6">
          <TabsTrigger value="pricing">Tarification</TabsTrigger>
          <TabsTrigger value="peak-hours">Heures de pointe</TabsTrigger>
          <TabsTrigger value="app">Configuration app</TabsTrigger>
        </TabsList>
        
        <TabsContent value="pricing">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Zones de tarification</span>
                <Button size="sm">Ajouter une zone</Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-4">Nom</th>
                      <th className="text-left py-2 px-4">Prix de base</th>
                      <th className="text-left py-2 px-4">Prix par KM</th>
                      <th className="text-left py-2 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {zonesLoading ? (
                      Array(3).fill(0).map((_, index) => (
                        <tr key={index} className="border-b">
                          <td className="py-2 px-4"><Skeleton className="h-5 w-32" /></td>
                          <td className="py-2 px-4"><Skeleton className="h-5 w-24" /></td>
                          <td className="py-2 px-4"><Skeleton className="h-5 w-24" /></td>
                          <td className="py-2 px-4"><Skeleton className="h-8 w-24" /></td>
                        </tr>
                      ))
                    ) : pricingZones && pricingZones.length > 0 ? (
                      pricingZones.map((zone) => (
                        <tr key={zone.id} className="border-b hover:bg-gray-50">
                          <td className="py-2 px-4">{zone.name}</td>
                          <td className="py-2 px-4">{Number(zone.base_price).toLocaleString('fr-FR')} FCFA</td>
                          <td className="py-2 px-4">{Number(zone.price_per_km).toLocaleString('fr-FR')} FCFA</td>
                          <td className="py-2 px-4">
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">Modifier</Button>
                              <Button variant="outline" size="sm" className="text-red-500 border-red-500 hover:bg-red-50">Supprimer</Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center py-4">
                          Aucune zone de tarification définie
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="peak-hours">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Heures de pointe</span>
                <Button size="sm">Ajouter</Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-4">Jour</th>
                      <th className="text-left py-2 px-4">Heure de début</th>
                      <th className="text-left py-2 px-4">Heure de fin</th>
                      <th className="text-left py-2 px-4">Multiplicateur</th>
                      <th className="text-left py-2 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {peakHoursLoading ? (
                      Array(3).fill(0).map((_, index) => (
                        <tr key={index} className="border-b">
                          <td className="py-2 px-4"><Skeleton className="h-5 w-32" /></td>
                          <td className="py-2 px-4"><Skeleton className="h-5 w-24" /></td>
                          <td className="py-2 px-4"><Skeleton className="h-5 w-24" /></td>
                          <td className="py-2 px-4"><Skeleton className="h-5 w-16" /></td>
                          <td className="py-2 px-4"><Skeleton className="h-8 w-24" /></td>
                        </tr>
                      ))
                    ) : peakHours && peakHours.length > 0 ? (
                      peakHours.map((peak) => (
                        <tr key={peak.id} className="border-b hover:bg-gray-50">
                          <td className="py-2 px-4">{getDayName(peak.day_of_week)}</td>
                          <td className="py-2 px-4">{formatTime(peak.start_time)}</td>
                          <td className="py-2 px-4">{formatTime(peak.end_time)}</td>
                          <td className="py-2 px-4">x{peak.multiplier}</td>
                          <td className="py-2 px-4">
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">Modifier</Button>
                              <Button variant="outline" size="sm" className="text-red-500 border-red-500 hover:bg-red-50">Supprimer</Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="text-center py-4">
                          Aucune heure de pointe définie
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="app">
          <Card>
            <CardHeader>
              <CardTitle>Configuration de l'application</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-bold mb-2">Version de l'application</h3>
                    <p>Version actuelle: <span className="font-semibold">1.0.0</span></p>
                    <Button className="mt-2" size="sm">Mettre à jour</Button>
                  </div>
                  
                  <div>
                    <h3 className="font-bold mb-2">Maintenance</h3>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">Activer mode maintenance</Button>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <h3 className="font-bold mb-2">Paramètres système</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Ces paramètres affectent le fonctionnement global de l'application.
                  </p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                      <div>
                        <h4 className="font-medium">Rayon de recherche de conducteurs</h4>
                        <p className="text-sm text-muted-foreground">Distance maximale pour la recherche de transporteurs</p>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">5 km</span>
                        <Button variant="outline" size="sm">Modifier</Button>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                      <div>
                        <h4 className="font-medium">Délai d'acceptation d'un trajet</h4>
                        <p className="text-sm text-muted-foreground">Temps maximum pour qu'un conducteur accepte un trajet</p>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">30 secondes</span>
                        <Button variant="outline" size="sm">Modifier</Button>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-2 rounded hover:bg-gray-50">
                      <div>
                        <h4 className="font-medium">Commission ZEMPRO</h4>
                        <p className="text-sm text-muted-foreground">Pourcentage prélevé sur chaque trajet</p>
                      </div>
                      <div className="flex items-center">
                        <span className="mr-2">15%</span>
                        <Button variant="outline" size="sm">Modifier</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSettings;
