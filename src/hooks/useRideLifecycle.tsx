
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { Tables } from '@/integrations/supabase/types';

const fetchDriverProfile = async (userId: string | undefined): Promise<Tables<'drivers'> | null> => {
  if (!userId) return null;
  const { data, error } = await supabase
    .from('drivers')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; 
    console.error('Error fetching driver profile for ride lifecycle:', error);
    throw new Error(error.message);
  }
  return data;
};

export const useRideLifecycle = () => {
    const { user } = useAuth();
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const updateRideStatusMutation = useMutation({
        mutationFn: async ({ rideId, newStatus }: { rideId: string; newStatus: string }) => {
            const driverProfile = await fetchDriverProfile(user?.id);
            
            if (!driverProfile?.id) {
                throw new Error("Profil du conducteur non trouvé.");
            }

            const updates: any = { status: newStatus };
            
            // Ajouter les timestamps selon le statut
            if (newStatus === 'in_progress') {
                updates.started_at = new Date().toISOString();
            } else if (newStatus === 'completed') {
                updates.completed_at = new Date().toISOString();
            }

            const { data, error } = await supabase
                .from('active_rides')
                .update(updates)
                .eq('id', rideId)
                .eq('driver_id', driverProfile.id)
                .select()
                .single();

            if (error) {
                throw new Error(`Erreur lors de la mise à jour: ${error.message}`);
            }

            return data;
        },
        onSuccess: (data, variables) => {
            let message = '';
            switch (variables.newStatus) {
                case 'driver_arriving':
                    message = 'Vous avez indiqué que vous arrivez chez le client.';
                    break;
                case 'in_progress':
                    message = 'Course démarrée avec succès !';
                    break;
                case 'completed':
                    message = 'Course terminée avec succès !';
                    break;
                default:
                    message = 'Statut mis à jour.';
            }
            
            toast({
                title: "Statut mis à jour",
                description: message,
            });
            
            queryClient.invalidateQueries({ queryKey: ['driverActiveRide'] });
            queryClient.invalidateQueries({ queryKey: ['driverRideHistory'] });
        },
        onError: (error: Error) => {
            toast({
                title: "Erreur",
                description: error.message,
                variant: 'destructive',
            });
        },
    });

    const completeRideMutation = useMutation({
        mutationFn: async (rideId: string) => {
            const driverProfile = await fetchDriverProfile(user?.id);
            
            if (!driverProfile?.id) {
                throw new Error("Profil du conducteur non trouvé.");
            }

            // Récupérer les données de la course active
            const { data: activeRide, error: fetchError } = await supabase
                .from('active_rides')
                .select('*')
                .eq('id', rideId)
                .eq('driver_id', driverProfile.id)
                .single();

            if (fetchError || !activeRide) {
                throw new Error('Course non trouvée.');
            }

            // Déplacer vers l'historique
            const { error: historyError } = await supabase
                .from('ride_history')
                .insert({
                    user_id: activeRide.user_id,
                    driver_id: activeRide.driver_id,
                    pickup_location: activeRide.pickup_location,
                    dropoff_location: activeRide.dropoff_location,
                    start_time: activeRide.started_at,
                    end_time: new Date().toISOString(),
                    price: activeRide.final_price || activeRide.estimated_price,
                    distance: activeRide.distance_km,
                    status: 'completed'
                });

            if (historyError) {
                throw new Error(`Erreur lors de l'archivage: ${historyError.message}`);
            }

            // Supprimer de active_rides
            const { error: deleteError } = await supabase
                .from('active_rides')
                .delete()
                .eq('id', rideId)
                .eq('driver_id', driverProfile.id);

            if (deleteError) {
                throw new Error(`Erreur lors de la suppression: ${deleteError.message}`);
            }

            return activeRide;
        },
        onSuccess: () => {
            toast({
                title: "Course terminée !",
                description: "La course a été archivée dans votre historique.",
            });
            
            queryClient.invalidateQueries({ queryKey: ['driverActiveRide'] });
            queryClient.invalidateQueries({ queryKey: ['driverRideHistory'] });
        },
        onError: (error: Error) => {
            toast({
                title: "Erreur",
                description: error.message,
                variant: 'destructive',
            });
        },
    });

    return {
        updateRideStatus: updateRideStatusMutation.mutate,
        completeRide: completeRideMutation.mutate,
        isUpdating: updateRideStatusMutation.isPending,
        isCompleting: completeRideMutation.isPending,
    };
};
