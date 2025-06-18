
import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/components/ui/use-toast';

export const useRealtimeUpdates = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { toast } = useToast();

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
        (payload) => {
          console.log('Active ride update:', payload);
          
          // Invalider les requêtes liées aux courses
          queryClient.invalidateQueries({ queryKey: ['activeRide'] });
          queryClient.invalidateQueries({ queryKey: ['rideHistory'] });
          queryClient.invalidateQueries({ queryKey: ['availableRides'] });
          queryClient.invalidateQueries({ queryKey: ['driverActiveRide'] });
          
          // Notifications spécifiques selon l'événement
          if (payload.eventType === 'UPDATE' && payload.new) {
            const ride = payload.new as any;
            if (ride.user_id === user.id) {
              // Notification pour le client
              switch (ride.status) {
                case 'driver_assigned':
                  toast({
                    title: "Conducteur trouvé !",
                    description: "Un conducteur a accepté votre course",
                  });
                  break;
                case 'driver_arriving':
                  toast({
                    title: "Conducteur en route",
                    description: "Votre conducteur arrive vers vous",
                  });
                  break;
                case 'in_progress':
                  toast({
                    title: "Course démarrée",
                    description: "Bon voyage !",
                  });
                  break;
                case 'completed':
                  toast({
                    title: "Course terminée",
                    description: "Merci d'avoir utilisé ZEMPRO !",
                  });
                  break;
              }
            }
          }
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
        (payload) => {
          console.log('Transaction update:', payload);
          queryClient.invalidateQueries({ queryKey: ['transactions'] });
          queryClient.invalidateQueries({ queryKey: ['payments'] });
          
          if (payload.eventType === 'UPDATE' && payload.new) {
            const transaction = payload.new as any;
            if (transaction.status === 'completed') {
              toast({
                title: "Paiement réussi",
                description: `Paiement de ${transaction.amount} FCFA confirmé`,
              });
            } else if (transaction.status === 'failed') {
              toast({
                title: "Paiement échoué",
                description: "Veuillez réessayer",
                variant: "destructive",
              });
            }
          }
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
        (payload) => {
          console.log('New message:', payload);
          queryClient.invalidateQueries({ queryKey: ['messages'] });
          
          if (payload.new) {
            const message = payload.new as any;
            toast({
              title: "Nouveau message",
              description: message.content.substring(0, 50) + (message.content.length > 50 ? '...' : ''),
            });
          }
        }
      )
      .subscribe();

    // Écouter les notifications
    const notificationsChannel = supabase
      .channel('notifications_updates')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          console.log('New notification:', payload);
          queryClient.invalidateQueries({ queryKey: ['notifications'] });
          
          if (payload.new) {
            const notification = payload.new as any;
            toast({
              title: notification.title,
              description: notification.message,
            });
          }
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
      supabase.removeChannel(notificationsChannel);
      supabase.removeChannel(driverLocationsChannel);
    };
  }, [user, queryClient, toast]);
};
