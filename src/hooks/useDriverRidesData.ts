
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Tables } from '@/integrations/supabase/types';

const fetchDriverProfile = async (userId: string | undefined): Promise<{ id: string } | null> => {
  if (!userId) return null;
  const { data, error } = await supabase.from('drivers').select('id').eq('user_id', userId).single();
  if (error) {
    if (error.code === 'PGRST116') return null;
    console.error("Failed to fetch driver profile for rides", error);
    return null;
  };
  return data;
};

export const useDriverRidesData = () => {
    const { user } = useAuth();

    const { data: driverProfile } = useQuery({
        queryKey: ['driverProfile', user?.id],
        queryFn: () => fetchDriverProfile(user?.id),
        enabled: !!user,
    });

    const { data: activeRide, isLoading: activeRideLoading } = useQuery({
        queryKey: ['driverActiveRide', driverProfile?.id],
        queryFn: async (): Promise<Tables<'active_rides'> | null> => {
            if (!driverProfile?.id) return null;
            const { data, error } = await supabase
                .from('active_rides')
                .select('*')
                .eq('driver_id', driverProfile.id)
                .in('status', ['driver_assigned', 'driver_arriving', 'in_progress'])
                .maybeSingle();
            if (error) throw error;
            return data;
        },
        enabled: !!driverProfile?.id,
        refetchInterval: 5000,
    });

    const { data: rideHistory, isLoading: historyLoading } = useQuery({
        queryKey: ['driverRideHistory', driverProfile?.id],
        queryFn: async () => {
            if (!driverProfile?.id) return [];
            const { data, error } = await supabase
                .from('ride_history')
                .select('*')
                .eq('driver_id', driverProfile.id)
                .order('created_at', { ascending: false })
                .limit(10);
            
            if (error) throw error;
            return data || [];
        },
        enabled: !!driverProfile?.id
    });

    const { data: scheduledRides, isLoading: scheduledLoading } = useQuery({
        queryKey: ['driverScheduledRides', driverProfile?.id],
        queryFn: async () => {
             if (!driverProfile?.id) return [];
            const { data, error } = await supabase
                .from('scheduled_rides')
                .select('*')
                .eq('driver_id', driverProfile.id)
                .order('scheduled_time', { ascending: true })
                .limit(10);
            
            if (error) throw error;
            return data || [];
        },
        enabled: !!driverProfile?.id
    });

    return {
        activeRide,
        activeRideLoading,
        rideHistory,
        historyLoading,
        scheduledRides,
        scheduledLoading
    };
}
