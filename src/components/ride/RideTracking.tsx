
import React from 'react';
import { Clock, MapPin, Phone, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import RealTimeMap from '@/components/maps/RealTimeMap';
import { useRideBooking } from '@/hooks/useRideBooking';

const RideTracking = () => {
  const { activeRide } = useRideBooking();

  if (!activeRide) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center py-8">
            <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune course active</h3>
            <p className="text-gray-500">Réservez une course pour commencer le suivi</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'searching':
        return 'Recherche d\'un conducteur...';
      case 'driver_assigned':
        return 'Conducteur assigné';
      case 'driver_arriving':
        return 'Le conducteur arrive';
      case 'in_progress':
        return 'Course en cours';
      case 'completed':
        return 'Course terminée';
      case 'cancelled':
        return 'Course annulée';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'searching':
        return 'text-yellow-600 bg-yellow-50';
      case 'driver_assigned':
        return 'text-blue-600 bg-blue-50';
      case 'driver_arriving':
        return 'text-orange-600 bg-orange-50';
      case 'in_progress':
        return 'text-green-600 bg-green-50';
      case 'completed':
        return 'text-gray-600 bg-gray-50';
      case 'cancelled':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  // Parse coordinates safely
  const parseCoordinates = (coordString: string | null | undefined) => {
    if (!coordString || typeof coordString !== 'string') return null;
    try {
      // Format: POINT(lng lat)
      const match = coordString.match(/POINT\(([^)]+)\)/);
      if (match) {
        const [lng, lat] = match[1].split(' ').map(Number);
        return { lat, lng };
      }
    } catch (error) {
      console.error('Error parsing coordinates:', error);
    }
    return null;
  };

  const pickupCoords = parseCoordinates(activeRide.pickup_coordinates as string);
  const dropoffCoords = parseCoordinates(activeRide.dropoff_coordinates as string);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Suivi de course</span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(activeRide.status)}`}>
              {getStatusText(activeRide.status)}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-green-600 mt-1" />
                <div>
                  <p className="text-sm font-medium">Départ</p>
                  <p className="text-sm text-gray-600">{activeRide.pickup_location}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-red-600 mt-1" />
                <div>
                  <p className="text-sm font-medium">Destination</p>
                  <p className="text-sm text-gray-600">{activeRide.dropoff_location}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-sm font-medium">
                    Prix estimé: {activeRide.estimated_price?.toLocaleString()} FCFA
                  </p>
                  {activeRide.estimated_duration && (
                    <p className="text-sm text-gray-600">
                      Durée estimée: {activeRide.estimated_duration} min
                    </p>
                  )}
                </div>
              </div>
            </div>

            {activeRide.drivers && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-3">Votre conducteur</h4>
                <div className="space-y-2">
                  <p className="font-medium">{activeRide.drivers.full_name}</p>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm">{activeRide.drivers.rating || 'N/A'}/5</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Phone className="h-4 w-4 mr-2" />
                    Appeler le conducteur
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Carte en temps réel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96">
            <RealTimeMap
              pickupLocation={pickupCoords}
              dropoffLocation={dropoffCoords}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RideTracking;
