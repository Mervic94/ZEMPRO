
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Navigation } from 'lucide-react';

interface Station {
  id: string;
  name: string;
  location: string;
  zone_id: string;
}

const ServiceStations = () => {
  // Fetch stations from Supabase
  const { data: stations, isLoading } = useQuery({
    queryKey: ['stations'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('stations')
        .select('*');
      
      if (error) {
        toast({
          title: "Erreur de chargement",
          description: "Impossible de charger les données des stations",
          variant: "destructive",
        });
        throw error;
      }
      
      return data || [];
    },
  });

  return (
    <div className="space-y-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-zempro-darkGray mb-4">Nos Stations</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          ZEMPRO dispose d'un réseau de stations stratégiquement placées pour assurer une couverture optimale.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Emplacements des Stations</CardTitle>
          <CardDescription>Liste de nos stations disponibles pour les prises en charge et livraisons</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Chargement des stations...</div>
          ) : stations && stations.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom de la Station</TableHead>
                  <TableHead>Localisation</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stations.map((station: Station) => (
                  <TableRow key={station.id}>
                    <TableCell className="font-medium flex items-center gap-2">
                      <Navigation className="h-4 w-4 text-zempro-blue" />
                      {station.name}
                    </TableCell>
                    <TableCell>{station.location}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8">
              Aucune donnée de station disponible pour le moment.
            </div>
          )}
        </CardContent>
      </Card>

      <div className="bg-zempro-gray p-6 rounded-lg mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-zempro-darkGray mb-4">Avantages de nos Stations</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Emplacements stratégiques pour une couverture optimale</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Points de prise en charge sécurisés pour vos marchandises</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Personnel formé disponible pour vous assister</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Zones d'attente confortables pour les passagers</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-zempro-darkGray mb-4">Services en Station</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Dépôt et récupération de colis</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Réservation de services de transport</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Assistance client en personne</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Services d'emballage et de préparation</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceStations;
