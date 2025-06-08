
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';

interface RideBookingData {
  pickup_location: string;
  dropoff_location: string;
  pickup_coordinates?: { lat: number; lng: number };
  dropoff_coordinates?: { lat: number; lng: number };
  estimated_price?: number;
}

export const useRideBooking = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [currentRide, setCurrentRide] = useState<any>(null);

  // Récupérer la course active de l'utilisateur
  const { data: activeRide, isLoading } = useQuery({
    queryKey: ['activeRide', user?.id],
    queryFn: async () => {
      if (!user) return null;
      
      const { data, error } = await supabase
        .from('active_rides')
        .select(`
          *,
          drivers (
            id,
            full_name,
            phone,
            rating,
            vehicles (*)
          )
        `)
        .eq('user_id', user.id)
        .in('status', ['searching', 'driver_assigned', 'driver_arriving', 'in_progress'])
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  // Mutation pour créer une nouvelle course
  const createRide = useMutation({
    mutationFn: async (rideData: RideBookingData) => {
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('active_rides')
        .insert({
          user_id: user.id,
          pickup_location: rideData.pickup_location,
          dropoff_location: rideData.dropoff_location,
          pickup_coordinates: rideData.pickup_coordinates 
            ? `POINT(${rideData.pickup_coordinates.lng} ${rideData.pickup_coordinates.lat})`
            : null,
          dropoff_coordinates: rideData.dropoff_coordinates
            ? `POINT(${rideData.dropoff_coordinates.lng} ${rideData.dropoff_coordinates.lat})`
            : null,
          estimated_price: rideData.estimated_price,
          status: 'searching',
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      toast({
        title: "Course créée",
        description: "Recherche d'un conducteur en cours...",
      });
      setCurrentRide(data);
      queryClient.invalidateQueries({ queryKey: ['activeRide'] });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: "Impossible de créer la course",
        variant: "destructive",
      });
      console.error('Error creating ride:', error);
    },
  });

  // Mutation pour annuler une course
  const cancelRide = useMutation({
    mutationFn: async (rideId: string) => {
      const { data, error } = await supabase
        .from('active_rides')
        .update({ status: 'cancelled' })
        .eq('id', rideId)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      toast({
        title: "Course annulée",
        description: "Votre course a été annulée avec succès",
      });
      setCurrentRide(null);
      queryClient.invalidateQueries({ queryKey: ['activeRide'] });
    },
  });

  return {
    activeRide,
    currentRide,
    isLoading,
    createRide: createRide.mutate,
    cancelRide: cancelRide.mutate,
    isCreating: createRide.isPending,
    isCancelling: cancelRide.isPending,
  };
};
