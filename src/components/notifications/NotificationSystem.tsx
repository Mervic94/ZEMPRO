
import React, { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';

const NotificationSystem = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) return;

    // Écouter les notifications en temps réel
    const notificationChannel = supabase
      .channel('notifications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          const notification = payload.new;
          
          // Afficher une toast pour les nouvelles notifications
          toast({
            title: notification.title,
            description: notification.message,
            variant: notification.type === 'error' ? 'destructive' : 'default',
          });

          // Demander permission pour les notifications du navigateur
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(notification.title, {
              body: notification.message,
              icon: '/lovable-uploads/258a9af7-e3d5-4d1e-8b65-e4cf14867fcb.png',
            });
          }
        }
      )
      .subscribe();

    // Écouter les mises à jour de courses
    const rideChannel = supabase
      .channel('rides')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'active_rides',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          const ride = payload.new;
          let message = '';
          
          switch (ride.status) {
            case 'driver_assigned':
              message = 'Un conducteur a été assigné à votre course';
              break;
            case 'driver_arriving':
              message = 'Votre conducteur arrive';
              break;
            case 'in_progress':
              message = 'Votre course a commencé';
              break;
            case 'completed':
              message = 'Votre course est terminée';
              break;
            case 'cancelled':
              message = 'Votre course a été annulée';
              break;
          }

          if (message) {
            toast({
              title: "Mise à jour de votre course",
              description: message,
            });
          }
        }
      )
      .subscribe();

    // Demander permission pour les notifications du navigateur
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    return () => {
      supabase.removeChannel(notificationChannel);
      supabase.removeChannel(rideChannel);
    };
  }, [user, toast]);

  return null; // Ce composant ne rend rien visuellement
};

export default NotificationSystem;
