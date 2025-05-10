
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthCallback = async () => {
      // Récupérer la session actuelle
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session?.user) {
        // Vérifier si l'utilisateur a déjà un profil
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        
        if (!profile) {
          // Créer un profil pour les utilisateurs OAuth
          await supabase.from('profiles').insert({
            id: session.user.id,
            full_name: '',
            phone: '',
          });
        }
        
        // Vérifier si l'utilisateur est un transporteur
        const { data: transporteur } = await supabase
          .from('drivers')
          .select('id')
          .eq('user_id', session.user.id)
          .single();
        
        if (transporteur) {
          navigate('/dashboard/transporteur');
        } else {
          navigate('/dashboard/client');
        }
      } else {
        navigate('/auth');
      }
    };
    
    handleAuthCallback();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Authentification en cours...</h2>
        <div className="w-16 h-16 border-4 border-zempro-green border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>
    </div>
  );
};

export default AuthCallback;
