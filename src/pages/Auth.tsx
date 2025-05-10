
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Eye, EyeOff, Mail, Lock, UserPlus, LogIn } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/integrations/supabase/client';

const Auth = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userRole, setUserRole] = useState<'client' | 'transporteur'>('client');
  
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
      // Vérifier si l'utilisateur est un transporteur
      const { data: transporteur } = await supabase
        .from('drivers')
        .select('id')
        .eq('user_id', userId)
        .single();
      
      if (transporteur) {
        // L'utilisateur est un transporteur
        navigate('/dashboard/transporteur');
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) {
        throw error;
      }
      
      toast({
        title: "Connexion réussie",
        description: "Bienvenue sur ZEMPRO",
      });
      
      // Rediriger l'utilisateur en fonction de son rôle
      if (data.user) {
        redirectUserBasedOnRole(data.user.id);
      }
    } catch (error: any) {
      toast({
        title: "Erreur de connexion",
        description: error?.message || "Une erreur est survenue lors de la connexion",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast({
        title: "Erreur",
        description: "Les mots de passe ne correspondent pas",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: userRole,
          },
        },
      });
      
      if (error) {
        throw error;
      }
      
      // Créer un profil utilisateur
      if (data.user) {
        // Pour les clients, nous créons simplement un profil
        await supabase.from('profiles').insert({
          id: data.user.id,
          full_name: '',
          phone: '',
        });
        
        // Pour les transporteurs, nous créons également une entrée dans la table drivers
        if (userRole === 'transporteur') {
          await supabase.from('drivers').insert({
            user_id: data.user.id,
            status: 'offline',
            full_name: '',
            phone: '',
            station_id: '00000000-0000-0000-0000-000000000000', // ID temporaire, à mettre à jour plus tard
          });
        }
      }
      
      toast({
        title: "Inscription réussie",
        description: "Votre compte a été créé avec succès",
      });
      
      // Rediriger vers le login pour que l'utilisateur se connecte
      setActiveTab('login');
    } catch (error: any) {
      toast({
        title: "Erreur d'inscription",
        description: error?.message || "Une erreur est survenue lors de l'inscription",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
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
      <main className="flex-grow bg-gray-50 py-16">
        <div className="container-custom max-w-md">
          <Tabs 
            value={activeTab} 
            onValueChange={(v) => setActiveTab(v as 'login' | 'register')} 
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="login" className="data-[state=active]:bg-zempro-green data-[state=active]:text-white">
                <LogIn className="h-4 w-4 mr-2" />
                Connexion
              </TabsTrigger>
              <TabsTrigger value="register" className="data-[state=active]:bg-zempro-green data-[state=active]:text-white">
                <UserPlus className="h-4 w-4 mr-2" />
                Inscription
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card>
                <CardHeader>
                  <CardTitle>Connexion</CardTitle>
                  <CardDescription>
                    Connectez-vous à votre compte ZEMPRO pour accéder à vos services
                  </CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                        <Input
                          type="email"
                          placeholder="Email"
                          className="pl-10"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Mot de passe"
                          className="pl-10 pr-10"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-500" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-500" />
                          )}
                        </button>
                      </div>
                      <div className="text-right">
                        <Link to="/reset-password" className="text-sm text-zempro-green hover:text-zempro-red transition-colors">
                          Mot de passe oublié?
                        </Link>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-zempro-green hover:bg-emerald-600" 
                      disabled={isLoading}
                    >
                      {isLoading ? "Connexion en cours..." : "Se connecter"}
                    </Button>
                    
                    <div className="relative flex items-center py-2">
                      <div className="flex-grow border-t border-gray-300"></div>
                      <span className="flex-shrink mx-4 text-gray-600">ou</span>
                      <div className="flex-grow border-t border-gray-300"></div>
                    </div>
                    
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="w-full border-gray-300" 
                      onClick={handleGoogleLogin}
                      disabled={isLoading}
                    >
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="h-5 w-5 mr-2" />
                      Continuer avec Google
                    </Button>
                  </CardContent>
                </form>
                <CardFooter>
                  <p className="text-sm text-center w-full text-gray-600">
                    Pas encore de compte?{" "}
                    <button 
                      type="button" 
                      className="text-zempro-green hover:text-zempro-red font-medium transition-colors"
                      onClick={() => setActiveTab('register')}
                    >
                      S'inscrire
                    </button>
                  </p>
                </CardFooter>
              </Card>
            </TabsContent>
            
            <TabsContent value="register">
              <Card>
                <CardHeader>
                  <CardTitle>Inscription</CardTitle>
                  <CardDescription>
                    Créez un compte pour accéder à tous les services ZEMPRO
                  </CardDescription>
                </CardHeader>
                <form onSubmit={handleRegister}>
                  <CardContent className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                      <Input
                        type="email"
                        placeholder="Email"
                        className="pl-10"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Mot de passe"
                        className="pl-10 pr-10"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4 text-gray-500" />
                        ) : (
                          <Eye className="h-4 w-4 text-gray-500" />
                        )}
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Confirmer le mot de passe"
                        className="pl-10"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <Button 
                        type="button" 
                        variant={userRole === 'client' ? 'default' : 'outline'} 
                        className={`${userRole === 'client' ? 'bg-zempro-green hover:bg-emerald-600' : ''}`}
                        onClick={() => setUserRole('client')}
                      >
                        Client
                      </Button>
                      <Button 
                        type="button" 
                        variant={userRole === 'transporteur' ? 'default' : 'outline'} 
                        className={`${userRole === 'transporteur' ? 'bg-zempro-green hover:bg-emerald-600' : ''}`}
                        onClick={() => setUserRole('transporteur')}
                      >
                        Transporteur
                      </Button>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-zempro-green hover:bg-emerald-600" 
                      disabled={isLoading}
                    >
                      {isLoading ? "Inscription en cours..." : "S'inscrire"}
                    </Button>
                    
                    <div className="relative flex items-center py-2">
                      <div className="flex-grow border-t border-gray-300"></div>
                      <span className="flex-shrink mx-4 text-gray-600">ou</span>
                      <div className="flex-grow border-t border-gray-300"></div>
                    </div>
                    
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="w-full border-gray-300" 
                      onClick={handleGoogleLogin}
                      disabled={isLoading}
                    >
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="h-5 w-5 mr-2" />
                      Continuer avec Google
                    </Button>
                  </CardContent>
                </form>
                <CardFooter>
                  <p className="text-sm text-center w-full text-gray-600">
                    Déjà un compte?{" "}
                    <button 
                      type="button" 
                      className="text-zempro-green hover:text-zempro-red font-medium transition-colors"
                      onClick={() => setActiveTab('login')}
                    >
                      Se connecter
                    </button>
                  </p>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Auth;
