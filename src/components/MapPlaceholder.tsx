
import React from 'react';
import { MapPin } from 'lucide-react';

interface MapPlaceholderProps {
  address: string;
  className?: string;
  onLoad?: () => void;
}

const MapPlaceholder: React.FC<MapPlaceholderProps> = ({ address, className, onLoad }) => {
  React.useEffect(() => {
    if (onLoad) {
      onLoad();
    }
  }, [onLoad]);

  return (
    <div className={`w-full h-full bg-gray-100 rounded-lg flex flex-col items-center justify-center ${className}`}>
      <div className="text-zempro-green mb-2">
        <MapPin size={40} />
      </div>
      <p className="text-center text-gray-600 px-4 max-w-md">
        <span className="font-medium">Adresse:</span> {address}
      </p>
      <p className="text-sm text-gray-500 mt-3">
        Carte interactive non disponible actuellement
      </p>
    </div>
  );
};

export default MapPlaceholder;
