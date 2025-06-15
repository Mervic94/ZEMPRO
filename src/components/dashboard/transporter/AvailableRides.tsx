
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { MapPin, Clock, DollarSign, Loader2 } from 'lucide-react';
import { Tables } from '@/integrations/supabase/types';
import { useDriverRides } from '@/hooks/useDriverRides';

const fetchAvailableRides = async (): Promise<Tables<'active_rides'>[]> => {
  const { data, error } = await supabase
    .from('active_rides')
    .select('*')
    .eq('status', 'searching');

  if (error) {
    throw new Error(error.message);
  }
  return data || [];
};

const AvailableRides = () => {
  const { data: rides, isLoading, error, isSuccess } = useQuery({
    queryKey: ['availableRides'],
    queryFn: fetchAvailableRides,
    refetchInterval: 10000,
  });

  const { acceptRide, isAcceptingRide } = useDriverRides();
  const [acceptingRideId, setAcceptingRideId] = useState<string | null>(null);

  const handleAcceptRide = (rideId: string) => {
    setAcceptingRideId(rideId);
    acceptRide(rideId, {
      onSettled: () => {
        setAcceptingRideId(null);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-zempro-green" />
        <p className="ml-2">Chargement des courses disponibles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Erreur</AlertTitle>
        <AlertDescription>
          Impossible de charger les courses disponibles. Veuillez réessayer plus tard.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Courses disponibles</h2>
      {isSuccess && rides.length === 0 && (
        <Card>
          <CardContent className="p-6">
            <p className="text-center text-gray-500">
              Aucune course n'est disponible pour le moment.
            </p>
          </CardContent>
        </Card>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isSuccess &&
          rides.map((ride) => (
            <Card key={ride.id} className="flex flex-col">
              <CardHeader>
                <CardTitle>Nouvelle course</CardTitle>
                <CardDescription>
                  Une nouvelle demande de course est disponible.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 flex-grow">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Départ</p>
                    <p className="text-sm text-gray-600">{ride.pickup_location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-red-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Destination</p>
                    <p className="text-sm text-gray-600">{ride.dropoff_location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                  <p className="text-sm font-medium">
                    Prix estimé: {ride.estimated_price?.toLocaleString()} FCFA
                  </p>
                </div>
                 {ride.estimated_duration && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-600" />
                    <p className="text-sm text-gray-600">
                      Durée estimée: {ride.estimated_duration} min
                    </p>
                  </div>
                 )}
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-zempro-green hover:bg-zempro-green/90"
                  onClick={() => handleAcceptRide(ride.id)}
                  disabled={isAcceptingRide && acceptingRideId === ride.id}
                >
                  {isAcceptingRide && acceptingRideId === ride.id ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : null}
                  {isAcceptingRide && acceptingRideId === ride.id ? 'Acceptation...' : 'Accepter la course'}
                </Button>
              </CardFooter>
            </Card>
          ))}
      </div>
    </div>
  );
};

export default AvailableRides;
