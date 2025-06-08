
import React, { useEffect, useRef, useState } from 'react';
import { useGeolocation } from '@/hooks/useGeolocation';

interface RealTimeMapProps {
  driverLocation?: { lat: number; lng: number };
  pickupLocation?: { lat: number; lng: number };
  dropoffLocation?: { lat: number; lng: number };
  onLocationUpdate?: (location: { lat: number; lng: number }) => void;
}

declare global {
  interface Window {
    google: any;
    initRealTimeMap: () => void;
  }
}

const RealTimeMap: React.FC<RealTimeMapProps> = ({
  driverLocation,
  pickupLocation,
  dropoffLocation,
  onLocationUpdate,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const { latitude, longitude } = useGeolocation();
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  useEffect(() => {
    const initMap = () => {
      if (!mapRef.current) return;

      const defaultCenter = { lat: 5.3600, lng: -4.0083 }; // Abidjan
      const userLocation = latitude && longitude ? { lat: latitude, lng: longitude } : defaultCenter;

      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: userLocation,
        zoom: 14,
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }],
          },
        ],
      });

      setIsMapLoaded(true);
      updateMarkers();
    };

    if (!window.google?.maps) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyBvo2j0ChmWVZbRa56QbzrhBL67XoX5iko&callback=initRealTimeMap&libraries=places,geometry`;
      script.async = true;
      script.defer = true;
      window.initRealTimeMap = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }

    return () => {
      window.initRealTimeMap = undefined;
    };
  }, [latitude, longitude]);

  const updateMarkers = () => {
    if (!mapInstance.current || !isMapLoaded) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    const bounds = new window.google.maps.LatLngBounds();

    // User location marker
    if (latitude && longitude) {
      const userMarker = new window.google.maps.Marker({
        position: { lat: latitude, lng: longitude },
        map: mapInstance.current,
        title: 'Votre position',
        icon: {
          url: 'data:image/svg+xml;base64,' + btoa(`
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#2563eb">
              <circle cx="12" cy="12" r="8"/>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(24, 24),
        },
      });
      markersRef.current.push(userMarker);
      bounds.extend({ lat: latitude, lng: longitude });

      if (onLocationUpdate) {
        onLocationUpdate({ lat: latitude, lng: longitude });
      }
    }

    // Driver location marker
    if (driverLocation) {
      const driverMarker = new window.google.maps.Marker({
        position: driverLocation,
        map: mapInstance.current,
        title: 'Conducteur',
        icon: {
          url: 'data:image/svg+xml;base64,' + btoa(`
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#10b981">
              <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"/>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(32, 32),
        },
      });
      markersRef.current.push(driverMarker);
      bounds.extend(driverLocation);
    }

    // Pickup location marker
    if (pickupLocation) {
      const pickupMarker = new window.google.maps.Marker({
        position: pickupLocation,
        map: mapInstance.current,
        title: 'Point de départ',
        icon: {
          url: 'data:image/svg+xml;base64,' + btoa(`
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#22c55e">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(24, 24),
        },
      });
      markersRef.current.push(pickupMarker);
      bounds.extend(pickupLocation);
    }

    // Dropoff location marker
    if (dropoffLocation) {
      const dropoffMarker = new window.google.maps.Marker({
        position: dropoffLocation,
        map: mapInstance.current,
        title: 'Destination',
        icon: {
          url: 'data:image/svg+xml;base64,' + btoa(`
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#ef4444">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          `),
          scaledSize: new window.google.maps.Size(24, 24),
        },
      });
      markersRef.current.push(dropoffMarker);
      bounds.extend(dropoffLocation);
    }

    // Adjust map bounds to show all markers
    if (markersRef.current.length > 1) {
      mapInstance.current.fitBounds(bounds);
    }
  };

  useEffect(() => {
    updateMarkers();
  }, [driverLocation, pickupLocation, dropoffLocation, latitude, longitude, isMapLoaded]);

  return (
    <div className="w-full h-full">
      <div ref={mapRef} className="w-full h-full rounded-lg" />
      {!isMapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-zempro-green mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Chargement de la carte...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealTimeMap;
