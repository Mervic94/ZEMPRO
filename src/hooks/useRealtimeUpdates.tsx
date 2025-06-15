import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useQueryClient } from '@tanstack/react-query';

export const useRealtimeUpdates = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!user) return;

    // Écouter les mises à jour des courses actives
    const activeRidesChannel = supabase
      .channel('active_rides_updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'active_rides',
        },
        () => {
          // Invalider les requêtes liées aux courses
          queryClient.invalidateQueries({ queryKey: ['activeRide'] });
          queryClient.invalidateQueries({ queryKey: ['rideHistory'] });
          queryClient.invalidateQueries({ queryKey: ['availableRides'] });
        }
      )
      .subscribe();

    // Écouter les mises à jour des transactions
    const transactionsChannel = supabase
      .channel('transactions_updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'transactions',
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ['transactions'] });
          queryClient.invalidateQueries({ queryKey: ['payments'] });
        }
      )
      .subscribe();

    // Écouter les nouveaux messages
    const messagesChannel = supabase
      .channel('messages_updates')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `recipient_id=eq.${user.id}`,
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ['messages'] });
        }
      )
      .subscribe();

    // Écouter les locations des conducteurs
    const driverLocationsChannel = supabase
      .channel('driver_locations_updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'driver_locations',
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ['driverLocation'] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(activeRidesChannel);
      supabase.removeChannel(transactionsChannel);
      supabase.removeChannel(messagesChannel);
      supabase.removeChannel(driverLocationsChannel);
    };
  }, [user, queryClient]);
};
