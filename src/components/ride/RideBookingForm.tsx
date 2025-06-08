
import React, { useState } from 'react';
import { MapPin, Clock, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useRideBooking } from '@/hooks/useRideBooking';
import { useGeolocation } from '@/hooks/useGeolocation';

const RideBookingForm = () => {
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [estimatedPrice, setEstimatedPrice] = useState(0);
  
  const { createRide, isCreating, activeRide } = useRideBooking();
  const { latitude, longitude, error: locationError } = useGeolocation();

  const calculateEstimatedPrice = () => {
    // Simulation simple du calcul de prix
    const basePrice = 1000; // Prix de base en FCFA
    const pricePerKm = 200; // Prix par km
    const estimatedDistance = Math.random() * 10 + 2; // Distance simulée
    const price = basePrice + (estimatedDistance * pricePerKm);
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

  if (activeRide) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Course en cours</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-green-600" />
              <span className="text-sm">Départ: {activeRide.pickup_location}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-red-600" />
              <span className="text-sm">Arrivée: {activeRide.dropoff_location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <span className="text-sm">Statut: {activeRide.status}</span>
            </div>
            {activeRide.drivers && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium">{activeRide.drivers.full_name}</p>
                <p className="text-sm text-gray-600">{activeRide.drivers.phone}</p>
                <p className="text-sm">Note: {activeRide.drivers.rating}/5</p>
              </div>
            )}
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
                onChange={(e) => setPickupLocation(e.target.value)}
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

          {estimatedPrice > 0 && (
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-blue-600" />
                <span className="font-medium">
                  Prix estimé: {estimatedPrice.toLocaleString()} FCFA
                </span>
              </div>
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full"
            disabled={isCreating || !pickupLocation || !dropoffLocation}
          >
            {isCreating ? 'Recherche en cours...' : 'Réserver maintenant'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default RideBookingForm;
