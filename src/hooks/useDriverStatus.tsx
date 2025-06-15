
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useGeolocation } from './useGeolocation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/components/ui/use-toast';
import { Tables } from '@/integrations/supabase/types';

const fetchDriverProfile = async (userId: string | undefined) => {
  if (!userId) return null;
  const { data, error } = await supabase
    .from('drivers')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // No rows found, not an error
    console.error('Error fetching driver profile:', error);
    throw new Error(error.message);
  }
  return data;
};

export const useDriverStatus = () => {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: driver, isLoading: driverLoading } = useQuery<Tables<'drivers'> | null>({
    queryKey: ['driverProfile', user?.id],
    queryFn: () => fetchDriverProfile(user?.id),
    enabled: !!user,
  });

  const { latitude, longitude, heading, speed, accuracy } = useGeolocation({ enableHighAccuracy: true });
  
  const [isOnline, setIsOnline] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  useEffect(() => {
    if (driver) {
      setIsOnline(driver.status === 'available');
    }
  }, [driver]);

  const updateDriverStatus = useCallback(async (status: 'available' | 'offline') => {
    if (!driver?.id) return;
    setIsUpdatingStatus(true);
    const { error } = await supabase
      .from('drivers')
      .update({ status })
      .eq('id', driver.id);

    if (error) {
      toast({
        title: 'Erreur',
        description: `Impossible de mettre à jour le statut: ${error.message}`,
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Statut mis à jour',
        description: `Vous êtes maintenant ${status === 'available' ? 'en ligne' : 'hors ligne'}.`,
      });
      queryClient.invalidateQueries({ queryKey: ['driverProfile', user?.id] });
    }
    setIsUpdatingStatus(false);
  }, [driver?.id, queryClient, toast, user?.id]);

  const updateLocation = useCallback(async () => {
    if (!driver?.id || !latitude || !longitude) return;

    const { error } = await supabase
      .from('driver_locations')
      .upsert({
        driver_id: driver.id,
        coordinates: `POINT(${longitude} ${latitude})`,
        heading: heading,
        speed_kmh: speed ? speed * 3.6 : null, // m/s to km/h
        accuracy_meters: accuracy,
        timestamp: new Date().toISOString(),
      }, { onConflict: 'driver_id' });

    if (error) {
      console.error('Error updating driver location:', error);
    }
  }, [driver?.id, latitude, longitude, heading, speed, accuracy]);

  useEffect(() => {
    let locationInterval: NodeJS.Timeout | null = null;
    if (isOnline && latitude && longitude) {
      updateLocation();
      locationInterval = setInterval(updateLocation, 15000);
    }
    
    return () => {
      if (locationInterval) {
        clearInterval(locationInterval);
      }
    };
  }, [isOnline, latitude, longitude, updateLocation]);

  const toggleStatus = async () => {
    if (isUpdatingStatus || authLoading || driverLoading) return;
    const newStatus = isOnline ? 'offline' : 'available';
    await updateDriverStatus(newStatus);
  };

  return { isOnline, isLoading: isUpdatingStatus || authLoading || driverLoading, toggleStatus };
};
