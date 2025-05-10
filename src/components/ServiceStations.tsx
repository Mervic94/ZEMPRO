
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/components/ui/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Navigation, MapPin } from 'lucide-react';

interface Station {
  id: string;
  name: string;
  location: string;
  zone_id: string;
}

// Define key stations in Benin if no data is available from the database
const fallbackStations = [
  { id: "1", name: "ZEMPRO Cotonou Centre", location: "Boulevard Saint-Michel, Cotonou" },
  { id: "2", name: "ZEMPRO Cadjèhoun", location: "Proche de l'Aéroport International, Cotonou" },
  { id: "3", name: "ZEMPRO Akpakpa", location: "Quartier Akpakpa, Cotonou" },
  { id: "4", name: "ZEMPRO Ganhi", location: "Zone commerciale de Ganhi, Cotonou" },
  { id: "5", name: "ZEMPRO Porto-Novo", location: "Centre-ville, Porto-Novo" },
  { id: "6", name: "ZEMPRO Abomey-Calavi", location: "Carrefour Tokan, Abomey-Calavi" },
  { id: "7", name: "ZEMPRO Ouidah", location: "Route des Pêches, Ouidah" },
  { id: "8", name: "ZEMPRO Parakou", location: "Avenue Séro Kora, Parakou" },
  { id: "9", name: "ZEMPRO Bohicon", location: "Boulevard Béhanzin, Bohicon" },
  { id: "10", name: "ZEMPRO Natitingou", location: "Avenue Kaba, Natitingou" },
  { id: "11", name: "ZEMPRO Dassa-Zoumè", location: "Route Nationale, Dassa-Zoumè" },
  { id: "12", name: "ZEMPRO Lokossa", location: "Quartier Ouèdèmè, Lokossa" }
];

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
      
      return data?.length ? data : fallbackStations;
    },
  });

  const northStations = stations?.filter((_, index) => [7, 9, 10].includes(index)) || [];
  const southStations = stations?.filter((_, index) => [0, 1, 2, 3, 4, 5, 6, 8, 11].includes(index)) || [];

  return (
    <div className="space-y-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-zempro-darkGray mb-4">Nos Stations</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          ZEMPRO dispose d'un réseau de stations stratégiquement placées à travers le Bénin pour assurer une couverture optimale.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-zempro-red" />
              Sud Bénin
            </CardTitle>
            <CardDescription>Stations dans le sud du pays</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">Chargement des stations...</div>
            ) : southStations.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom de la Station</TableHead>
                    <TableHead>Localisation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {southStations.map((station) => (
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
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-zempro-red" />
              Nord Bénin
            </CardTitle>
            <CardDescription>Stations dans le nord du pays</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">Chargement des stations...</div>
            ) : northStations.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom de la Station</TableHead>
                    <TableHead>Localisation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {northStations.map((station) => (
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
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Nos stations principales</CardTitle>
          <CardDescription>Emplacements stratégiques de nos stations au Bénin</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative bg-gray-200 rounded-lg overflow-hidden h-80 w-full">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-4 bg-white/80 rounded-lg backdrop-blur-sm">
                <p className="text-center mb-2 font-semibold">Carte des stations ZEMPRO</p>
                <p className="text-sm text-gray-600">12 stations principales à travers le Bénin</p>
              </div>
            </div>
            
            {/* Example of pins on the map */}
            <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-zempro-red rounded-full p-1 animate-pulse">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <p className="text-xs font-semibold bg-white px-1 rounded">Cotonou</p>
            </div>
            
            <div className="absolute top-1/5 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-zempro-blue rounded-full p-1">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <p className="text-xs font-semibold bg-white px-1 rounded">Porto-Novo</p>
            </div>
            
            <div className="absolute top-3/5 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-zempro-green rounded-full p-1">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <p className="text-xs font-semibold bg-white px-1 rounded">Parakou</p>
            </div>
          </div>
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
                <span>Couverture nationale avec 12 stations stratégiques</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Points de prise en charge sécurisés dans toutes les grandes villes</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Personnel bilingue (français et langues locales)</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Zones d'attente climatisées pour votre confort</span>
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
                <span>Kiosque ZEMPRO Pay pour recharger votre compte</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Points de collecte sécurisés pour vos colis volumineux</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Assistance technique pour l'application mobile</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="bg-zempro-blue rounded-full p-1 text-white mt-1">
                  <Navigation className="h-4 w-4" />
                </div>
                <span>Boutiques de produits et accessoires ZEMPRO</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceStations;
