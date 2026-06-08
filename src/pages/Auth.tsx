
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogIn, UserPlus } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/integrations/supabase/client';
import LoginForm from '@/components/auth/LoginForm';
import RegisterForm from '@/components/auth/RegisterForm';

const Auth = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(false);
  
  const { toast } = useToast();
  const navigate = useNavigate();

  // Vérifier si l'utilisateur est déjà connecté
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        // Si l'utilisateur est déjà connecté, vérifier son rôle et le rediriger
        redirectUserBasedOnRole(session.user.id);
      }
    };
    
    checkSession();
  }, [navigate]);

  // Fonction pour récupérer le rôle de l'utilisateur et rediriger
  const redirectUserBasedOnRole = async (userId: string) => {
    try {
      // Récupérer le rôle depuis la table user_roles sécurisée
      const { data: userRole } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .order('role', { ascending: true })
        .limit(1)
        .maybeSingle();
      
      if (userRole?.role === 'transporteur') {
        navigate('/dashboard/transporteur');
        return;
      }
      
      if (userRole?.role === 'admin') {
        navigate('/admin');
        return;
      }
      
      // Par défaut, c'est un client
      navigate('/dashboard/client');
    } catch (error) {
      console.error('Erreur lors de la vérification du rôle:', error);
      // Par défaut, rediriger vers le dashboard client
      navigate('/dashboard/client');
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth-callback`,
        },
      });
      
      if (error) {
        throw error;
      }
      
      // La redirection est gérée par Supabase OAuth
    } catch (error: any) {
      toast({
        title: "Erreur de connexion",
        description: error?.message || "Une erreur est survenue lors de la connexion avec Google",
        variant: "destructive",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-muted py-16">
        <div className="container-custom max-w-4xl space-y-8">
        <div className="max-w-md mx-auto">
          <Tabs 
            value={activeTab} 
            onValueChange={(v) => setActiveTab(v as 'login' | 'register')} 
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="login" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <LogIn className="h-4 w-4 mr-2" />
                Connexion
              </TabsTrigger>
              <TabsTrigger value="register" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <UserPlus className="h-4 w-4 mr-2" />
                Inscription
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <LoginForm 
                switchToRegister={() => setActiveTab('register')}
              />
            </TabsContent>
            
            <TabsContent value="register">
              <RegisterForm 
                switchToLogin={() => setActiveTab('login')}
                handleGoogleLogin={handleGoogleLogin}
              />
            </TabsContent>
          </Tabs>
        </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Auth;
