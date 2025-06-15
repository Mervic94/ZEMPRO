
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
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
    console.error('Error fetching driver profile for ride action:', error);
    throw new Error(error.message);
  }
  return data;
};

export const useDriverRides = () => {
    const { user } = useAuth();
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const { data: driverProfile } = useQuery<Tables<'drivers'> | null>({
        queryKey: ['driverProfile', user?.id],
        queryFn: () => fetchDriverProfile(user?.id),
        enabled: !!user,
    });

    const acceptRideMutation = useMutation({
        mutationFn: async (rideId: string) => {
            if (!driverProfile?.id) {
                throw new Error("Profil du conducteur non trouvé ou non disponible.");
            }

            if (driverProfile.status !== 'available') {
                throw new Error("Vous devez être 'En ligne' pour accepter une course.");
            }

            const { data, error } = await supabase
                .from('active_rides')
                .update({
                    status: 'driver_assigned',
                    driver_id: driverProfile.id,
                })
                .eq('id', rideId)
                .eq('status', 'searching')
                .select()
                .single();

            if (error) {
                if (error.code === 'PGRST116') {
                     throw new Error("Cette course n'est plus disponible.");
                }
                throw new Error(`Erreur lors de l'acceptation de la course: ${error.message}`);
            }

            return data;
        },
        onSuccess: (data) => {
            toast({
                title: "Course acceptée !",
                description: `Vous allez chercher le client à ${data.pickup_location}.`,
            });
            queryClient.invalidateQueries({ queryKey: ['availableRides'] });
            queryClient.invalidateQueries({ queryKey: ['driverActiveRide'] }); 
        },
        onError: (error: Error) => {
            toast({
                title: "Impossible d'accepter la course",
                description: error.message,
                variant: 'destructive',
            });
             queryClient.invalidateQueries({ queryKey: ['availableRides'] });
        },
    });

    return {
        acceptRide: acceptRideMutation.mutate,
        isAcceptingRide: acceptRideMutation.isPending,
    };
};
