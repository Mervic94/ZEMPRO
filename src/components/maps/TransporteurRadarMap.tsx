
import React, { useEffect, useRef, useState } from 'react';
import { toast } from '@/components/ui/use-toast';
import { MapPin, User } from 'lucide-react';

interface TransporteurRadarMapProps {
  isActive: boolean;
}

export const TransporteurRadarMap: React.FC<TransporteurRadarMapProps> = ({ isActive }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [clients, setClients] = useState<any[]>([]);
  const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number } | null>(null);

  // Simuler des demandes de clients
  useEffect(() => {
    if (isActive) {
      // Simuler la géolocalisation du transporteur
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setDriverLocation({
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
          setDriverLocation({ lat: 5.3364, lng: -4.0267 });
        }
      );

      // Simuler l'arrivée de demandes de clients
      const interval = setInterval(() => {
        if (Math.random() > 0.7) { // 30% de chance de recevoir une demande
          const mockClient = {
            id: Math.floor(Math.random() * 1000),
            name: ["Jean Kouassi", "Marie Touré", "Ahmed Diallo", "Sophie Koffi", "Pierre M'Bo"][Math.floor(Math.random() * 5)],
            distance: (Math.random() * 5 + 0.5).toFixed(1) + " km",
            pickup: ["Cocody", "Plateau", "Marcory", "Treichville", "Adjamé"][Math.floor(Math.random() * 5)],
            dropoff: ["Yopougon", "Port-Bouët", "Abobo", "Bingerville", "Grand-Bassam"][Math.floor(Math.random() * 5)],
            price: Math.floor(Math.random() * 4000 + 1000),
            lat: 5.3364 + (Math.random() - 0.5) * 0.05,
            lng: -4.0267 + (Math.random() - 0.5) * 0.05
          };
          
          setClients(prev => [...prev, mockClient]);
          
          toast({
            title: "Nouvelle demande",
            description: `${mockClient.name} demande une course de ${mockClient.pickup} à ${mockClient.dropoff}`,
          });
        }
      }, 15000); // Toutes les 15 secondes

      return () => clearInterval(interval);
    } else {
      setClients([]);
    }
  }, [isActive]);

  // Accepter une demande de client
  const acceptClientRequest = (clientId: number) => {
    setClients(prev => prev.filter(client => client.id !== clientId));
    toast({
      title: "Demande acceptée",
      description: "Vous avez accepté la demande de course. Contactez le client pour plus de détails.",
    });
  };

  return (
    <div className="w-full h-full rounded-md overflow-hidden relative">
      {/* Carte stylisée */}
      <div className="absolute inset-0 bg-green-50 flex items-center justify-center">
        <div className="w-full h-full relative">
          {!isActive ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500">Activez le radar pour recevoir des demandes de clients</p>
              </div>
            </div>
          ) : (
            <>
              {/* Grille de carte stylisée */}
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-0 opacity-10">
                {Array(64).fill(0).map((_, i) => (
                  <div key={i} className="border border-green-300"></div>
                ))}
              </div>
              
              {/* Routes simulées */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-green-200"></div>
                <div className="absolute top-0 left-1/2 w-1 h-full bg-green-200"></div>
                <div className="absolute top-[30%] left-0 w-full h-1 bg-green-100"></div>
                <div className="absolute top-[70%] left-0 w-full h-1 bg-green-100"></div>
                <div className="absolute top-0 left-[30%] w-1 h-full bg-green-100"></div>
                <div className="absolute top-0 left-[70%] w-1 h-full bg-green-100"></div>
              </div>
              
              {/* Position du transporteur */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                  <User className="h-3 w-3 text-white" />
                </div>
                <div className="absolute top-0 left-0 w-6 h-6 bg-green-500 rounded-full opacity-30 animate-ping"></div>
              </div>
              
              {/* Positions des clients */}
              {clients.map((client) => (
                <div 
                  key={client.id} 
                  className="absolute w-6 h-6 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center"
                  style={{ 
                    top: `${Math.random() * 60 + 20}%`, 
                    left: `${Math.random() * 60 + 20}%`,
                  }}
                >
                  <span className="text-white text-[8px] font-bold">C</span>
                  <div className="absolute top-0 left-0 w-6 h-6 bg-blue-500 rounded-full opacity-30 animate-ping"></div>
                </div>
              ))}
              
              {/* Effet de radar */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full border-2 border-green-400 transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full border-2 border-green-400 transform -translate-x-1/2 -translate-y-1/2 animate-ping opacity-30"></div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Liste des demandes de clients */}
      {isActive && clients.length > 0 && (
        <div className="absolute bottom-4 left-4 w-72 bg-white rounded-md shadow-lg p-3 overflow-y-auto max-h-[250px]">
          <h3 className="font-medium text-sm mb-2">Demandes de clients</h3>
          <div className="space-y-3">
            {clients.map((client) => (
              <div key={client.id} className="flex flex-col gap-2 pb-3 border-b border-gray-100">
                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                    {client.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{client.name}</p>
                    <p className="text-xs text-gray-500">Distance: {client.distance}</p>
                  </div>
                </div>
                <div className="text-xs">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="font-medium">Départ:</span> 
                    <span>{client.pickup}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-1">
                    <span className="font-medium">Arrivée:</span> 
                    <span>{client.dropoff}</span>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    <span className="font-medium">Prix:</span> 
                    <span>{client.price.toLocaleString('fr-FR')} FCFA</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <button 
                    className="text-xs bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition-colors"
                    onClick={() => acceptClientRequest(client.id)}
                  >
                    Accepter
                  </button>
                  <button className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded hover:bg-gray-300 transition-colors">
                    Refuser
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
