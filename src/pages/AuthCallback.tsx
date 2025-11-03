
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

const AuthCallback = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Échanger le code OAuth contre une session (Google)
        const { data: exchangeData, error: exchangeError } = await supabase.auth.exchangeCodeForSession(window.location.href);
        if (exchangeError) {
          console.warn("Avertissement exchangeCodeForSession:", exchangeError.message);
          // On continue quand même, au cas où la session a déjà été créée
        }
        
        // Récupérer la session actuelle après l'échange
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error("Erreur de session:", sessionError);
          throw sessionError;
        }
        
        if (!session?.user) {
          console.error("Pas de session utilisateur après OAuth");
          navigate('/auth');
          return;
        }
        
        console.log("Session récupérée avec succès:", session.user.id);
        
        // Vérifier si l'utilisateur a déjà un profil
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle();
        
        if (profileError && profileError.code !== 'PGRST116') { // PGRST116 = not found
          console.error("Erreur lors de la vérification du profil:", profileError);
          throw profileError;
        }
        
        if (!profile) {
          console.log("Création du profil pour", session.user.id);
          // Créer un profil pour les utilisateurs OAuth
          const fullName = session.user.user_metadata?.full_name || 
                          session.user.user_metadata?.name || 
                          `${session.user.user_metadata?.given_name || ''} ${session.user.user_metadata?.family_name || ''}`.trim();
                          
          await supabase.from('profiles').insert({
            id: session.user.id,
            full_name: fullName || '',
            phone: session.user.user_metadata?.phone || '',
          });
          
          toast({
            title: "Bienvenue !",
            description: "Votre profil a été créé avec succès.",
          });
          
          console.log("Profil créé avec succès");
        }
        
        // Vérifier le rôle de l'utilisateur depuis user_roles
        const { data: userRole, error: roleError } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .order('role', { ascending: true })
          .limit(1)
          .single();
        
        if (roleError && roleError.code !== 'PGRST116') {
          console.error("Erreur lors de la vérification du rôle:", roleError);
        }
        
        // Redirection basée sur le rôle
        if (userRole?.role === 'transporteur') {
          console.log("Redirection vers le dashboard transporteur");
          toast({
            title: "Connexion réussie",
            description: "Vous êtes maintenant connecté en tant que transporteur",
          });
          navigate('/dashboard/transporteur');
        } else if (userRole?.role === 'admin') {
          console.log("Redirection vers le dashboard admin");
          toast({
            title: "Connexion réussie",
            description: "Vous êtes maintenant connecté en tant qu'administrateur",
          });
          navigate('/admin');
        } else {
          console.log("Redirection vers le dashboard client");
          toast({
            title: "Connexion réussie",
            description: "Vous êtes maintenant connecté en tant que client",
          });
          navigate('/dashboard/client');
        }
      } catch (error: any) {
        console.error("Erreur lors de l'authentification:", error);
        setError(error.message || "Une erreur s'est produite lors de l'authentification");
        setTimeout(() => {
          navigate('/auth');
        }, 3000);
      } finally {
        setLoading(false);
      }
    };
    
    handleAuthCallback();
  }, [navigate, toast]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">
          {error ? "Erreur d'authentification" : "Authentification en cours..."}
        </h2>
        {loading ? (
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
        ) : error ? (
          <div>
            <p className="text-red-500 mb-4">{error}</p>
            <p>Redirection vers la page de connexion...</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default AuthCallback;
