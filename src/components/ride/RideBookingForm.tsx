
import React, { useState } from 'react';
import { MapPin, Clock, CreditCard, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useRideBooking } from '@/hooks/useRideBooking';
import { useGeolocation } from '@/hooks/useGeolocation';

const RideBookingForm = () => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [estimatedPrice, setEstimatedPrice] = useState(0);
  const [estimatedDistance, setEstimatedDistance] = useState(0);
  
  const { createRide, isCreating, activeRide, cancelRide, isCancelling } = useRideBooking();
  const { latitude, longitude, error: locationError } = useGeolocation();

  const calculateEstimatedPrice = () => {
    if (!pickupLocation || !dropoffLocation) return;
    
    // Simulation réaliste du calcul de prix
    const basePrice = 1000; // Prix de base en FCFA
    const pricePerKm = 200; // Prix par km
    
    // Simuler la distance basée sur la différence de caractères (approximation)
    const distance = Math.max(2, Math.min(20, Math.abs(pickupLocation.length - dropoffLocation.length) + 3));
    const price = basePrice + (distance * pricePerKm);
    
    setEstimatedDistance(distance);
    setEstimatedPrice(Math.round(price));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!pickupLocation || !dropoffLocation) {
      return;
    }

    const rideData = {
      pickup_location: pickupLocation,
      dropoff_location: dropoffLocation,
      pickup_coordinates: latitude && longitude ? { lat: latitude, lng: longitude } : undefined,
      estimated_price: estimatedPrice,
    };

    createRide(rideData);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'searching': return 'bg-yellow-500';
      case 'driver_assigned': return 'bg-blue-500';
      case 'driver_arriving': return 'bg-orange-500';
      case 'in_progress': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'searching': return 'Recherche en cours...';
      case 'driver_assigned': return 'Conducteur assigné';
      case 'driver_arriving': return 'Conducteur en route';
      case 'in_progress': return 'Course en cours';
      default: return status;
    }
  };

  if (activeRide) {
    return (
      <Card className="border-2 border-zempro-green">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Course active</span>
            <Badge className={`${getStatusColor(activeRide.status)} text-white border-none`}>
              {getStatusText(activeRide.status)}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-sm font-medium">Départ</p>
                <p className="text-sm text-gray-600">{activeRide.pickup_location}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-sm font-medium">Destination</p>
                <p className="text-sm text-gray-600">{activeRide.dropoff_location}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Prix estimé</p>
                <p className="text-sm text-gray-600">{activeRide.estimated_price?.toLocaleString()} FCFA</p>
              </div>
            </div>

            {activeRide.drivers && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium mb-1">Votre conducteur</p>
                <p className="font-medium">{activeRide.drivers.full_name}</p>
                <p className="text-sm text-gray-600">{activeRide.drivers.phone}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-xs">Note: {activeRide.drivers.rating}/5</span>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => cancelRide(activeRide.id)}
                disabled={isCancelling}
                className="flex-1"
              >
                {isCancelling ? 'Annulation...' : 'Annuler la course'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Réserver une course</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="pickup">Point de départ</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-green-600" />
              <Input
                id="pickup"
                type="text"
                placeholder="Adresse de départ"
                value={pickupLocation}
                onChange={(e) => {
                  setPickupLocation(e.target.value);
                  if (e.target.value && dropoffLocation) {
                    calculateEstimatedPrice();
                  }
                }}
                className="pl-10"
                required
              />
            </div>
            {locationError && (
              <p className="text-xs text-red-600 mt-1">
                Géolocalisation non disponible
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="dropoff">Destination</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-red-600" />
              <Input
                id="dropoff"
                type="text"
                placeholder="Adresse de destination"
                value={dropoffLocation}
                onChange={(e) => {
                  setDropoffLocation(e.target.value);
                  if (e.target.value && pickupLocation) {
                    calculateEstimatedPrice();
                  }
                }}
                className="pl-10"
                required
              />
            </div>
          </div>

          {pickupLocation && dropoffLocation && (
            <div className="flex gap-2">
              <Button 
                type="button" 
                variant="outline" 
                onClick={calculateEstimatedPrice}
                className="flex items-center gap-2"
              >
                <Calculator className="h-4 w-4" />
                Calculer le prix
              </Button>
            </div>
          )}

          {estimatedPrice > 0 && (
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-blue-900">Estimation de la course</span>
              </div>
              <div className="space-y-1">
                <p className="text-lg font-bold text-blue-900">
                  {estimatedPrice.toLocaleString()} FCFA
                </p>
                <div className="flex items-center gap-4 text-sm text-blue-700">
                  <span>Distance: ~{estimatedDistance} km</span>
                  <span>Temps: ~{Math.round(estimatedDistance * 2)} min</span>
                </div>
              </div>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full"
            disabled={isCreating || !pickupLocation || !dropoffLocation || estimatedPrice === 0}
          >
            {isCreating ? 'Recherche en cours...' : `Réserver maintenant (${estimatedPrice.toLocaleString()} FCFA)`}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default RideBookingForm;
