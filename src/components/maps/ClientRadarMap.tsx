
import React, { useEffect, useRef, useState } from 'react';
import { toast } from '@/components/ui/use-toast';
import { MapPin, User } from 'lucide-react';

interface ClientRadarMapProps {
  isActive: boolean;
}

export const ClientRadarMap: React.FC<ClientRadarMapProps> = ({ isActive }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Simuler des données de transporteurs
  useEffect(() => {
    if (isActive) {
      // Simuler la géolocalisation de l'utilisateur
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Erreur de géolocalisation:", error);
          toast({
            title: "Erreur de géolocalisation",
            description: "Impossible de déterminer votre position. Veuillez autoriser l'accès à votre position.",
            variant: "destructive",
          });
          // Position par défaut (Abidjan)
          setUserLocation({ lat: 5.3364, lng: -4.0267 });
        }
      );

      // Simuler l'arrivée de transporteurs à proximité
      const timer = setTimeout(() => {
        const mockDrivers = [
          { id: 1, name: "Paul Kouamé", distance: "1.2 km", rating: 4.8, vehicle: "Toyota Corolla", lat: 5.3364 + 0.008, lng: -4.0267 - 0.005 },
          { id: 2, name: "Fatou Diallo", distance: "2.5 km", rating: 4.5, vehicle: "Honda Civic", lat: 5.3364 - 0.01, lng: -4.0267 + 0.008 },
          { id: 3, name: "Jean Konan", distance: "3.1 km", rating: 4.9, vehicle: "Renault Clio", lat: 5.3364 + 0.015, lng: -4.0267 + 0.01 }
        ];
        setDrivers(mockDrivers);
        
        toast({
          title: "Transporteurs trouvés",
          description: `${mockDrivers.length} transporteurs disponibles à proximité.`,
        });
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      setDrivers([]);
    }
  }, [isActive]);

  return (
    <div className="w-full h-full rounded-md overflow-hidden relative">
      {/* Carte stylisée */}
      <div className="absolute inset-0 bg-blue-50 flex items-center justify-center">
        <div className="w-full h-full relative">
          {!isActive ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500">Démarrez la recherche pour afficher la carte</p>
              </div>
            </div>
          ) : (
            <>
              {/* Grille de carte stylisée */}
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-0 opacity-10">
                {Array(64).fill(0).map((_, i) => (
                  <div key={i} className="border border-blue-300"></div>
                ))}
              </div>
              
              {/* Routes simulées */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-blue-200"></div>
                <div className="absolute top-0 left-1/2 w-1 h-full bg-blue-200"></div>
                <div className="absolute top-[30%] left-0 w-full h-1 bg-blue-100"></div>
                <div className="absolute top-[70%] left-0 w-full h-1 bg-blue-100"></div>
                <div className="absolute top-0 left-[30%] w-1 h-full bg-blue-100"></div>
                <div className="absolute top-0 left-[70%] w-1 h-full bg-blue-100"></div>
              </div>
              
              {/* Position de l'utilisateur */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-6 h-6 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                  <User className="h-3 w-3 text-white" />
                </div>
                <div className="absolute top-0 left-0 w-6 h-6 bg-blue-500 rounded-full opacity-30 animate-ping"></div>
              </div>
              
              {/* Positions des transporteurs */}
              {drivers.map((driver) => (
                <div 
                  key={driver.id} 
                  className="absolute w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center"
                  style={{ 
                    top: `${Math.random() * 60 + 20}%`, 
                    left: `${Math.random() * 60 + 20}%`,
                  }}
                >
                  <span className="text-white text-[8px] font-bold">T</span>
                  <div className="absolute top-0 left-0 w-6 h-6 bg-green-500 rounded-full opacity-30 animate-ping"></div>
                </div>
              ))}
              
              {/* Effet de radar */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full border-2 border-blue-400 transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full border-2 border-blue-400 transform -translate-x-1/2 -translate-y-1/2 animate-ping opacity-30"></div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Liste des transporteurs trouvés */}
      {isActive && drivers.length > 0 && (
        <div className="absolute bottom-4 left-4 w-64 bg-white rounded-md shadow-lg p-3 overflow-y-auto max-h-[200px]">
          <h3 className="font-medium text-sm mb-2">Transporteurs à proximité</h3>
          <div className="space-y-3">
            {drivers.map((driver) => (
              <div key={driver.id} className="flex items-start gap-2 pb-2 border-b border-gray-100">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                  {driver.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{driver.name}</p>
                  <p className="text-xs text-gray-500">{driver.vehicle} • {driver.distance}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-yellow-500 text-xs">★</span>
                    <span className="text-xs ml-1">{driver.rating}</span>
                  </div>
                </div>
                <button className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 transition-colors">
                  Contacter
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
