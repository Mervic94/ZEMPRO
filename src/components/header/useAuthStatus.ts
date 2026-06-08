
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface AuthStatus {
  user: any | null;
  userRole: 'client' | 'transporteur' | 'admin' | null;
}

export const useAuthStatus = (): [
  AuthStatus, 
  () => Promise<void>
] => {
  const [authStatus, setAuthStatus] = useState<AuthStatus>({
    user: null,
    userRole: null
  });

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        setAuthStatus(prev => ({ ...prev, user: session.user }));
        
        // Récupérer le rôle depuis la table user_roles
        const { data: userRole } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .order('role', { ascending: true })
          .limit(1)
          .maybeSingle();
        
        if (userRole) {
          setAuthStatus(prev => ({ ...prev, userRole: userRole.role as 'client' | 'transporteur' | 'admin' }));
        }
      }
    };
    
    checkSession();
    
    // Abonnement aux changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          setAuthStatus(prev => ({ ...prev, user: session.user }));
          
          // Vérifier le rôle immédiatement après la connexion
          setTimeout(async () => {
            if (!session.user) return;
            
            const { data: userRole } = await supabase
              .from('user_roles')
              .select('role')
              .eq('user_id', session.user.id)
              .order('role', { ascending: true })
              .limit(1)
              .maybeSingle();
            
            if (userRole) {
              setAuthStatus(prev => ({ ...prev, userRole: userRole.role as 'client' | 'transporteur' | 'admin' }));
            }
          }, 0);
        } else if (event === 'SIGNED_OUT') {
          setAuthStatus({ user: null, userRole: null });
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setAuthStatus({ user: null, userRole: null });
  };

  return [authStatus, handleLogout];
};
