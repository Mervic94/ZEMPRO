
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, Truck, CreditCard } from 'lucide-react';

const TransporterVehicle = () => {
  // Fetcher pour le véhicule
  const { data: vehicle, isLoading: vehicleLoading } = useQuery({
    queryKey: ['driverVehicle'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('vehicles')
        .select('*')
        .limit(1);
      
      if (error) throw error;
      return data && data.length > 0 ? data[0] : null;
    },
  });

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Informations du véhicule</CardTitle>
          </CardHeader>
          <CardContent>
            {vehicleLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
              </div>
            ) : vehicle ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Modèle</p>
                    <p className="font-medium">{vehicle.model}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Année</p>
                    <p className="font-medium">{vehicle.year}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Immatriculation</p>
                    <p className="font-medium">{vehicle.license_plate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Couleur</p>
                    <p className="font-medium">{vehicle.color}</p>
                  </div>
                </div>
                <div className="pt-4">
                  <Button className="w-full">Mettre à jour les informations</Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">Aucun véhicule enregistré</p>
                <Button>Ajouter un véhicule</Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statut</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Statut actuel</p>
                <Select defaultValue="offline">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choisir un statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Disponible</SelectItem>
                    <SelectItem value="busy">Occupé</SelectItem>
                    <SelectItem value="offline">Hors ligne</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Station actuelle</p>
                <Select defaultValue="station1">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choisir une station" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="station1">Station Centrale</SelectItem>
                    <SelectItem value="station2">Station Nord</SelectItem>
                    <SelectItem value="station3">Station Sud</SelectItem>
                    <SelectItem value="station4">Station Est</SelectItem>
                    <SelectItem value="station5">Station Ouest</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full">Mettre à jour le statut</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between border p-4 rounded-md">
              <div className="flex items-center gap-3">
                <User className="h-6 w-6 text-muted-foreground" />
                <div>
                  <p className="font-medium">Permis de conduire</p>
                  <p className="text-sm text-muted-foreground">Valide jusqu'au 12/05/2025</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-50">À jour</Badge>
            </div>
            
            <div className="flex items-center justify-between border p-4 rounded-md">
              <div className="flex items-center gap-3">
                <Truck className="h-6 w-6 text-muted-foreground" />
                <div>
                  <p className="font-medium">Certificat d'immatriculation</p>
                  <p className="text-sm text-muted-foreground">Valide jusqu'au 30/07/2026</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-50">À jour</Badge>
            </div>
            
            <div className="flex items-center justify-between border p-4 rounded-md">
              <div className="flex items-center gap-3">
                <CreditCard className="h-6 w-6 text-muted-foreground" />
                <div>
                  <p className="font-medium">Assurance</p>
                  <p className="text-sm text-muted-foreground">Valide jusqu'au 15/03/2025</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-50">À jour</Badge>
            </div>
            
            <div className="pt-4">
              <Button variant="outline" className="w-full">Télécharger un nouveau document</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default TransporterVehicle;
