
import React, { useEffect } from 'react';
import { Clock, MapPin, Phone, Star, Navigation, Car } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import RealTimeMap from '@/components/maps/RealTimeMap';
import { useRideBooking } from '@/hooks/useRideBooking';
import { useToast } from '@/components/ui/use-toast';

const RideTracking = () => {
  const { activeRide } = useRideBooking();
  const { toast } = useToast();

  // Notifications for status changes
  useEffect(() => {
    if (activeRide) {
      const previousStatus = sessionStorage.getItem('lastRideStatus');
      const currentStatus = activeRide.status;
      
      if (previousStatus && previousStatus !== currentStatus) {
        let title = '';
        let description = '';
        
        switch (currentStatus) {
          case 'driver_assigned':
            title = 'Conducteur trouvé !';
            description = `${activeRide.drivers?.full_name} a accepté votre course`;
            break;
          case 'driver_arriving':
            title = 'Conducteur en route';
            description = 'Votre conducteur arrive vers vous';
            break;
          case 'in_progress':
            title = 'Course démarrée';
            description = 'Bon voyage !';
            break;
        }
        
        if (title) {
          toast({ title, description });
        }
      }
      
      sessionStorage.setItem('lastRideStatus', currentStatus);
    }
  }, [activeRide?.status, activeRide?.drivers?.full_name, toast]);

  if (!activeRide) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center py-8">
            <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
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
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'driver_assigned':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'driver_arriving':
        return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'in_progress':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'completed':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      case 'cancelled':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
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

  const getEstimatedArrival = () => {
    if (activeRide.status === 'driver_arriving') {
      return '5-10 min';
    } else if (activeRide.status === 'in_progress') {
      return `${activeRide.estimated_duration || 15} min`;
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <Card className="border-2 border-zempro-green">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Suivi de course</span>
            <Badge className={`border ${getStatusColor(activeRide.status)}`}>
              {getStatusText(activeRide.status)}
            </Badge>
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
                    Prix: {activeRide.estimated_price?.toLocaleString()} FCFA
                  </p>
                  {getEstimatedArrival() && (
                    <p className="text-sm text-gray-600">
                      Arrivée estimée: {getEstimatedArrival()}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {activeRide.drivers && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Car className="h-4 w-4" />
                  Votre conducteur
                </h4>
                <div className="space-y-2">
                  <p className="font-medium">{activeRide.drivers.full_name}</p>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm">{activeRide.drivers.rating || 'N/A'}/5</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Phone className="h-4 w-4 mr-2" />
                      Appeler
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Navigation className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {activeRide.status === 'searching' && (
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-yellow-600 border-t-transparent"></div>
                <p className="text-sm text-yellow-800">
                  Recherche du meilleur conducteur pour vous...
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Localisation en temps réel</CardTitle>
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
