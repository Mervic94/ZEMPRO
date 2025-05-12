
import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import MapPlaceholder from '@/components/MapPlaceholder';
import { toast } from '@/components/ui/use-toast';

const FareCalculator = () => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [country, setCountry] = useState('Togo');
  const [calculatedFare, setCalculatedFare] = useState<number | null>(null);
  const [vehicleType, setVehicleType] = useState('standard');
  const [isLoading, setIsLoading] = useState(false);
  const [estimatedDistance, setEstimatedDistance] = useState<number | null>(null);
  
  const handleCalculate = () => {
    if (!pickup || !destination) {
      toast({
        title: "Informations manquantes",
        description: "Veuillez spécifier le lieu de prise en charge et la destination",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    // Calculate distance between two points (in a real app, would use Maps API)
    // For now, generate a realistic distance based on input length as a simulation
    const pickupLength = pickup.length;
    const destinationLength = destination.length;
    const randomFactor = Math.random() * 0.5 + 0.75; // Random factor between 0.75 and 1.25
    
    // Use input characteristics to simulate different distances
    const calculatedDistance = Math.floor(
      (Math.abs(pickupLength - destinationLength) * 2 + 5) * randomFactor
    );
    
    setEstimatedDistance(calculatedDistance);
    
    // Tariff system based on vehicle type
    const basePrices: Record<string, number> = {
      standard: 500,
      premium: 800,
      express: 1200
    };
    
    // Price per km varies by vehicle type
    const pricePerKm = vehicleType === 'standard' ? 100 : vehicleType === 'premium' ? 150 : 200;
    
    // Calculate total fare
    const fare = basePrices[vehicleType] + (calculatedDistance * pricePerKm);
    
    // Simulate network delay
    setTimeout(() => {
      setCalculatedFare(fare);
      setIsLoading(false);
      
      toast({
        title: "Prix calculé",
        description: `Distance estimée: ${calculatedDistance} km`,
      });
    }, 1000);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 lg:p-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold text-zempro-darkGray mb-4">Combien coûte un trajet avec l'application ZEMPRO ?</h2>
          <p className="text-gray-600 mb-6">Planifiez votre prochain voyage avec le calculateur de prix.</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sélectionnez le pays</label>
              <Select defaultValue={country} onValueChange={setCountry}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sélectionnez le pays" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Togo">Togo</SelectItem>
                  <SelectItem value="Benin">Bénin</SelectItem>
                  <SelectItem value="Cameroon">Cameroun</SelectItem>
                  <SelectItem value="Gabon">Gabon</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type de véhicule</label>
              <Select defaultValue={vehicleType} onValueChange={setVehicleType}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Sélectionnez le type de véhicule" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="express">Express</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Entrez le lieu de prise en charge</label>
              <div className="relative">
                <Input
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Adresse de départ"
                  className="pl-10"
                />
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              </div>
            </div>
            
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">Entrez la destination</label>
              <div className="relative">
                <Input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Adresse de destination"
                  className="pl-10"
                />
                <Navigation className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              </div>
            </div>
            
            <Button 
              onClick={handleCalculate} 
              className="w-full bg-zempro-green hover:bg-zempro-green/90"
              disabled={isLoading || !pickup || !destination}
            >
              {isLoading ? 'Calcul en cours...' : 'Calculer le prix'}
            </Button>
          </div>
          
          {calculatedFare !== null && (
            <div className="mt-6">
              <Card className="border-2 border-zempro-green">
                <CardHeader className="pb-2">
                  <CardTitle>Estimation de prix</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-zempro-green">{calculatedFare} FCFA</div>
                  <p className="text-gray-500 mt-1 text-sm">
                    Prix estimé pour la course {estimatedDistance && `(${estimatedDistance} km)`}
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
        
        <div className="md:w-1/2 h-[400px] bg-gray-100 rounded-lg relative overflow-hidden">
          <MapPlaceholder address={pickup || destination || "Lomé, Togo"} />
        </div>
      </div>
    </div>
  );
};

export default FareCalculator;
