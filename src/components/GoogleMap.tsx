
import React, { useEffect, useRef } from 'react';

// Define types for Google Maps API
declare global {
  interface Window {
    google: any;
    initGoogleMap: () => void;
  }
}

interface GoogleMapProps {
  address: string;
  onLoad?: () => void;
}

const GoogleMap = ({ address, onLoad }: GoogleMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Initialize the map after the component mounts
    const initMap = () => {
      if (!mapRef.current) return;
      
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ address }, (results: any, status: string) => {
        if (status === 'OK' && results && results[0]) {
          const map = new window.google.maps.Map(mapRef.current, {
            center: results[0].geometry.location,
            zoom: 16,
            mapTypeControl: true,
            streetViewControl: true,
            fullscreenControl: true,
          });
          
          // Add a marker for the location
          new window.google.maps.Marker({
            map,
            position: results[0].geometry.location,
            animation: window.google.maps.Animation.DROP,
            title: address,
          });
          
          // Call onLoad callback if provided
          if (onLoad) {
            onLoad();
          }
        } else {
          console.error('Geocode was not successful for the following reason:', status);
        }
      });
    };
    
    // Load the Google Maps API script if it's not already loaded
    if (!window.google?.maps) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyBvo2j0ChmWVZbRa56QbzrhBL67XoX5iko&callback=initGoogleMap`;
      script.async = true;
      script.defer = true;
      window.initGoogleMap = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }
    
    // Clean up
    return () => {
      window.initGoogleMap = undefined;
    };
  }, [address, onLoad]);

  return (
    <div ref={mapRef} className="w-full h-full rounded-lg shadow-md border border-gray-200" />
  );
};

export default GoogleMap;
