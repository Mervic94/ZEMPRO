
import React, { useState } from 'react';
import MapPlaceholder from '@/components/MapPlaceholder';

interface MapSectionProps {
  address: string;
}

const MapSection = ({ address }: MapSectionProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  
  return (
    <section className="h-96 bg-zempro-gray relative">
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-pulse text-zempro-green">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
      )}
      <MapPlaceholder address={address} onLoad={() => setIsLoaded(true)} />
    </section>
  );
};

export default MapSection;
