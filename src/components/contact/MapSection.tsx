
import React from 'react';
import GoogleMap from '@/components/GoogleMap';

interface MapSectionProps {
  address: string;
}

const MapSection = ({ address }: MapSectionProps) => {
  return (
    <section className="h-96 bg-zempro-gray">
      <GoogleMap address={address} />
    </section>
  );
};

export default MapSection;
