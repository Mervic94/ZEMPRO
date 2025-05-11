
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
import { useToast } from '@/components/ui/use-toast';
import { Eye, EyeOff, Lock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/integrations/supabase/client';

const UpdatePassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userSession, setUserSession] = useState<any>(null);
  
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      console.log("Vérification de la session...");
      const { data: { session } } = await supabase.auth.getSession();
      console.log("Session récupérée:", session ? "Session valide" : "Pas de session");
      setUserSession(session);
      
      if (!session) {
        toast({
          title: "Session expirée",
          description: "Votre lien de réinitialisation a expiré ou est invalide",
          variant: "destructive",
        });
        setTimeout(() => {
          navigate('/auth');
        }, 2000);
      }
    };
    
    checkSession();
  }, [navigate, toast]);

  const handleUpdatePassword = async (e: React.FormEvent) => {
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
      console.log("Tentative de mise à jour du mot de passe");
      const { error } = await supabase.auth.updateUser({
        password,
      });
      
      if (error) {
        console.error("Erreur de mise à jour:", error);
        throw error;
      }
      
      console.log("Mot de passe mis à jour avec succès");
      toast({
        title: "Mot de passe mis à jour",
        description: "Votre mot de passe a été modifié avec succès",
      });
      
      setTimeout(() => {
        navigate('/auth');
      }, 2000);
    } catch (error: any) {
      console.error("Erreur complète:", error);
      toast({
        title: "Erreur",
        description: error?.message || "Une erreur est survenue lors de la mise à jour du mot de passe",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gray-50 py-16">
        <div className="container-custom max-w-md">
          <Card>
            <CardHeader>
              <CardTitle>Créer un nouveau mot de passe</CardTitle>
              <CardDescription>
                Entrez votre nouveau mot de passe
              </CardDescription>
            </CardHeader>
            
            {userSession ? (
              <form onSubmit={handleUpdatePassword}>
                <CardContent className="space-y-4">
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Nouveau mot de passe"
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
                        <EyeOff className="h-4 w-4 text-red-500" />
                      ) : (
                        <Eye className="h-4 w-4 text-green-500" />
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
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-zempro-green hover:bg-emerald-600" 
                    disabled={isLoading}
                  >
                    {isLoading ? "Mise à jour en cours..." : "Mettre à jour le mot de passe"}
                  </Button>
                </CardContent>
              </form>
            ) : (
              <CardContent>
                <div className="text-center py-8">
                  <div className="w-16 h-16 border-4 border-zempro-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p>Vérification de votre session...</p>
                </div>
              </CardContent>
            )}
            
            <CardFooter>
              <p className="text-sm text-center w-full text-gray-600">
                Ce lien est valide pour une seule utilisation.
              </p>
            </CardFooter>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default UpdatePassword;
